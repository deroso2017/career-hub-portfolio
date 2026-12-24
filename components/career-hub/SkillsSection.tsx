"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import ReactMarkdown from "react-markdown";
import type { Lang, SkillsTranslations } from "./types";

type SkillTheme = {
  tabActive: string;
  card: string;
  dot: string;
  bar: string;
  accentText: string;
  accentBorder: string;
  chip: string;
  callout: string;
};

const SKILL_GROUPS: {
  id: string;
  items: [string, number][];
  theme: SkillTheme;
}[] = [
  {
    id: "fe",
    items: [
      ["Next.js / React", 95],
      ["TypeScript / JavaScript", 90],
      ["Angular", 80],
      ["HTML5 / CSS3 / Tailwind", 95],
    ],
    theme: {
      tabActive: "border-[#8fa3c8]/45 bg-[#263248] text-[#eef2f7] shadow-sm",
      card: "border-[#8fa3c8]/15 bg-[#1b2230]/80",
      dot: "bg-[#9cb0d4]",
      bar: "from-[#6b7fa3] to-[#9cb0d4]",
      accentText: "text-[#c3d0e6]",
      accentBorder: "border-[#8fa3c8]/30",
      chip: "border-[#8fa3c8]/20 bg-[#1c2331] text-[#dce3ee] hover:border-[#9cb0d4]/45 hover:bg-[#252e40]",
      callout: "border-[#8fa3c8]/70 bg-[#1e2636]/85",
    },
  },
  {
    id: "be",
    items: [
      ["Node.js / Express / NestJS", 85],
      ["Python (FastAPI / Streamlit / Flask)", 75],
      ["Java (Spring Boot)", 75],
      ["SQL / PostgreSQL / MySQL / MongoDB", 85],
      ["REST / GraphQL / tRPC APIs", 90],
    ],
    theme: {
      tabActive: "border-[#7fa8b8]/45 bg-[#20353f] text-[#edf4f7] shadow-sm",
      card: "border-[#7fa8b8]/15 bg-[#19252b]/80",
      dot: "bg-[#8ab4c4]",
      bar: "from-[#5c8696] to-[#8ab4c4]",
      accentText: "text-[#bed7e0]",
      accentBorder: "border-[#7fa8b8]/30",
      chip: "border-[#7fa8b8]/20 bg-[#1a262c] text-[#d9e5ea] hover:border-[#8ab4c4]/45 hover:bg-[#22323a]",
      callout: "border-[#7fa8b8]/70 bg-[#1c2a31]/85",
    },
  },
  {
    id: "cloud",
    items: [
      ["AWS Services (EC2, S3, IAM, Lambda)", 85],
      ["Docker Containerization", 80],
      ["CI/CD Automation (GitHub Actions)", 75],
      ["Linux / Bash Scripting", 80],
    ],
    theme: {
      tabActive: "border-[#85ad9c]/45 bg-[#21362e] text-[#edf5f1] shadow-sm",
      card: "border-[#85ad9c]/15 bg-[#192621]/80",
      dot: "bg-[#91b8a8]",
      bar: "from-[#5f8a79] to-[#91b8a8]",
      accentText: "text-[#c1dbd0]",
      accentBorder: "border-[#85ad9c]/30",
      chip: "border-[#85ad9c]/20 bg-[#1a2722] text-[#dae7e1] hover:border-[#91b8a8]/45 hover:bg-[#22342d]",
      callout: "border-[#85ad9c]/70 bg-[#1c2b25]/85",
    },
  },
  {
    id: "other",
    items: [
      ["Mathematics & analytical thinking", 90],
      ["Git / Version Control", 95],
      ["WordPress / Webflow Ecosystems", 90],
      ["System quality & diagnostics", 85],
    ],
    theme: {
      tabActive: "border-[#c4a982]/45 bg-[#382f23] text-[#f5f0e8] shadow-sm",
      card: "border-[#c4a982]/15 bg-[#27221b]/80",
      dot: "bg-[#cfb58e]",
      bar: "from-[#9c825d] to-[#cfb58e]",
      accentText: "text-[#e3d2b6]",
      accentBorder: "border-[#c4a982]/30",
      chip: "border-[#c4a982]/20 bg-[#27221c] text-[#eae2d6] hover:border-[#cfb58e]/45 hover:bg-[#332c23]",
      callout: "border-[#c4a982]/70 bg-[#2c261f]/85",
    },
  },
];

