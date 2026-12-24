"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Download, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ModalLang = "de" | "en";

export interface PdfPopupModalProps {
  open: boolean;
  title: string;
  sourceUrl: string;
  pdfData: ArrayBuffer | null;
  loading: boolean;
  error: string;
  lang: ModalLang;
  onClose: () => void;
}

export default function PdfPopupModal({
  open,
  title,
  sourceUrl,
  pdfData,
  loading,
  error,
  lang,
  onClose,
}: PdfPopupModalProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [renderError, setRenderError] = useState("");
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !pdfData || loading || error) return;

    let cancelled = false;
    setRenderError("");
    setRendering(true);

    async function renderPages() {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        if (pdfData!.byteLength === 0) {
          throw new Error("PDF buffer is 0 bytes.");
        }

        const bytes = new Uint8Array(pdfData!.slice(0));
        const pdf = await pdfjs.getDocument({ data: bytes }).promise;

        if (cancelled || !containerRef.current) return;
        containerRef.current.innerHTML = "";

        const availableWidth = Math.max(
          280,
          containerRef.current.clientWidth - 32,
        );

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdf.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const scale = availableWidth / unscaledViewport.width;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          if (!context) continue;

          const dpr = window.devicePixelRatio || 1;
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.className = cn(
            "mx-auto block max-w-full rounded-xl bg-white shadow-2xl",
          );

          context.setTransform(dpr, 0, 0, dpr, 0, 0);
          await page.render({ canvas, canvasContext: context, viewport })
            .promise;

          if (!cancelled && containerRef.current) {
            containerRef.current.appendChild(canvas);
          }
        }
      } catch (err) {
        console.error("[PDF PREVIEW RENDER ERROR]", err);
        if (!cancelled) {
          setRenderError(
            err instanceof Error ? err.message : "Failed to render PDF.",
          );
        }
      } finally {
        if (!cancelled) {
          setRendering(false);
        }
      }
    }

    void renderPages();

    return () => {
      cancelled = true;
    };
  }, [open, pdfData, loading, error]);

  if (!open) return null;

  const downloadHref = sourceUrl
    ? `${sourceUrl}${sourceUrl.includes("?") ? "&" : "?"}download=1`
    : "";

  const displayError = error || renderError;
  const isBusy = loading || rendering;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        title || (lang === "de" ? "Dokumentvorschau" : "Document preview")
      }
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6",
        "bg-black/75",
      )}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "flex h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl",
          "border border-white/10 bg-[#0e141d]",
          "shadow-[0_24px_80px_rgba(0,0,0,0.75)]",
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5",
            "border-b border-white/10 bg-[#121924]",
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={cn(
                "shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300",
                "border border-indigo-400/25 bg-indigo-500/15",
              )}
            >
              PDF
            </span>
            <h2 className="truncate text-sm font-semibold text-slate-100 sm:text-base">
              {title ||
                (lang === "de" ? "Dokumentvorschau" : "Document preview")}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {pdfData && !isBusy && !displayError && downloadHref && (
              <a
                href={downloadHref}
                download
                className={cn("btn-primary gap-1.5 px-3 py-2 text-xs")}
              >
                <span>{lang === "de" ? "Download" : "Download"}</span>
                <Download size={13} aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === "de" ? "Schließen" : "Close"}
              className={cn(
                "btn-secondary px-2.5 py-2 text-xs text-slate-300 hover:text-white",
              )}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={cn(
            "relative flex-1 overflow-y-auto p-4 sm:p-6",
            "bg-[#090d13]",
          )}
        >
          {isBusy && (
            <div className="flex h-full flex-col items-center justify-center gap-2.5 text-slate-300">
              <Loader2
                className="animate-spin text-indigo-400"
                size={26}
                aria-hidden="true"
              />
              <span className="text-xs text-slate-300 sm:text-sm">
                {lang === "de" ? "Dokument wird geladen…" : "Loading document…"}
              </span>
            </div>
          )}

          {!isBusy && displayError && (
            <div className="mx-auto flex h-full max-w-md flex-col items-center justify-center gap-3 px-6 text-center">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-2xl text-red-400",
                  "border border-red-400/25 bg-red-500/12",
                )}
              >
                <AlertCircle size={22} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-slate-100">
                {displayError}
              </p>
              {sourceUrl && (
                <p className="break-all text-xs text-slate-400">{sourceUrl}</p>
              )}
            </div>
          )}

          <div
            ref={containerRef}
            className={cn(
              "space-y-5",
              isBusy || displayError ? "hidden" : "block",
            )}
          />
        </div>
      </div>
    </div>
  );
}
