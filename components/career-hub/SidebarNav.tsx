"use client";

import Image from "next/image";
import {
  ChevronRight,
  Code2,
  FileText,
  FolderKanban,
  GraduationCap,
  Mail,
  UserRound,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_IDS, type Lang, type NavId } from "./types";

const ICON_MAP: Record<NavId, typeof UserRound> = {
  profile: UserRound,
  skills: Code2,
  cv: FileText,
  certifications: GraduationCap,
  projects: FolderKanban,
  contact: Mail,
};

interface SidebarNavProps {
  lang: Lang;
  section: NavId;
  navLabels: Record<NavId, string>;
  mobileOpen: boolean;
  onSelectSection: (id: NavId) => void;
  onCloseMobile: () => void;
}

function Avatar3D({ lang }: { lang: Lang }) {
  return (
    <div className="relative mb-4 flex items-center justify-center">
      {/* Static ambient 3D halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full bg-gradient-to-tr from-indigo-500/35 via-sky-400/25 to-emerald-400/20 blur-2xl"
      />

      {/* Static 3D medallion */}
      <div
        className={cn(
          "relative h-[168px] w-[168px] rounded-[38px] p-[3px]",
          "bg-gradient-to-br from-indigo-300/80 via-sky-400/45 to-emerald-300/40",
          "shadow-[0_26px_55px_-16px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)]",
        )}
      >
        {/* Recessed 3D rim layer */}
        <div
          className={cn(
            "relative h-full w-full overflow-hidden rounded-[35px] bg-[#090e18]",
            "border border-white/15 shadow-[inset_0_2px_12px_rgba(0,0,0,0.85)]",
          )}
        >
          <Image
            src="/images/profile-img.png"
            alt="Behdad Tabrizi"
            width={168}
            height={168}
            priority
            className="h-full w-full object-cover object-top"
          />

          {/* Bottom depth vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050811]/85 to-transparent"
          />
        </div>

        {/* Status pill */}
        <span
          title={lang === "de" ? "Verfügbar" : "Available"}
          className={cn(
            "absolute -bottom-2.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-200 backdrop-blur-md",
            "border border-emerald-300/35 bg-[#0b1322]/95 shadow-[0_10px_22px_-6px_rgba(16,185,129,0.55)]",
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          <span>{lang === "de" ? "Live" : "Online"}</span>
        </span>
      </div>
    </div>
  );
}

export default function SidebarNav({
  lang,
  section,
  navLabels,
  mobileOpen,
  onSelectSection,
  onCloseMobile,
}: SidebarNavProps) {
  const renderContent = (isMobile: boolean) => (
    <div className="flex h-full flex-col">
      {/* Brand Header with Oversized 3D Avatar */}
      <div
        className={cn(
          "relative mb-6 rounded-3xl p-4",
          "border border-white/[0.1] bg-gradient-to-b from-[#131d33]/90 via-[#0c1220]/95 to-[#080c16]/98",
          "shadow-[0_20px_45px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.12)]",
        )}
      >
        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={
              lang === "de" ? "Navigation schließen" : "Close navigation"
            }
            className={cn(
              "absolute right-3 top-3 z-10 rounded-xl p-1.5 text-slate-400 transition",
              "border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:text-white",
            )}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}

        <div className="flex flex-col items-center text-center">
          <Avatar3D lang={lang} />

          <div className="mt-1 truncate text-sm font-black tracking-[0.18em] text-slate-50">
            CAREER<span className="text-indigo-400">HUB</span>
          </div>
          <div className="mt-0.5 truncate text-xs font-medium text-slate-400">
            Behdad Tabrizi
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        {lang === "de" ? "Navigation" : "Explore"}
      </div>

      <nav className="space-y-1" aria-label="Primary">
        {NAV_IDS.map((id) => {
          const Icon = ICON_MAP[id];
          const active = section === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onSelectSection(id);
                if (isMobile) onCloseMobile();
              }}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition-all duration-200",
                active
                  ? "border border-indigo-400/35 bg-gradient-to-r from-indigo-500/20 via-indigo-500/10 to-transparent text-indigo-100 shadow-[0_10px_28px_-14px_rgba(99,102,241,0.8)]"
                  : "border border-transparent text-slate-400 hover:border-white/[0.07] hover:bg-white/[0.04] hover:text-slate-100",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors",
                  active
                    ? "border-indigo-300/30 bg-indigo-500/20 text-indigo-300"
                    : "border-white/[0.06] bg-white/[0.02] text-slate-400 group-hover:border-white/15 group-hover:text-slate-200",
                )}
              >
                <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
              </span>

              <span className="truncate">{navLabels[id]}</span>

              <ChevronRight
                size={15}
                aria-hidden="true"
                className={cn(
                  "ml-auto shrink-0 transition-all duration-200",
                  active
                    ? "translate-x-0 text-indigo-300 opacity-100"
                    : "-translate-x-1 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Public Profile Footer */}
      <div className="mt-auto pt-4">
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl p-3.5",
            "border border-white/[0.09] bg-gradient-to-b from-white/[0.05] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-500/15 blur-2xl"
          />
          <div className="relative text-sm font-semibold text-slate-100">
            Behdad Tabrizi
          </div>
          <div className="relative mt-0.5 text-xs text-slate-400">
            Full Stack Engineer
          </div>
          <div className="relative mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
            <span>
              {lang === "de" ? "Öffentliches Portfolio" : "Public portfolio"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-[288px] shrink-0 border-r border-white/[0.09] bg-[#0a0f1a]/92 p-5 backdrop-blur-xl lg:block">
        {renderContent(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="relative z-10 h-full w-[300px] max-w-[85vw] border-r border-white/[0.1] bg-[#0a0f1a] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
            {renderContent(true)}
          </div>
          <button
            type="button"
            aria-label={lang === "de" ? "Menü schließen" : "Close menu"}
            onClick={onCloseMobile}
            className="flex-1 bg-[#03060c]/70 backdrop-blur-xs"
          />
        </div>
      )}
    </>
  );
}