interface SkillsSectionProps {
  lang: Lang;
  t: SkillsTranslations;
}

export default function SkillsSection({ lang, t }: SkillsSectionProps) {
  const [skillTab, setSkillTab] = useState(0);
  const [bgOffset, setBgOffset] = useState({ x: 0, y: 0 });

  const tabLabels = [
    t.skills_tab_fe ?? "",
    t.skills_tab_be ?? "",
    t.skills_tab_cloud ?? "",
    t.skills_tab_other ?? "",
  ];

  const skillCopy = [
    {
      title: t.skills_fe_card_title ?? "",
      desc: t.skills_fe_card_desc ?? "",
    },
    {
      title: t.skills_be_card_title ?? "",
      desc: t.skills_be_card_desc ?? "",
    },
    {
      title: t.skills_cloud_card_title ?? "",
      desc: t.skills_cloud_card_desc ?? "",
    },
    {
      title: t.skills_other_card_title ?? "",
      desc: t.skills_other_card_desc ?? "",
    },
  ];

  const activeGroup = SKILL_GROUPS[skillTab];
  const avgScore = Math.round(
    activeGroup.items.reduce((sum, [, score]) => sum + score, 0) /
      activeGroup.items.length,
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setBgOffset({ x: nx * 18, y: ny * 12 });
  };

  const handleMouseLeave = () => {
    setBgOffset({ x: 0, y: 0 });
  };

  const gridStyle: CSSProperties = {
    backgroundImage:
      "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
    backgroundSize: "44px 44px",
    transform: `perspective(900px) rotateX(58deg) translate3d(${bgOffset.x}px, ${bgOffset.y}px, -110px) scale(1.65)`,
    transformOrigin: "50% 25%",
    maskImage:
      "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(0,0,0,0.85), transparent 95%)",
    WebkitMaskImage:
      "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(0,0,0,0.85), transparent 95%)",
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0a0f1a] p-4 text-[#dde2ea] sm:p-6"
    >
      {/* 3D Perspective Grid & Soft Depth Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          style={gridStyle}
          className="absolute inset-x-[-20%] top-[12%] h-[115%] transition-transform duration-300 ease-out motion-reduce:transform-none"
        />
        <div
          style={{
            transform: `translate3d(${bgOffset.x * -0.7}px, ${bgOffset.y * -0.7}px, 0)`,
          }}
          className="absolute -top-28 -left-20 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl transition-transform duration-300 ease-out motion-reduce:transform-none"
        />
        <div
          style={{
            transform: `translate3d(${bgOffset.x * 0.9}px, ${bgOffset.y * 0.6}px, 0)`,
          }}
          className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl transition-transform duration-300 ease-out motion-reduce:transform-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a]/40 via-transparent to-[#070b14]/80" />
      </div>

      <div className="space-y-6">
        <header className="min-w-0 rounded-3xl border border-white/[0.11] bg-gradient-to-b from-[#11192e]/95 via-[#0b1120]/95 to-[#070b14]/98 p-6 shadow-[0_24px_65px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] transition-[border-color] duration-200 hover:border-indigo-300/35 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              <span>{lang === "de" ? "Kompetenzen" : "Expertise"}</span>
            </h2>

            <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
              <span className="rounded-lg border border-white/[0.11] bg-white/[0.04] px-3 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                {activeGroup.items.length} {lang === "de" ? "Skills" : "skills"}
              </span>
              <span className="rounded-lg border border-white/[0.11] bg-white/[0.04] px-3 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                {lang === "de" ? "Ø" : "Avg"} {avgScore}%
              </span>
            </div>
          </div>

          <div className="my-4 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />

          <h1 className="text-3xl font-semibold tracking-tight text-[#eef2f7] sm:text-4xl">
            {(t.skills_title ?? "").replace("🛠️ ", "")}
          </h1>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#b2bdd0]">
            {t.skills_subtitle ?? ""}
          </p>
        </header>

        <div
          role="tablist"
          aria-label={lang === "de" ? "Kompetenzbereiche" : "Skill categories"}
          className="flex flex-wrap gap-2 rounded-2xl border border-stone-300/10 bg-[#121720]/90 p-2 backdrop-blur-sm"
        >
          {tabLabels.map((label, i) => {
            const isActive = skillTab === i;
            const group = SKILL_GROUPS[i];
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSkillTab(i)}
                className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? group.theme.tabActive
                    : "border-transparent bg-[#181e29] text-[#b4bfd0] hover:border-stone-300/15 hover:bg-[#202736] hover:text-[#e6ecf4]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? "bg-[#eef2f7]" : group.theme.dot
                  }`}
                />
                <span>{label}</span>
                <span className="rounded-md bg-[#11161f] px-2 py-0.5 text-xs text-[#a8b3c4] tabular-nums">
                  {group.items.length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-3xl border border-stone-300/12 bg-[#141923]/92 p-6 backdrop-blur-sm sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#b8c3d4] uppercase">
                <span
                  className={`h-2 w-2 rounded-full ${activeGroup.theme.dot}`}
                />
                {t.skills_prog_title ?? ""}
              </h2>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium tabular-nums ${activeGroup.theme.accentBorder} ${activeGroup.theme.accentText} bg-[#1a202c]`}
              >
                {tabLabels[skillTab]}
              </span>
            </div>

            <div className="space-y-3.5">
              {activeGroup.items.map(([name, value]) => (
                <div
                  key={name}
                  className={`rounded-2xl border p-4 transition-colors ${activeGroup.theme.card}`}
                >
                  <div className="mb-2.5 flex items-center justify-between gap-3 text-[15px]">
                    <span className="font-medium text-[#e6ecf4]">{name}</span>
                    <span
                      className={`shrink-0 font-semibold tabular-nums ${activeGroup.theme.accentText}`}
                    >
                      {value}%
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#0f131b]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${activeGroup.theme.bar} transition-all duration-500`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col justify-between rounded-3xl border border-stone-300/12 bg-[#141923]/92 p-6 backdrop-blur-sm sm:p-7">
            <div>
              <div className="mb-5 flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#b8c3d4] uppercase">
                  <span
                    className={`h-2 w-2 rounded-full ${activeGroup.theme.dot}`}
                  />
                  {t.skills_focus_title ?? ""}
                </h2>
                <span className="text-xs text-[#9aa6b8] tabular-nums">
                  {activeGroup.items.length}{" "}
                  {lang === "de" ? "Schwerpunkte" : "areas"}
                </span>
              </div>

              <div
                className={`rounded-2xl border-l-[3px] p-5 ${activeGroup.theme.callout}`}
              >
                <h3 className="mb-2.5 text-lg font-semibold text-[#eef2f7]">
                  {skillCopy[skillTab]?.title ?? ""}
                </h3>
                <div className="prose prose-invert max-w-none text-[15px] leading-7 text-[#c8d1de] prose-p:my-2.5 prose-li:my-1">
                  <ReactMarkdown>
                    {skillCopy[skillTab]?.desc ?? ""}
                  </ReactMarkdown>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-stone-300/10 pt-5">
              <div className="mb-3 text-xs font-medium tracking-[0.1em] text-[#9aa6b8] uppercase">
                {lang === "de"
                  ? "Enthaltene Bausteine"
                  : "Included in this track"}
              </div>
              <div className="flex flex-wrap gap-2">
                {activeGroup.items.map(([name]) => (
                  <span
                    key={name}
                    className={`rounded-xl border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${activeGroup.theme.chip}`}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
