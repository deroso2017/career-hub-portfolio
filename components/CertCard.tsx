"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type Cert = {
  file: string;
  title: string;
  icon: string;
  category: string;
};

type Lang = "de" | "en";

interface CertCardProps {
  cert: Cert;
  lang: Lang;
  isAdmin: boolean;
  onOpenPopup: (url: string) => void;
  onEdit: (cert: Cert) => void;
  onDelete: (cert: Cert) => void;
}

export default function CertCard({
  cert,
  lang,
  isAdmin,
  onOpenPopup,
  onEdit,
  onDelete,
}: CertCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const encodedFile = encodeURIComponent(cert.file);
  const baseDocUrl = `/api/documents/certifications?lang=${lang}&file=${encodedFile}`;
  const previewImgUrl = `${baseDocUrl}&preview=1`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl",
        "border border-white/10 bg-[#111824]/90",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:border-indigo-400/45 hover:shadow-[0_16px_40px_-15px_rgba(79,70,229,0.35)]",
      )}
    >
      {/* Document Image — Click opens popup */}
      <button
        type="button"
        onClick={() => onOpenPopup(baseDocUrl)}
        aria-label={
          lang === "de"
            ? `${cert.title} in Popup öffnen`
            : `Open ${cert.title} in popup`
        }
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-slate-900 text-left",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400",
        )}
      >
        {!imgFailed ? (
          <Image
            src={previewImgUrl}
            alt={cert.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
            onError={() => setImgFailed(true)}
            className={cn(
              "object-cover object-top",
              "transition-transform duration-500 ease-out group-hover:scale-105",
            )}
          />
        ) : (
          <div
            className={cn(
              "flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center",
              "bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-950",
            )}
          >
            <span className="text-3xl" aria-hidden="true">
              {cert.icon}
            </span>
            <span className="text-xs font-medium text-slate-400">
              {lang === "de" ? "Dokumentvorschau" : "Document preview"}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0",
            "bg-gradient-to-t from-[#0b0f17]/85 via-transparent to-transparent",
            "opacity-60 transition-opacity duration-300 group-hover:opacity-100",
          )}
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-3 flex justify-center",
            "translate-y-1.5 opacity-0 transition-all duration-200",
            "group-hover:translate-y-0 group-hover:opacity-100",
          )}
        >
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full bg-indigo-500 px-3.5 py-1.5",
              "text-xs font-semibold text-white shadow-lg shadow-indigo-950/60",
            )}
          >
            <Eye size={13} />
            {lang === "de" ? "Popup öffnen" : "Open popup"}
          </span>
        </div>
      </button>

      {/* Card Details */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
            <span aria-hidden="true">{cert.icon}</span>
            <span>{cert.category}</span>
          </span>
          <span className="text-[11px] uppercase tracking-wider text-slate-400">
            PDF
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-100">
            {cert.title}
          </h3>
          <p className="mt-1 truncate text-xs text-slate-400">{cert.file}</p>
        </div>

        <div className="mt-auto space-y-2 pt-2">
          <button
            type="button"
            onClick={() => onOpenPopup(baseDocUrl)}
            className={cn(
              "btn-secondary w-full justify-center gap-1.5 text-sm",
              imgFailed && "border-indigo-400/30",
            )}
          >
            <span>{lang === "de" ? "Dokument ansehen" : "View document"}</span>
            <ExternalLink size={14} />
          </button>

          {isAdmin && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onEdit(cert)}
                className={cn(
                  "btn-secondary flex-1 justify-center gap-1 text-xs",
                )}
              >
                <Pencil size={13} />
                Edit
              </button>
              <button
                type="button"
                aria-label={`Delete ${cert.title}`}
                onClick={() => onDelete(cert)}
                className={cn(
                  "btn-secondary px-3 text-red-300",
                  "hover:border-red-400/40 hover:bg-red-500/10",
                )}
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
