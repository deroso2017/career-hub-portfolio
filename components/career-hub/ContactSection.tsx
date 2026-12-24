"use client";

import { ArrowUpRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChannelItem, Lang } from "./types";
import type { SVGProps } from "react";

function GitHubIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.54 9.24 8.54 8.59S8 7.42 7.24 7.42C6.48 7.42 5.93 7.94 5.93 8.59C5.93 9.23 6.47 9.76 7.21 9.76H7.23ZM18.08 17.34V13.57C18.08 11.55 17 10.61 15.56 10.61C14.4 10.61 13.88 11.25 13.59 11.7V10.67H11.38C11.41 11.15 11.38 17.34 11.38 17.34H13.59V13.62C13.59 13.42 13.61 13.22 13.67 13.08C13.83 12.68 14.19 12.27 14.8 12.27C15.6 12.27 15.9 12.88 15.9 13.77V17.34H18.08Z" />
    </svg>
  );
}

interface ContactSectionProps {
  lang: Lang;
  title: string;
  subtitle: string;
  detailsHeading: string;
}

const SHARED_CHANNEL_ACCENT: ChannelItem["accent"] = {
  glow: "bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.16),transparent_72%)]",
  border: "hover:border-indigo-400/45",
  iconBox: cn(
    "border-indigo-300/30 bg-indigo-500/15 text-indigo-200",
    "shadow-[0_0_24px_-6px_rgba(99,102,241,0.65)]",
  ),
  pill: "border-indigo-300/20 bg-indigo-500/10 text-indigo-200",
  cta: "hover:border-indigo-300/40 hover:bg-indigo-500/20 hover:text-indigo-100",
};

export default function ContactSection({
  lang,
  title,
  subtitle,
  detailsHeading,
}: ContactSectionProps) {
  const channels: ChannelItem[] = [
    {
      id: "cal",
      icon: Calendar,
      label: "Cal.com",
      value: lang === "de" ? "Termin buchen" : "Book a call",
      description:
        lang === "de"
          ? "Direkt einen passenden Termin für ein Gespräch vereinbaren"
          : "Pick a time directly for a quick intro or project call",
      cta: lang === "de" ? "Termin wählen" : "Schedule call",
      href: "https://cal.com/behdad-tabrizi",
      accent: SHARED_CHANNEL_ACCENT,
    },
    {
      id: "linkedin",
      icon: LinkedInIcon,
      label: "LinkedIn",
      value: "Behdad Tabrizi",
      description:
        lang === "de"
          ? "Berufliches Profil, Werdegang & Vernetzung"
          : "Career background, experience & networking",
      cta: lang === "de" ? "Profil öffnen" : "Open profile",
      href: "https://www.linkedin.com/in/behdad-tabrizi-8914b627a/",
      accent: SHARED_CHANNEL_ACCENT,
    },
    {
      id: "github",
      icon: GitHubIcon,
      label: "GitHub",
      value: "Ronitech",
      description:
        lang === "de"
          ? "Repositories, Architektur & Code-Beispiele"
          : "Repositories, architecture & code samples",
      cta: lang === "de" ? "Repos ansehen" : "View repos",
      href: "https://github.com/deroso2017",
      accent: SHARED_CHANNEL_ACCENT,
    },
  ];

  return (
    <section className="space-y-6 text-slate-100">
      {/* Editorial Header */}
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
            <span>{lang === "de" ? "Kontakt aufnehmen" : "Get in touch"}</span>
          </p>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium text-slate-300",
              "border border-white/10 bg-white/[0.04]",
            )}
          >
            {lang === "de" ? "Köln · DE" : "Cologne · DE"}
          </span>
        </div>

        <div className="relative my-4 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />

        <h1 className="relative text-3xl font-semibold tracking-tight text-[#f4f7fb] sm:text-4xl">
          {title}
        </h1>
        <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-[#b2bdd0] sm:text-base">
          {subtitle}
        </p>
      </header>

      {/* Channel Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            {detailsHeading}
          </h2>
          <span className="text-xs text-slate-500">
            {lang === "de" ? "3 Kanäle" : "3 channels"}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className={cn(
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition duration-200 hover:-translate-y-0.5",
                  "border border-white/[0.1] bg-gradient-to-b from-[#121b30]/95 via-[#0c1221]/95 to-[#080c16]/98",
                  "shadow-[0_20px_50px_-28px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.09)]",
                  item.accent.border,
                )}
              >
                {/* Full-size ambient radial wash */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-200 group-hover:opacity-100",
                    item.accent.glow,
                  )}
                />

                {/* Subtle watermark icon */}
                <Icon
                  aria-hidden="true"
                  size={96}
                  strokeWidth={1.2}
                  className={cn(
                    "pointer-events-none absolute -bottom-5 -right-4 text-white/[0.035] transition duration-300 w-full h-full",
                    "group-hover:scale-105 group-hover:text-white/[0.06]",
                  )}
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl border transition duration-200 group-hover:scale-[1.04]",
                        item.accent.iconBox,
                      )}
                    >
                      <Icon size={22} strokeWidth={1.9} />
                    </div>

                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]",
                        item.accent.pill,
                      )}
                    >
                      {item.label}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="truncate text-lg font-semibold tracking-tight text-[#f4f7fb]">
                      {item.value}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "inline-flex flex-1 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-100 transition",
                      "border border-white/[0.1] bg-white/[0.04]",
                      item.accent.cta,
                    )}
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
