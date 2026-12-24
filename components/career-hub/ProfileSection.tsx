"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  GraduationCap,
  Languages,
  MapPin,
  Sparkles,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";
import type { Lang, NavId, ProfileTranslations } from "./types";

interface ProfileSectionProps {
  lang: Lang;
  t: ProfileTranslations;
  onNavigate: (id: NavId) => void;
}

interface ExperienceItem {
  period: string;
  company: string;
  location?: string;
  summary: string;
}

interface EducationItem {
  title: string;
  institution?: string;
  period?: string;
  note?: string;
  isNote?: boolean;
}

interface LanguageBadgeItem {
  code: string;
  label: string;
}

const STACK_GROUPS = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Angular"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Python", "REST APIs", "Java", "Spring Boot"],
  },
  {
    label: "Cloud & DB",
    items: ["AWS", "Docker", "PostgreSQL", "CI/CD"],
  },
];

const LANG_CODE_MAP: Record<string, string> = {
  german: "DE",
  deutsch: "DE",
  english: "EN",
  englisch: "EN",
  persian: "FA",
  farsi: "FA",
  persisch: "FA",
  turkish: "TR",
  türkisch: "TR",
  azerbaijani: "AZ",
  azeri: "AZ",
  aserbaidschanisch: "AZ",
  french: "FR",
  französisch: "FR",
  spanish: "ES",
  spanisch: "ES",
  italian: "IT",
  italienisch: "IT",
  arabic: "AR",
  arabisch: "AR",
};

function stripMarkdownHeading(value: string): string {
  return value
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/^#+\s*/, "")
    .replace(/:\s*$/, "")
    .trim();
}

function normalizeSkillBody(body: string, heading: string): string {
  const trimmed = body.trim();
  if (!trimmed) return "";

  const cleanHeading = stripMarkdownHeading(heading).toLowerCase();
  const lines = trimmed.split("\n");
  const firstLineClean = stripMarkdownHeading(
    lines[0].replace(/^[-*]\s+/, ""),
  ).toLowerCase();

  if (cleanHeading && firstLineClean === cleanHeading && lines.length > 1) {
    return lines.slice(1).join("\n").trim();
  }

  return trimmed;
}

function parseLanguageEntries(line: string): LanguageBadgeItem[] {
  const cleaned = line
    .replace(/^[-*•]\s*/, "")
    .replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .trim();

  if (!cleaned) return [];

  // Leading code: "DE Full Professional: German" or "DE: German"
  const leadingCode = cleaned.match(
    /^(DE|EN|FA|TR|AZ|FR|ES|IT|AR)\b[:\s—–-]*(.*)$/i,
  );
  if (leadingCode) {
    return [
      {
        code: leadingCode[1].toUpperCase(),
        label: leadingCode[2].trim() || leadingCode[1].toUpperCase(),
      },
    ];
  }

  // Trailing code: "German (DE)"
  const trailingCode = cleaned.match(
    /^(.*?)\s*\((DE|EN|FA|TR|AZ|FR|ES|IT|AR)\)\s*$/i,
  );
  if (trailingCode) {
    return [
      {
        code: trailingCode[2].toUpperCase(),
        label: trailingCode[1].trim(),
      },
    ];
  }

  // Proficiency prefix with comma-separated languages: "Native: Persian, Turkish, Azerbaijani"
  const colonIdx = cleaned.indexOf(":");
  if (colonIdx !== -1) {
    const level = cleaned.slice(0, colonIdx).trim();
    const rest = cleaned.slice(colonIdx + 1).trim();
    const parts = rest
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    if (parts.length > 1) {
      return parts.map((langName) => {
        const matchedKey = Object.keys(LANG_CODE_MAP).find((key) =>
          new RegExp(`\\b${key}\\b`, "i").test(langName),
        );
        return {
          code: matchedKey ? LANG_CODE_MAP[matchedKey] : "",
          label: `${level}: ${langName}`,
        };
      });
    }
  }

  const matchedKey = Object.keys(LANG_CODE_MAP).find((key) =>
    new RegExp(`\\b${key}\\b`, "i").test(cleaned),
  );
  return [
    {
      code: matchedKey ? LANG_CODE_MAP[matchedKey] : "",
      label: cleaned,
    },
  ];
}

