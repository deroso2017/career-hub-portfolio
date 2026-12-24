"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export type PreviewLang = "de" | "en";

interface CertPreviewFrameProps {
  imageSrc?: string;
  title: string;
  icon: string;
  category: string;
  lang: PreviewLang;
  onOpen: () => void;
}

export default function CertPreviewFrame({
  imageSrc,
  title,
  icon,
  category,
  lang,
  onOpen,
}: CertPreviewFrameProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(imageSrc) && !imgError;

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden",
        "border-b border-white/10 bg-[#121923]",
      )}
    >
      {showImage && imageSrc ? (
        <Image
          src={imageSrc}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized
          onError={() => setImgError(true)}
          className={cn(
            "object-cover object-top",
            "transition-transform duration-300 group-hover:scale-[1.03]",
          )}
        />
      ) : (
        <div
          className={cn(
            "flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center",
            "bg-gradient-to-br from-[#162032] to-[#0d131c]",
          )}
        >
          <span className="text-3xl" aria-hidden="true">
            {icon}
          </span>
          <span className="text-xs text-slate-400">
            {lang === "de"
              ? "Kein Vorschaubild hinterlegt"
              : "No preview image available"}
          </span>
        </div>
      )}

      <span
        className={cn(
          "pointer-events-none absolute top-3 left-3 z-10 rounded-full px-2.5 py-1",
          "border border-white/15 bg-[#0b0f14]/85 text-[11px] font-medium text-slate-100 backdrop-blur-md",
        )}
      >
        {category}
      </span>

      <span
        className={cn(
          "pointer-events-none absolute top-3 right-3 z-10 rounded-md px-2 py-0.5",
          "border border-indigo-400/25 bg-[#0b0f14]/85 text-[10px] font-semibold uppercase tracking-wider text-indigo-200 backdrop-blur-md",
        )}
      >
        PDF
      </span>

      <button
        type="button"
        onClick={onOpen}
        aria-label={
          lang === "de"
            ? `Vorschau für ${title} öffnen`
            : `Open preview for ${title}`
        }
        className={cn(
          "absolute inset-0 z-20 flex items-end justify-center p-3",
          "bg-gradient-to-t from-[#0b0f14]/75 via-[#0b0f14]/15 to-transparent",
          "opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400",
        )}
      >
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5",
            "border border-indigo-300/30 bg-indigo-600 text-xs font-semibold text-white shadow-lg",
            "transition-colors hover:bg-indigo-500",
          )}
        >
          <Eye size={13} aria-hidden="true" />
          {lang === "de" ? "Vorschau öffnen" : "Open preview"}
        </span>
      </button>
    </div>
  );
}
