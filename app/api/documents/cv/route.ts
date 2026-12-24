import { NextRequest, NextResponse } from "next/server";
import { getDocument, putDocument } from "@/lib/storage";

export const runtime = "nodejs";

const CV_KEYS = {
  de: "cv/de/lebenslauf90.pdf",
  en: "cv/en/cv.pdf",
} as const;

export async function GET(req: NextRequest) {
  const lang = req.nextUrl.searchParams.get("lang") === "de" ? "de" : "en";
  const download = req.nextUrl.searchParams.get("download") === "1";
  const preview = req.nextUrl.searchParams.get("preview") === "1";

  const bytes = await getDocument(CV_KEYS[lang]);
  if (!bytes || bytes.length === 0) {
    return NextResponse.json(
      { error: "CV PDF is not available in storage yet." },
      { status: 404 },
    );
  }

  if (preview) {
    return NextResponse.json(
      { base64: Buffer.from(bytes).toString("base64") },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const filename = lang === "de" ? "lebenslauf.pdf" : "cv.pdf";

  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function PUT(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file");
  const lang = formData.get("lang") === "de" ? "de" : "en";

  const isPdf =
    file instanceof File &&
    (file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf"));

  if (!isPdf) {
    return NextResponse.json(
      { error: "Please upload a PDF file." },
      { status: 400 },
    );
  }

  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString("ascii") !== "%PDF-") {
    return NextResponse.json(
      { error: "Invalid PDF file header." },
      { status: 400 },
    );
  }

  await putDocument(CV_KEYS[lang], buf);
  return NextResponse.json({ ok: true });
}
