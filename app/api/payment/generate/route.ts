import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { generateQRIS } from "@/lib/dana";

export async function POST(req: NextRequest) {
  try {
    const { amount, productName, planLabel } = await req.json();

    if (!amount || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const partnerReferenceNo = `KNS${nanoid(10).toUpperCase()}`;

    const result = await generateQRIS({ partnerReferenceNo, amount });

    return NextResponse.json({
      qrContent: result.qrContent,
      qrImage: result.qrImage,
      referenceNo: result.referenceNo,
      partnerReferenceNo: result.partnerReferenceNo,
      productName,
      planLabel,
      amount,
    });
  } catch (err) {
    console.error("Payment generate error:", err);
    return NextResponse.json(
      { error: "Gagal generate QRIS. Coba lagi." },
      { status: 500 }
    );
  }
}
