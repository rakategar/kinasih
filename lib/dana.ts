import crypto from "crypto";

const BASE_URL = process.env.DANA_BASE_URL || "https://api-sandbox.dana.id";
const CLIENT_ID = process.env.DANA_CLIENT_ID!;
const PRIVATE_KEY = process.env.DANA_PRIVATE_KEY!;
const CLIENT_SECRET = process.env.DANA_CLIENT_SECRET!;
const MERCHANT_ID = process.env.DANA_MERCHANT_ID!;
const TERMINAL_ID = process.env.DANA_TERMINAL_ID!;

let cachedToken: { value: string; expiresAt: number } | null = null;

function getTimestamp(): string {
  const now = new Date();
  const offset = 7 * 60;
  const local = new Date(now.getTime() + offset * 60 * 1000);
  return local.toISOString().replace("Z", "+07:00").slice(0, 19) + "+07:00";
}

function signRSA256(data: string): string {
  const key = PRIVATE_KEY.replace(/\\n/g, "\n");
  const sign = crypto.createSign("SHA256");
  sign.update(data);
  sign.end();
  return sign.sign(key, "base64");
}

function signHMACSHA512(secret: string, data: string): string {
  return crypto.createHmac("sha512", secret).update(data).digest("base64");
}

function sha256Hex(data: string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

export async function getAccessToken(): Promise<string> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 30_000) {
    return cachedToken.value;
  }

  const timestamp = getTimestamp();
  const stringToSign = `${CLIENT_ID}|${timestamp}`;
  const signature = signRSA256(stringToSign);

  const res = await fetch(`${BASE_URL}/v1.0/access-token/b2b`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-TIMESTAMP": timestamp,
      "X-CLIENT-KEY": CLIENT_ID,
      "X-SIGNATURE": signature,
    },
    body: JSON.stringify({ grantType: "client_credentials" }),
  });

  const data = await res.json();
  if (!data.accessToken) {
    throw new Error(`DANA getAccessToken failed: ${JSON.stringify(data)}`);
  }

  cachedToken = {
    value: data.accessToken,
    expiresAt: now + (data.expiresIn || 900) * 1000,
  };
  return cachedToken.value;
}

export interface QRISResult {
  qrContent: string;
  qrImage: string;
  referenceNo: string;
  partnerReferenceNo: string;
}

export async function generateQRIS(params: {
  partnerReferenceNo: string;
  amount: number;
}): Promise<QRISResult> {
  const accessToken = await getAccessToken();
  const timestamp = getTimestamp();
  const externalId = crypto.randomUUID();
  const relativeUrl = "/v1.0/qr/qr-mpm-generate";

  const body = {
    partnerReferenceNo: params.partnerReferenceNo,
    amount: {
      value: `${params.amount}.00`,
      currency: "IDR",
    },
    feeType: "OUR",
    merchantId: MERCHANT_ID,
    terminalId: TERMINAL_ID,
  };

  const minifiedBody = JSON.stringify(body);
  const bodyHash = sha256Hex(minifiedBody);
  const stringToSign = `POST:${relativeUrl}:${accessToken}:${bodyHash}:${timestamp}`;
  const signature = signHMACSHA512(CLIENT_SECRET, stringToSign);

  const res = await fetch(`${BASE_URL}${relativeUrl}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      "X-TIMESTAMP": timestamp,
      "X-PARTNER-ID": CLIENT_ID,
      "X-EXTERNAL-ID": externalId,
      "CHANNEL-ID": "95221",
      "X-SIGNATURE": signature,
    },
    body: minifiedBody,
  });

  const data = await res.json();

  if (data.responseCode !== "2000700" && data.responseCode !== "200") {
    throw new Error(`DANA generateQRIS failed: ${JSON.stringify(data)}`);
  }

  return {
    qrContent: data.qrContent,
    qrImage: data.qrImage,
    referenceNo: data.referenceNo,
    partnerReferenceNo: params.partnerReferenceNo,
  };
}
