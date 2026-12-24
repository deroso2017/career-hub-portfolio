import { NextRequest, NextResponse } from "next/server";
import { getDocument } from "@/lib/storage";

export const runtime = "nodejs";

const PREVIEW_FORMATS: { ext: string; mime: string }[] = [
  { ext: ".png", mime: "image/png" },
  { ext: ".webp", mime: "image/webp" },
  { ext: ".jpg", mime: "image/jpeg" },
];

export async function GET(req: NextRequest) {
  const file = req.nextUrl.searchParams.get("file") || "";
  const lang = req.nextUrl.searchParams.get("lang") === "de" ? "de" : "en";
  const format = req.nextUrl.searchParams.get("format");
  const isPreview = req.nextUrl.searchParams.get("preview") === "1";
  const forceDownload = req.nextUrl.searchParams.get("download") === "1";

  if (!/^[a-zA-Z0-9._-]+\.pdf$/i.test(file) || file.includes("..")) {
    return NextResponse.json({ error: "Invalid filename." }, { status: 400 });
  }

  try {
    if (format === "base64") {
      const key = `certifications/${lang}/${file}`;
      const bytes = await getDocument(key);

      if (!bytes) {
        return NextResponse.json(
          { error: "Certificate PDF not found.", key },
          { status: 404 },
        );
      }

      if (bytes.byteLength === 0) {
        return NextResponse.json(
          { error: "Certificate PDF is empty (0 bytes).", key },
          { status: 422 },
        );
      }

      return NextResponse.json(
        { base64: Buffer.from(bytes).toString("base64") },
        {
          headers: {
            "Cache-Control": "private, no-store",
            "X-Cert-Mode": "base64",
          },
        },
      );
    }

    if (isPreview) {
      const baseName = file.replace(/\.pdf$/i, "");

      for (const { ext, mime } of PREVIEW_FORMATS) {
        const previewKey = `certifications/${lang}/previews/${baseName}${ext}`;
        const previewBytes = await getDocument(previewKey);

        if (previewBytes) {
          if (previewBytes.byteLength === 0) {
            return NextResponse.json(
              { error: "Certificate preview image is empty.", key: previewKey },
              { status: 422 },
            );
          }

          return new NextResponse(new Uint8Array(previewBytes), {
            headers: {
              "Content-Type": mime,
              "Content-Length": String(previewBytes.byteLength),
              "Content-Disposition": `inline; filename="${baseName}${ext}"`,
              "Cache-Control": "private, max-age=3600",
            },
          });
        }
      }

      return NextResponse.json(
        { error: "Certificate preview image not found." },
        { status: 404 },
      );
    }

    const key = `certifications/${lang}/${file}`;
    const bytes = await getDocument(key);

    if (!bytes) {
      return NextResponse.json(
        { error: "Certificate PDF not found.", key },
        { status: 404 },
      );
    }

    if (bytes.byteLength === 0) {
      return NextResponse.json(
        { error: "Certificate PDF is empty (0 bytes).", key },
        { status: 422 },
      );
    }

    const disposition = forceDownload ? "attachment" : "inline";

    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Length": String(bytes.byteLength),
        "Content-Disposition": `${disposition}; filename="${file}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("[Certificate API] Failed to retrieve document:", error);

    return NextResponse.json(
      { error: "Document storage failed. Check the server logs." },
      { status: 502 },
    );
  }
}
