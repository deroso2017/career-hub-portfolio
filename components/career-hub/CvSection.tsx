"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Lang } from "./types";
import PdfPreview from "./PdfPreview";

interface CvSectionProps {
  lang: Lang;
  cvTitle: string;
  onOpenPdf: (url: string, title: string) => void;
  onNotice: (msg: string) => void;
}

export default function CvSection({ lang, cvTitle }: CvSectionProps) {
  const [previewError] = useState<string | null>(null);

  const cvUrl = `/api/documents/cv?lang=${lang}&v=${0}`;
  const downloadUrl = `${cvUrl}&download=1`;
  const docTitle = lang === "de" ? "Lebenslauf (PDF)" : "Resume / CV (PDF)";

  const handleDownload = () => {
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6 text-[#dde2ea]">
      <header
        className={cn(
          "min-w-0 rounded-3xl p-6 transition-[border-color] duration-200 sm:p-7",
          "border border-white/[0.11] bg-gradient-to-b from-[#11192e]/95 via-[#0b1120]/95 to-[#070b14]/98",
          "shadow-[0_24px_65px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]",
          "hover:border-indigo-300/35",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            <span>{lang === "de" ? "Dokumente" : "Documents"}</span>
          </h2>
          <span
            className={cn(
              "rounded-lg px-3 py-1 text-xs text-slate-300 tabular-nums",
              "border border-white/[0.11] bg-white/[0.04]",
            )}
          >
            PDF · {lang.toUpperCase()}
          </span>
        </div>

        <div className="my-4 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />

        <h1 className="text-3xl font-semibold tracking-tight text-[#eef2f7] sm:text-4xl">
          {cvTitle}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-[#b2bdd0]">
          {lang === "de"
            ? "Aktuelle Version des Lebenslaufs als PDF."
            : "The latest version of the resume in PDF format."}
        </p>
      </header>

      <div
        className={cn(
          "flex flex-col justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center",
          "border border-stone-300/12 bg-[#141923]",
        )}
      >
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[#c3d0e6]",
              "border border-[#8fa3c8]/30 bg-[#1e2636]",
            )}
          >
            <FileText size={26} aria-hidden="true" />
          </div>
          <div>
            <div className="font-semibold text-[#eef2f7]">
              {lang === "de" ? "Lebenslauf" : "Resume"} · PDF
            </div>
            <div className="mt-1 text-xs text-[#9aa6b8]">
              {lang === "de" ? "Sprache" : "Language"}: {lang.toUpperCase()}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-[#dce3ee] transition-colors",
              "border border-stone-300/15 bg-[#1b2230] hover:bg-[#242d3f]",
            )}
          >
            <span>{lang === "de" ? "Herunterladen" : "Download"}</span>
            <Download size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden rounded-3xl",
          "border border-stone-300/12 bg-[#141923]",
        )}
      >
        {previewError ? (
          <div className="p-6 text-sm text-rose-300">{previewError}</div>
        ) : (
          <PdfPreview key={cvUrl} url={cvUrl} title={docTitle} />
        )}
      </div>
    </div>
  );
}
