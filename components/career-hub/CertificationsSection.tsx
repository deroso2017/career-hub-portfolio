"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Eye, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import PdfPreview from "./PdfPreview";
import type { Cert, Lang } from "./types";

interface CertificationsSectionProps {
  lang: Lang;
  titleHeading: string;
  certs: Cert[];
  onAdd: () => void;
  onEdit?: (cert: Cert) => void;
  onDelete?: (cert: Cert) => void;
  onOpenPdf: (url: string, title: string) => void;
}

type CertKind = "sec" | "deg" | "cert";

function resolveCertMeta(cert: Cert): {
  kind: CertKind;
  tone: string;
  foilGradient: string;
  glow: string;
  tag: string;
} {
  const hay = `${cert.category} ${cert.title} ${cert.file}`.toLowerCase();

  if (
    /\b(cloud|aws|azure|gcp|security|sec|iso|devops|docker|k8s)\b/.test(hay)
  ) {
    return {
      kind: "sec",
      tone: "border-emerald-300/30 bg-emerald-400/12 text-emerald-200",
      foilGradient: "from-transparent via-emerald-200/20 to-transparent",
      glow: "group-hover:border-emerald-400/45 group-hover:shadow-[0_24px_60px_-24px_rgba(16,185,129,0.28)]",
      tag: "SEC",
    };
  }
  if (
    /\b(degree|university|bachelor|master|bsc|msc|diploma|abschluss)\b/.test(
      hay,
    )
  ) {
    return {
      kind: "deg",
      tone: "border-amber-300/30 bg-amber-400/12 text-amber-200",
      foilGradient: "from-transparent via-amber-200/25 to-transparent",
      glow: "group-hover:border-amber-400/45 group-hover:shadow-[0_24px_60px_-24px_rgba(245,158,11,0.26)]",
      tag: "DEG",
    };
  }
  return {
    kind: "cert",
    tone: "border-indigo-300/30 bg-indigo-400/12 text-indigo-200",
    foilGradient: "from-transparent via-indigo-200/22 to-transparent",
    glow: "group-hover:border-indigo-400/50 group-hover:shadow-[0_24px_60px_-24px_rgba(99,102,241,0.34)]",
    tag: "CERT",
  };
}