function handleDepthMove(e: MouseEvent<HTMLElement>, maxTilt = 3.5) {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty("--rx", `${(-py * maxTilt).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(px * maxTilt).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
  el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
}

function handleDepthLeave(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
  el.style.setProperty("--gx", "50%");
  el.style.setProperty("--gy", "0%");
}

function MarkdownContent({
  content,
  accent = "indigo",
}: {
  content: string;
  accent?: "indigo" | "teal";
}) {
  return (
    <div
      className={cn(
        "min-w-0 max-w-[72ch] [overflow-wrap:anywhere] text-[15px] leading-[1.78] text-slate-300 sm:text-base",
        "[&_h3]:mb-2.5 [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-slate-100 [&_h3:first-child]:mt-0",
        "[&_li]:my-2 [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5",
        "[&_p]:my-3 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-white",
        "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5",
        accent === "teal"
          ? "[&_ul]:marker:text-teal-400 [&_ol]:marker:text-teal-400"
          : "[&_ul]:marker:text-indigo-400 [&_ol]:marker:text-indigo-400",
      )}
    >
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}

function parseExperienceMarkdown(markdown: string): ExperienceItem[] {
  const lines = markdown
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return [];

  const items: ExperienceItem[] = [];

  for (const raw of lines) {
    const cleaned = raw.replace(/^[-*]\s+/, "").trim();
    const match = cleaned.match(/^\*\*(.+?)\*\*\s*(?:\*(.+?)\*|(.+))?$/);

    if (!match) return [];

    const header = stripMarkdownHeading(match[1]);
    const summary = (match[2] ?? match[3] ?? "").trim();

    if (header.includes("|")) {
      const [period = "", companyPart = ""] = header
        .split("|")
        .map((s) => s.trim());
      const locMatch = companyPart.match(/^(.*?)\s*\((.+?)\)\s*$/);

      items.push({
        period,
        company: locMatch ? locMatch[1].trim() : companyPart,
        location: locMatch ? locMatch[2].trim() : undefined,
        summary,
      });
    } else {
      items.push({
        period: "",
        company: header,
        summary,
      });
    }
  }

  return items;
}

function ExperienceTimeline({ markdown }: { markdown: string }) {
  const items = parseExperienceMarkdown(markdown);

  if (items.length === 0) {
    return <MarkdownContent content={markdown} accent="indigo" />;
  }

  return (
    <ol className="relative ml-3 space-y-4 border-l border-indigo-400/25 pl-7">
      {items.map((item, idx) => (
        <li
          key={idx}
          onMouseMove={(e) => handleDepthMove(e, 2.5)}
          onMouseLeave={handleDepthLeave}
          style={{
            transform:
              "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          }}
          className={cn(
            "relative min-w-0 rounded-2xl p-5 transition-[transform,border-color,box-shadow] duration-200 sm:p-6",
            "border border-white/[0.09] bg-gradient-to-br from-[#121a2e]/95 via-[#0d1322]/95 to-[#090d18]/95",
            "shadow-[0_16px_38px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)]",
            "hover:border-indigo-400/40 hover:shadow-[0_24px_52px_-20px_rgba(99,102,241,0.25)]",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[34px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-[#090e1a]",
              idx === 0
                ? "bg-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.9)]"
                : item.period
                  ? "bg-slate-400"
                  : "bg-amber-300/90",
            )}
          />

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-base font-semibold tracking-[-0.01em] text-slate-50 sm:text-lg">
                {item.company}
              </h3>
              {item.location && (
                <span className="mt-0.5 block text-xs font-medium text-slate-400 sm:text-sm">
                  {item.location}
                </span>
              )}
            </div>

            {item.period && (
              <span
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs font-medium text-indigo-200 tabular-nums",
                  "border border-indigo-300/25 bg-indigo-500/15",
                )}
              >
                {item.period}
              </span>
            )}
          </div>

          {item.summary && (
            <p className="mt-3 max-w-[68ch] [overflow-wrap:anywhere] text-[15px] leading-[1.75] text-slate-300">
              {item.summary}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

function parseEducationMarkdown(markdown: string): EducationItem[] {
  const lines = markdown
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return [];

  const items: EducationItem[] = [];

  for (const raw of lines) {
    const cleaned = raw.replace(/^[-*]\s+/, "").trim();
    const match = cleaned.match(/^\*\*(.+?)\*\*\s*(?:[—–-]\s*(.+)|(.+))?$/);

    if (!match) return [];

    const title = stripMarkdownHeading(match[1]);
    const rest = (match[2] ?? match[3] ?? "").trim();

    if (!rest) {
      items.push({ title, isNote: true });
      continue;
    }

    const hasPeriod = /\(?\d{2}\.\d{4}|\(\d{4}/.test(rest);
    if (
      !hasPeriod &&
      /zertifikat|sprach|b2|c1|telc|certification/i.test(`${title} ${rest}`)
    ) {
      items.push({ title, note: rest, isNote: true });
      continue;
    }

    const periodMatch = rest.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    items.push({
      title,
      institution: periodMatch ? periodMatch[1].trim() : rest,
      period: periodMatch ? periodMatch[2].trim() : undefined,
    });
  }

  return items;
}

function EducationTimeline({ markdown }: { markdown: string }) {
  const items = parseEducationMarkdown(markdown);

  if (items.length === 0) {
    return <MarkdownContent content={markdown} accent="indigo" />;
  }

  return (
    <div className="space-y-4">
      <ol className="relative ml-3 space-y-4 border-l border-teal-400/25 pl-7">
        {items
          .filter((item) => !item.isNote)
          .map((item, idx) => (
            <li
              key={idx}
              onMouseMove={(e) => handleDepthMove(e, 2.5)}
              onMouseLeave={handleDepthLeave}
              style={{
                transform:
                  "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
              }}
              className={cn(
                "relative min-w-0 rounded-2xl p-5 transition-[transform,border-color,box-shadow] duration-200 sm:p-6",
                "border border-white/[0.09] bg-gradient-to-br from-[#101c2b]/95 via-[#0c1421]/95 to-[#080d17]/95",
                "shadow-[0_16px_38px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)]",
                "hover:border-teal-400/40 hover:shadow-[0_24px_52px_-20px_rgba(45,212,191,0.22)]",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[34px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-[#090e1a]",
                  idx === 0
                    ? "bg-teal-300 shadow-[0_0_14px_rgba(94,234,212,0.9)]"
                    : "bg-indigo-400/80",
                )}
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-slate-50 sm:text-lg">
                    {item.title}
                  </h3>
                  {item.institution && (
                    <p className="mt-0.5 text-sm text-slate-400">
                      {item.institution}
                    </p>
                  )}
                </div>

                {item.period && (
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-3 py-1 text-xs font-medium text-teal-200 tabular-nums",
                      "border border-teal-300/25 bg-teal-500/15",
                    )}
                  >
                    {item.period}
                  </span>
                )}
              </div>
            </li>
          ))}
      </ol>

      {items
        .filter((item) => item.isNote)
        .map((item, idx) => (
          <div
            key={idx}
            className={cn(
              "flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm",
              "border border-amber-300/20 bg-gradient-to-r from-amber-500/10 via-[#0e1424] to-teal-500/10",
              "shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
            )}
          >
            <span className="font-medium text-amber-200">{item.title}</span>
            {item.note && (
              <span
                className={cn(
                  "rounded-lg px-3 py-1 text-xs font-medium text-slate-100",
                  "border border-white/[0.1] bg-white/[0.05]",
                )}
              >
                {item.note}
              </span>
            )}
          </div>
        ))}
    </div>
  );
}

export default function ProfileSection({
  lang,
  t,
  onNavigate,
}: ProfileSectionProps) {
  const [profileTab, setProfileTab] = useState(0);

  const kpis: [string, string][] = [
    [t.kpi_exp_val ?? "", t.kpi_exp_lbl ?? ""],
    [t.kpi_ihk_val ?? "", t.kpi_ihk_lbl ?? ""],
    [t.kpi_math_val ?? "", t.kpi_math_lbl ?? ""],
    [t.kpi_aws_val ?? "", t.kpi_aws_lbl ?? ""],
  ];

  const paragraphs: string[] =
    (t.prof_pitch_body ?? "")
      .match(/<p>([\s\S]*?)<\/p>/g)
      ?.map((p: string) => p.replace(/<\/?p>/g, "").trim()) ?? [];

  const profileTabs: { label: string; icon: typeof Briefcase }[] = [
    { label: t.tab_exp ?? "", icon: Briefcase },
    { label: t.tab_edu ?? "", icon: GraduationCap },
    { label: t.tab_skills ?? "", icon: Code2 },
  ];

  const factItems = [
    (t.sidebar_fact_nat ?? "").replaceAll("*", "").replace(/^-\s*/, "").trim(),
  ].filter(Boolean);

  const languageLines = (t.sidebar_lang_body ?? "")
    .replaceAll("*", "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const languageBadges = languageLines.flatMap(parseLanguageEntries);

  const techHeading =
    stripMarkdownHeading(t.skills_tech_head ?? "") ||
    (lang === "de" ? "Technisch & Methodisch" : "Technical & Methodical");
  const softHeading =
    stripMarkdownHeading(t.skills_soft_head ?? "") ||
    (lang === "de"
      ? "Kommunikation & Arbeitsweise"
      : "Communication & Mindset");

  const techBody = normalizeSkillBody(t.skills_tech_body ?? "", techHeading);
  const softBody = normalizeSkillBody(t.skills_soft_body ?? "", softHeading);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setProfileTab((prev) => (prev + 1) % profileTabs.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setProfileTab(
        (prev) => (prev - 1 + profileTabs.length) % profileTabs.length,
      );
    }
  };

  return (
    <div className="relative isolate mx-auto w-full max-w-7xl space-y-7 font-sans antialiased">
      {/* Ambient canvas mesh + subtle dot grid for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-16 z-0 h-[34rem] overflow-hidden rounded-[2.5rem]"
      >
        <div
          className="h-full w-full opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.9), rgba(0,0,0,0.15) 75%, transparent)",
          }}
        />
        <div className="absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-sky-400/10 to-emerald-400/15 blur-3xl" />
      </div>

      {/* Hero Header */}
      <header
        onMouseMove={(e) => handleDepthMove(e, 3)}
        onMouseLeave={handleDepthLeave}
        style={{
          transform:
            "perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        }}
        className={cn(
          "relative z-10 overflow-hidden rounded-3xl p-6 transition-[transform,border-color] duration-200 sm:p-10",
          "border border-white/[0.12] bg-gradient-to-br from-[#131c31]/95 via-[#0b1120]/95 to-[#060912]/98",
          "shadow-[0_32px_90px_-32px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.14)]",
          "hover:border-indigo-300/35",
        )}
      >
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(520px circle at var(--gx, 50%) var(--gy, 0%), rgba(129, 140, 248, 0.18), transparent 65%)",
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />

        <div className="relative z-10 flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0 max-w-2xl">
            <div
              className={cn(
                "mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium tracking-wide text-emerald-200",
                "border border-emerald-400/30 bg-emerald-500/10",
              )}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.95)]" />
              <span>
                {lang === "de"
                  ? "Offen für spannende Herausforderungen"
                  : "Open to exciting opportunities"}
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-slate-50 sm:text-6xl">
              Behdad Tabrizi
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-slate-300 sm:text-lg">
              {t.prof_sub_title ?? ""}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin
                size={15}
                aria-hidden="true"
                className="shrink-0 text-indigo-300"
              />
              <span className="min-w-0">
                {(t.prof_location ?? "").replace("📍 ", "")}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className={cn(
                "group inline-flex items-center gap-2 rounded-xl px-4.5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200",
                "bg-slate-50 shadow-[0_14px_30px_-10px_rgba(129,140,248,0.5)]",
                "hover:-translate-y-0.5 hover:bg-white active:translate-y-0",
              )}
            >
              <span>
                {lang === "de" ? "Projekte entdecken" : "Explore projects"}
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className={cn(
                "inline-flex items-center rounded-xl px-4.5 py-2.5 text-sm font-medium text-slate-100 transition-all duration-200",
                "border border-white/[0.15] bg-white/[0.05]",
                "hover:-translate-y-0.5 hover:border-indigo-300/40 hover:bg-white/[0.09] active:translate-y-0",
              )}
            >
              {lang === "de" ? "Kontakt" : "Contact"}
            </button>
          </div>
        </div>
      </header>

      {/* KPI Strip */}
      <section
        aria-label="Key highlights"
        className="relative z-10 grid grid-cols-2 gap-3.5 xl:grid-cols-4"
      >
        {kpis.map(([val, lbl], idx) => (
          <div
            key={idx}
            onMouseMove={(e) => handleDepthMove(e, 5)}
            onMouseLeave={handleDepthLeave}
            style={{
              transform:
                "perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
            }}
            className={cn(
              "group relative min-w-0 overflow-hidden rounded-2xl p-5 transition-[transform,border-color,box-shadow] duration-200",
              "border border-white/[0.1] bg-gradient-to-b from-[#11192d]/95 to-[#090e1a]/98",
              "shadow-[0_18px_42px_-22px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)]",
              "hover:-translate-y-0.5 hover:border-indigo-300/40 hover:shadow-[0_24px_52px_-20px_rgba(99,102,241,0.26)]",
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/50 to-transparent"
            />
            <div className="bg-gradient-to-br from-white via-slate-100 to-teal-200 bg-clip-text text-2xl font-semibold tracking-tight text-transparent tabular-nums sm:text-3xl">
              {val}
            </div>
            <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.13em] text-slate-400">
              {lbl}
            </div>
          </div>
        ))}
      </section>

      {/* 2-Column Grid: About Me + Core Technologies Sidebar */}
      <div className="relative z-10 grid items-stretch gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <section
          onMouseMove={(e) => handleDepthMove(e, 2.5)}
          onMouseLeave={handleDepthLeave}
          style={{
            transform:
              "perspective(1300px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          }}
          className={cn(
            "flex h-full min-w-0 flex-col rounded-3xl p-6 transition-[transform,border-color] duration-200 sm:p-8",
            "border border-white/[0.1] bg-gradient-to-b from-[#101729]/95 to-[#090e1a]/98",
            "shadow-[0_24px_65px_-28px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)]",
            "hover:border-indigo-300/30",
          )}
        >
          <div
            className={cn(
              "mb-3.5 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-indigo-200",
              "border border-indigo-400/25 bg-indigo-500/12",
            )}
          >
            <Sparkles
              size={13}
              aria-hidden="true"
              className="shrink-0 text-indigo-300"
            />
            <span>{lang === "de" ? "Über mich" : "About me"}</span>
          </div>

          <h2 className="mb-4 text-xl font-semibold tracking-[-0.02em] text-slate-50 sm:text-2xl">
            {(t.prof_pitch_title ?? "").replace("🌟 ", "")}
          </h2>

          <div className="max-w-[65ch] space-y-4 text-[15px] leading-[1.8] text-slate-300 sm:text-base">
            {paragraphs.map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <aside
          onMouseMove={(e) => handleDepthMove(e, 3)}
          onMouseLeave={handleDepthLeave}
          style={{
            transform:
              "perspective(1300px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          }}
          className={cn(
            "flex h-full min-w-0 flex-col justify-between space-y-6 rounded-3xl p-6 transition-[transform,border-color] duration-200 sm:p-7",
            "border border-white/[0.11] bg-gradient-to-b from-[#11192e]/95 via-[#0b1120]/95 to-[#070b14]/98",
            "shadow-[0_24px_65px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]",
            "hover:border-indigo-300/35",
          )}
        >
          {/* 1. Target Tech Stack Alignment */}
          <div>
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {(t.sidebar_stack_head ?? "").replaceAll("*", "")}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-medium text-indigo-200 tabular-nums",
                  "border border-indigo-400/25 bg-indigo-500/10",
                )}
              >
                {STACK_GROUPS.reduce((acc, g) => acc + g.items.length, 0)}
              </span>
            </div>

            <div className="space-y-3">
              {STACK_GROUPS.map((group, idx) => {
                const theme =
                  idx === 0
                    ? {
                        card: "border-indigo-400/20 bg-indigo-500/[0.05]",
                        dot: "bg-indigo-400",
                        label: "text-indigo-200",
                        chip: "border-indigo-300/15 bg-[#121c33]/90 text-slate-100 hover:border-indigo-300/45 hover:bg-indigo-500/20",
                      }
                    : idx === 1
                      ? {
                          card: "border-sky-400/20 bg-sky-500/[0.05]",
                          dot: "bg-sky-400",
                          label: "text-sky-200",
                          chip: "border-sky-300/15 bg-[#101d30]/90 text-slate-100 hover:border-sky-300/45 hover:bg-sky-500/20",
                        }
                      : {
                          card: "border-teal-400/20 bg-teal-500/[0.05]",
                          dot: "bg-teal-300",
                          label: "text-teal-200",
                          chip: "border-teal-300/15 bg-[#0f2129]/90 text-slate-100 hover:border-teal-300/45 hover:bg-teal-500/20",
                        };

                return (
                  <div
                    key={group.label}
                    className={cn(
                      "rounded-2xl border p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
                      theme.card,
                    )}
                  >
                    <div className="mb-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", theme.dot)}
                        />
                        <span
                          className={cn(
                            "text-[11px] font-semibold uppercase tracking-[0.12em]",
                            theme.label,
                          )}
                        >
                          {group.label}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 tabular-nums">
                        {group.items.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-xs font-medium transition-all duration-150 hover:-translate-y-0.5 hover:text-white",
                            "shadow-[0_2px_8px_-4px_rgba(0,0,0,0.75)]",
                            theme.chip,
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />

          {/* 2. Profile Fast Facts */}
          <div>
            <h2 className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <span>{(t.sidebar_head ?? "").replace("⚡ ", "")}</span>
            </h2>
            <div className="mb-2.5 text-sm font-semibold text-slate-100">
              {(t.sidebar_facts ?? "").replaceAll("*", "")}
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              {factItems.map((item, i) => (
                <li
                  key={i}
                  className={cn(
                    "flex items-start gap-2.5 rounded-xl px-3.5 py-2.5",
                    "border border-white/[0.07] bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
                  )}
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />

          {/* 3. Languages */}
          <div>
            <div className="mb-3 text-sm font-semibold text-slate-100">
              {(t.sidebar_lang_head ?? "").replaceAll("*", "")}
            </div>
            <div className="flex flex-wrap gap-2">
              {languageBadges.map(({ code, label }, i) => (
                <span
                  key={i}
                  className={cn(
                    "inline-flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-100",
                    "border border-white/[0.11] bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
                  )}
                >
                  <Languages
                    size={14}
                    aria-hidden="true"
                    className="shrink-0 text-indigo-300"
                  />
                  {code && (
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-indigo-200",
                        "bg-indigo-500/20 ring-1 ring-indigo-400/30",
                      )}
                    >
                      {code}
                    </span>
                  )}
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Full-Width, 1-Column Quick CV Overview */}
      <section
        className={cn(
          "relative z-10 w-full min-w-0 overflow-hidden rounded-3xl p-5 sm:p-8",
          "border border-white/[0.11] bg-gradient-to-b from-[#101729]/95 to-[#080d18]/98",
          "shadow-[0_28px_75px_-30px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.12)]",
        )}
      >
        <div className="mb-6 flex flex-col gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="min-w-0 text-xl font-semibold tracking-[-0.025em] text-slate-50 sm:text-2xl">
            {(t.section_cv_overview ?? "").replace("🎯 ", "")}
          </h2>

          <div
            role="tablist"
            aria-label="CV overview sections"
            onKeyDown={handleTabKeyDown}
            className={cn(
              "flex w-full gap-1 rounded-2xl p-1 sm:inline-flex sm:w-auto",
              "border border-white/[0.1] bg-[#060912] shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)]",
            )}
          >
            {profileTabs.map(({ label, icon: Icon }, i) => {
              const active = profileTab === i;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  key={i}
                  onClick={() => setProfileTab(i)}
                  className={cn(
                    "inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition-all duration-150 sm:flex-initial sm:text-sm",
                    active
                      ? "bg-gradient-to-b from-indigo-400/25 via-white/[0.13] to-white/[0.05] text-white ring-1 ring-indigo-300/45 shadow-[0_8px_20px_-8px_rgba(99,102,241,0.7),inset_0_1px_0_rgba(255,255,255,0.22)]"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100",
                  )}
                >
                  <Icon
                    size={15}
                    aria-hidden="true"
                    className={cn(
                      "shrink-0",
                      active ? "text-indigo-200" : "text-slate-500",
                    )}
                  />
                  <span className="whitespace-nowrap">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          className={cn(
            "min-w-0 overflow-hidden rounded-2xl p-4 sm:p-7",
            "border border-white/[0.07] bg-[#070b14]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
          )}
        >
          {profileTab === 0 ? (
            <ExperienceTimeline markdown={t.exp_content ?? ""} />
          ) : profileTab === 1 ? (
            <EducationTimeline markdown={t.edu_content ?? ""} />
          ) : (
            <div className="grid grid-cols-1 gap-5">
              <div
                onMouseMove={(e) => handleDepthMove(e, 2.5)}
                onMouseLeave={handleDepthLeave}
                style={{
                  transform:
                    "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                }}
                className={cn(
                  "min-w-0 overflow-hidden rounded-2xl p-5 transition-[transform,border-color] duration-200 sm:p-6",
                  "border border-indigo-400/25 bg-gradient-to-br from-indigo-500/[0.09] via-[#0c1324] to-[#080c17]",
                  "shadow-[0_16px_38px_-20px_rgba(79,70,229,0.32)] hover:border-indigo-300/45",
                )}
              >
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                  <span className="min-w-0 [overflow-wrap:anywhere] text-xs font-semibold uppercase tracking-[0.15em] text-indigo-200">
                    {techHeading}
                  </span>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.85)]" />
                </div>
                <MarkdownContent content={techBody} accent="indigo" />
              </div>

              <div
                onMouseMove={(e) => handleDepthMove(e, 2.5)}
                onMouseLeave={handleDepthLeave}
                style={{
                  transform:
                    "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                }}
                className={cn(
                  "min-w-0 overflow-hidden rounded-2xl p-5 transition-[transform,border-color] duration-200 sm:p-6",
                  "border border-teal-400/25 bg-gradient-to-br from-teal-500/[0.09] via-[#0b1622] to-[#080c17]",
                  "shadow-[0_16px_38px_-20px_rgba(20,184,166,0.28)] hover:border-teal-300/45",
                )}
              >
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                  <span className="min-w-0 [overflow-wrap:anywhere] text-xs font-semibold uppercase tracking-[0.15em] text-teal-200">
                    {softHeading}
                  </span>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(45,212,191,0.85)]" />
                </div>
                <MarkdownContent content={softBody} accent="teal" />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
