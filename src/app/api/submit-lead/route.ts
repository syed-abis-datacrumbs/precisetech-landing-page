import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKey: string
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const unsignedToken = `${header}.${claimSet}`;
  const formattedKey = privateKey.replace(/\\n/g, "\n");
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedToken);
  signer.end();
  const signature = base64UrlEncode(signer.sign(formattedKey));

  const jwt = `${unsignedToken}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(
      tokenData.error_description || tokenData.error || "Failed to obtain Google OAuth token"
    );
  }

  return tokenData.access_token;
}

async function saveLeadToGoogleSheet(payload: {
  name: string;
  phone: string;
  zip: string;
  plan: string;
  address: string;
}) {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim();
  const sheetTab = process.env.GOOGLE_SHEET_TAB?.trim() || "Sheet1";

  if (!clientEmail || !privateKey || !sheetId) {
    throw new Error(
      "Google Sheets credentials (GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID) are not configured."
    );
  }

  const accessToken = await getGoogleAccessToken(clientEmail, privateKey);
  const range = encodeURIComponent(`${sheetTab}!A:G`);
  const sheetsUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const row = [
    new Date().toISOString(),
    payload.name,
    payload.phone,
    payload.zip,
    payload.plan,
    payload.address,
    "PreciseTech Landing Page",
  ];

  const appendRes = await fetch(sheetsUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [row] }),
  });

  const appendData = await appendRes.json().catch(() => ({}));
  if (!appendRes.ok) {
    throw new Error(appendData?.error?.message || "Failed to append row to Google Sheets.");
  }
}

async function forwardLeadToCrmWhatsApp(payload: {
  name: string;
  phone: string;
  zip: string;
  plan: string;
  address: string;
}) {
  const crmBaseUrl = (process.env.CRM_API_BASE_URL || "https://crm.theprecisetech.us")
    .trim()
    .replace(/\/+$/, "");

  const res = await fetch(`${crmBaseUrl}/api/whatsapp/landing-lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      source: "PreciseTech Landing Page",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `CRM WhatsApp API error (${res.status})`);
  }
  return data;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, zip, plan, address } = body;

    if (!name || !phone || !zip) {
      return NextResponse.json(
        { success: false, error: "Full name, phone number, and ZIP code are required." },
        { status: 400 }
      );
    }

    const payload = {
      name: String(name).trim(),
      phone: String(phone).trim(),
      zip: String(zip).trim(),
      plan: String(plan || "").trim(),
      address: String(address || "").trim(),
    };

    // Run Google Sheets and CRM/WhatsApp independently so one failing never blocks the other
    const [sheetResult, crmResult] = await Promise.allSettled([
      saveLeadToGoogleSheet(payload),
      forwardLeadToCrmWhatsApp(payload),
    ]);

    const sheetOk = sheetResult.status === "fulfilled";
    const crmOk = crmResult.status === "fulfilled";

    if (!sheetOk) {
      console.error("[submit-lead] Google Sheets failed:", sheetResult.reason);
    }
    if (!crmOk) {
      console.error("[submit-lead] CRM WhatsApp forward failed:", crmResult.reason);
    }

    if (!sheetOk && !crmOk) {
      return NextResponse.json(
        {
          success: false,
          error: "Unable to save lead right now. Please try again or call (747) 307-3800.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      sheetSaved: sheetOk,
      crmForwarded: crmOk,
      whatsappMetaSent: crmOk ? Boolean(crmResult.value?.metaSent) : false,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    console.error("[submit-lead] Error:", message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