function CertEmblem3D({
  kind,
  size = 44,
  className = "",
}: {
  kind: CertKind;
  size?: number;
  className?: string;
}) {
  const uid = `cert3d-${kind}-${size}`;

  if (kind === "sec") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={cn(
          "shrink-0 drop-shadow-[0_8px_16px_rgba(16,185,129,0.4)]",
          className,
        )}
      >
        <defs>
          <linearGradient
            id={`${uid}-body`}
            x1="10"
            y1="6"
            x2="38"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="45%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
          <linearGradient
            id={`${uid}-rim`}
            x1="12"
            y1="8"
            x2="36"
            y2="38"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          d="M24 5L39 11.2V23.2C39 32.8 32.6 40.3 24 43.5C15.4 40.3 9 32.8 9 23.2V11.2L24 5Z"
          fill={`url(#${uid}-body)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.6"
        />
        <path
          d="M24 9.5L35 14.1V23.1C35 30.5 30.3 36.2 24 38.8V9.5Z"
          fill="#ffffff"
          fillOpacity="0.14"
        />
        <path
          d="M17.5 24.3L22 28.8L31.2 19.6"
          stroke="#f8fafc"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === "deg") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={cn(
          "shrink-0 drop-shadow-[0_8px_16px_rgba(245,158,11,0.4)]",
          className,
        )}
      >
        <defs>
          <linearGradient
            id={`${uid}-gold`}
            x1="10"
            y1="5"
            x2="38"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient
            id={`${uid}-ribbon`}
            x1="14"
            y1="28"
            x2="34"
            y2="44"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>
        <path
          d="M16 29L12.5 43L19.5 39.5L23 44L25 32"
          fill={`url(#${uid}-ribbon)`}
        />
        <path d="M32 29L35.5 43L28.5 39.5L25 44L23 32" fill="#d97706" />
        <circle
          cx="24"
          cy="20.5"
          r="13.5"
          fill={`url(#${uid}-gold)`}
          stroke="#fef9c3"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <circle cx="24" cy="20.5" r="9.8" fill="#451a03" fillOpacity="0.35" />
        <path
          d="M24 13.2L26.3 17.9L31.5 18.6L27.7 22.3L28.6 27.5L24 25L19.4 27.5L20.3 22.3L16.5 18.6L21.7 17.9L24 13.2Z"
          fill="#fef9c3"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn(
        "shrink-0 drop-shadow-[0_8px_16px_rgba(99,102,241,0.42)]",
        className,
      )}
    >
      <defs>
        <linearGradient
          id={`${uid}-seal`}
          x1="9"
          y1="6"
          x2="39"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#c7d2fe" />
          <stop offset="48%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient
          id={`${uid}-tail`}
          x1="15"
          y1="29"
          x2="33"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#3730a3" />
        </linearGradient>
      </defs>
      <path
        d="M16.5 29.5L13 43.5L20 40L24 44.2L24 31"
        fill={`url(#${uid}-tail)`}
      />
      <path d="M31.5 29.5L35 43.5L28 40L24 44.2L24 31" fill="#4f46e5" />
      <circle
        cx="24"
        cy="20.5"
        r="13.5"
        fill={`url(#${uid}-seal)`}
        stroke="#e0e7ff"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <circle
        cx="24"
        cy="20.5"
        r="9.2"
        stroke="#e0e7ff"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M19.2 20.8L22.6 24.2L29.2 17.5"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function cleanTitle(raw: string): string {
  return raw.replace(/^(\p{Extended_Pictographic}|\S+)\s+/u, "").trim() || raw;
}

function CertCardItem({
  cert,
  lang,
  onPreviewPdf,
}: {
  cert: Cert;
  lang: Lang;
  onPreviewPdf: (
    previewUrl: string,
    docUrl: string,
    title: string,
    file: string,
  ) => void;
  onOpenPdf: (url: string, title: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const encodedFile = encodeURIComponent(cert.file);
  const baseUrl = `/api/documents/certifications?lang=${lang}&file=${encodedFile}`;
  const docUrl = baseUrl;
  const previewPdfUrl = `${baseUrl}&format=base64`;
  const previewImgUrl = `${baseUrl}&preview=1`;

  const { kind, tone, foilGradient, glow, tag } = resolveCertMeta(cert);
  const title = cleanTitle(cert.title);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[26px] p-2.5 transition duration-300 hover:-translate-y-1",
        "border border-white/[0.09] bg-[#0a0f1a]/95",
        "shadow-[0_20px_50px_-28px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]",
        glow,
      )}
    >
      {/* Credential Sheet Stage */}
      <button
        type="button"
        onClick={() => onPreviewPdf(previewPdfUrl, docUrl, title, cert.file)}
        aria-label={
          lang === "de" ? `${title} Vorschau öffnen` : `Open ${title} preview`
        }
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-[18px] text-left",
          "border border-white/[0.09] bg-[#070b14]",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/75",
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 opacity-35",
            "[background-image:radial-gradient(rgba(148,163,184,0.2)_1px,transparent_1px)] [background-size:14px_14px]",
          )}
        />

        <div className="relative z-10 flex h-full w-full items-center justify-center p-3.5 pt-11 pb-8">
          <div
            className={cn(
              "relative h-full w-full overflow-hidden rounded-xl transition duration-500 ease-out",
              "border border-white/15 bg-[#0e1526]",
              "shadow-[0_14px_34px_-12px_rgba(0,0,0,0.9)]",
              "group-hover:-translate-y-0.5 group-hover:border-white/30",
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-1.5 z-20 rounded-[9px] transition-colors duration-300",
                "border border-dashed border-white/15 group-hover:border-white/30",
              )}
            />

            {!imgFailed ? (
              <Image
                src={previewImgUrl}
                alt={cert.file}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                unoptimized
                onError={() => setImgFailed(true)}
                className="object-cover object-top"
              />
            ) : (
              <div
                className={cn(
                  "relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden p-4 text-center",
                  "bg-gradient-to-br from-[#121c33] via-[#0b1120] to-[#070b14]",
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 flex items-center justify-center opacity-25 blur-[0.5px] transition duration-500",
                    "group-hover:scale-110 group-hover:opacity-35",
                  )}
                >
                  <CertEmblem3D kind={kind} size={112} />
                </div>
                <span
                  className={cn(
                    "relative z-10 rounded-full px-2.5 py-0.5 backdrop-blur-sm",
                    "border border-white/15 bg-white/[0.08] font-mono text-[10px] font-semibold tracking-wider text-slate-200",
                  )}
                >
                  PDF
                </span>
                <span className="relative z-10 text-[11px] font-medium text-slate-300">
                  {lang === "de" ? "Dokumentvorschau" : "Document preview"}
                </span>
              </div>
            )}

            {/* Foil Stamp Sweep on Hover */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -inset-y-8 -left-1/2 z-20 w-1/2 rotate-[22deg] opacity-0 blur-md transition-all duration-700 ease-out",
                "bg-gradient-to-r",
                foilGradient,
                "group-hover:left-[125%] group-hover:opacity-100",
              )}
            />
          </div>
        </div>

        {/* Top HUD */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 backdrop-blur-md",
              "border border-white/15 bg-[#090e18]/85 text-[11px] font-medium text-slate-100",
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            {cert.category}
          </span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 backdrop-blur-md",
              "border border-white/10 bg-[#090e18]/80 font-mono text-[10px] font-semibold tracking-wider text-slate-300",
            )}
          >
            {tag}
          </span>
        </div>

        {/* Bottom Docked Action Strip */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-3 bottom-2.5 z-20 flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 backdrop-blur-md transition duration-200",
            "border border-white/10 bg-[#090e18]/85",
            "group-hover:border-white/25 group-hover:bg-[#0d1424]/95",
          )}
        >
          <span className="truncate font-mono text-[10px] text-slate-300">
            {cert.file}
          </span>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-0.5 shadow-sm transition",
              "bg-indigo-500/90 text-[10px] font-semibold text-white group-hover:bg-indigo-400",
            )}
          >
            <Eye size={11} />
            {lang === "de" ? "Vorschau" : "Preview"}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="relative z-10 flex flex-1 flex-col px-3 pt-4 pb-2">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={cn(
              "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
              "shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
              tone,
            )}
          >
            <CertEmblem3D kind={kind} size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                "break-words text-[15px] font-semibold leading-snug tracking-tight text-[#f4f7fb] transition-colors",
                "group-hover:text-indigo-200",
              )}
            >
              {title}
            </h3>
            <p className="mt-1 truncate font-mono text-[11px] text-slate-500">
              {cert.file}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CertificationsSection({
  lang,
  titleHeading,
  certs,
  onOpenPdf,
}: CertificationsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [previewDoc, setPreviewDoc] = useState<{
    previewUrl: string;
    docUrl: string;
    title: string;
    file: string;
  } | null>(null);

  useEffect(() => {
    if (!previewDoc) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewDoc(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewDoc]);

  const categories = useMemo(() => {
    return Array.from(
      new Set(certs.map((c) => c.category.trim()).filter(Boolean)),
    );
  }, [certs]);

  const visibleCerts = useMemo(() => {
    if (selectedCategory === "all") return certs;
    return certs.filter((c) => c.category === selectedCategory);
  }, [certs, selectedCategory]);

  const filterPillClass = (active: boolean) =>
    cn(
      "shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-medium transition",
      active
        ? "bg-indigo-500/25 text-indigo-100 ring-1 ring-indigo-400/50"
        : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200",
    );

  return (
    <section className="space-y-6 text-slate-100">
      <header
        className={cn(
          "relative overflow-hidden rounded-3xl p-6 sm:p-8",
          "border border-white/[0.11] bg-gradient-to-b from-[#11192e]/95 via-[#0b1120]/95 to-[#070b14]/98",
          "shadow-[0_24px_65px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
        />

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/85" />
            <span>{lang === "de" ? "Qualifikationen" : "Credentials"}</span>
          </p>

          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium text-slate-300 tabular-nums",
                "border border-white/10 bg-white/[0.04]",
              )}
            >
              {visibleCerts.length} / {certs.length}
            </span>
          </div>
        </div>

        <div className="relative my-4 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />

        <h1 className="relative text-3xl font-semibold tracking-tight text-[#f4f7fb] sm:text-4xl">
          {titleHeading}
        </h1>
        <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-[#b2bdd0] sm:text-base">
          {lang === "de"
            ? "Zertifikate, Abschlüsse und berufliche Nachweise."
            : "Certificates, qualifications and professional credentials."}
        </p>
      </header>

      {categories.length > 1 && (
        <div
          className={cn(
            "flex items-center gap-1.5 overflow-x-auto rounded-2xl p-2.5 backdrop-blur-md",
            "border border-white/10 bg-[#0e1422]/90",
          )}
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={filterPillClass(selectedCategory === "all")}
          >
            {lang === "de" ? "Alle" : "All"}
          </button>

          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) =>
                    prev === category ? "all" : category,
                  )
                }
                className={filterPillClass(active)}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {visibleCerts.length === 0 ? (
        <div
          className={cn(
            "rounded-3xl px-6 py-12 text-center",
            "border border-dashed border-white/15 bg-[#0c121e]/70",
          )}
        >
          <Sparkles className="mx-auto mb-3 text-slate-500" size={22} />
          <p className="text-base font-medium text-slate-200">
            {lang === "de" ? "Keine Zertifikate" : "No certificates found"}
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "mt-4 inline-flex items-center rounded-xl px-4 py-2 text-xs font-medium text-white transition",
              "border border-white/15 bg-white/[0.06] hover:bg-white/[0.12]",
            )}
          >
            {lang === "de" ? "Filter zurücksetzen" : "Reset filter"}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCerts.map((cert) => (
            <CertCardItem
              key={cert.file}
              cert={cert}
              lang={lang}
              onPreviewPdf={(previewUrl, docUrl, title, file) =>
                setPreviewDoc({ previewUrl, docUrl, title, file })
              }
              onOpenPdf={onOpenPdf}
            />
          ))}
        </div>
      )}

      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          onClick={() => setPreviewDoc(null)}
          className={cn(
            "fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md sm:p-6",
            "bg-[#03060c]/80",
          )}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px]",
              "border border-white/[0.12] bg-[#0b101b]",
              "shadow-[0_36px_110px_-18px_rgba(0,0,0,0.98)]",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between gap-4 px-6 py-4",
                "border-b border-white/[0.08] bg-[#11192d]",
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-300">
                    {lang === "de" ? "PDF-Vorschau" : "PDF Preview"}
                  </span>
                  <span className="truncate font-mono text-[11px] text-slate-400">
                    {previewDoc.file}
                  </span>
                </div>
                <h2 className="truncate text-lg font-semibold text-white">
                  {previewDoc.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label={lang === "de" ? "Schließen" : "Close"}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition",
                    "border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] hover:text-white",
                  )}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-[#0c111b]">
              <PdfPreview
                url={previewDoc.previewUrl}
                title={previewDoc.title}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
