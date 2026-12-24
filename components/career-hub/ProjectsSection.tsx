"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Braces,
  Calendar,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Search,
  Server,
  Sparkles,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";
import type { Lang, ProjectItem } from "./types";

interface ProjectsSectionProps {
  lang: Lang;
  heading: string;
  projects: ProjectItem[];
}

interface SkillFilterDef {
  id: string;
  label: string;
  domain: "all" | "frontend" | "backend";
  aliases: string[];
}

const CORE_SKILL_FILTERS: SkillFilterDef[] = [
  {
    id: "react",
    label: "React",
    domain: "frontend",
    aliases: ["react", "reactjs", "react.js", "next.js", "nextjs"],
  },
  {
    id: "angular",
    label: "Angular",
    domain: "frontend",
    aliases: ["angular", "angularjs", "rxjs", "ngrx"],
  },
  {
    id: "typescript",
    label: "TypeScript",
    domain: "frontend",
    aliases: ["typescript", "ts"],
  },
  {
    id: "java",
    label: "Java",
    domain: "backend",
    aliases: ["java", "spring", "spring boot", "springboot", "maven", "gradle"],
  },
  {
    id: "python",
    label: "Python",
    domain: "backend",
    aliases: ["python", "fastapi", "django", "flask"],
  },
  {
    id: "node",
    label: "Node.js",
    domain: "backend",
    aliases: ["node", "nodejs", "node.js", "express", "nestjs"],
  },
  {
    id: "sql",
    label: "SQL / DB",
    domain: "backend",
    aliases: [
      "sql",
      "postgresql",
      "postgres",
      "mysql",
      "mongodb",
      "redis",
      "prisma",
    ],
  },
  {
    id: "docker",
    label: "Docker / Cloud",
    domain: "backend",
    aliases: ["docker", "kubernetes", "k8s", "aws", "azure", "gcp", "ci/cd"],
  },
];

function splitTechStack(stack: string): string[] {
  return stack
    .split(/[,·|•/]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseTitle(rawTitle: string): { title: string } {
  const cleaned = rawTitle
    .replace(/^(\p{Extended_Pictographic}|\S+)\s+/u, "")
    .trim();
  return { title: cleaned || rawTitle };
}

function resolveProjectBadge(project: ProjectItem): {
  Icon: LucideIcon;
  tone: string;
  tag: string;
} {
  const hay = `${project.tech_stack} ${project.title}`.toLowerCase();

  if (/\b(react|next\.?js|angular|vue|tailwind|css|ui|frontend)\b/.test(hay)) {
    return {
      Icon: Layers,
      tone: "border-sky-400/25 bg-sky-500/12 text-sky-300",
      tag: "FE",
    };
  }
  if (/\b(java|spring|kotlin|c#|dotnet|\.net)\b/.test(hay)) {
    return {
      Icon: Server,
      tone: "border-amber-400/25 bg-amber-500/12 text-amber-300",
      tag: "JVM",
    };
  }
  if (/\b(python|fastapi|django|flask|ml|ai|llm)\b/.test(hay)) {
    return {
      Icon: Cpu,
      tone: "border-emerald-400/25 bg-emerald-500/12 text-emerald-300",
      tag: "PY",
    };
  }
  if (/\b(sql|postgres|mysql|mongo|redis|prisma|database|db)\b/.test(hay)) {
    return {
      Icon: Database,
      tone: "border-cyan-400/25 bg-cyan-500/12 text-cyan-300",
      tag: "DB",
    };
  }
  if (/\b(docker|kubernetes|k8s|aws|azure|gcp|devops|ci\/cd)\b/.test(hay)) {
    return {
      Icon: Terminal,
      tone: "border-violet-400/25 bg-violet-500/12 text-violet-300",
      tag: "OPS",
    };
  }
  if (/\b(node|express|nestjs|api|graphql|rest)\b/.test(hay)) {
    return {
      Icon: Braces,
      tone: "border-indigo-400/25 bg-indigo-500/12 text-indigo-300",
      tag: "API",
    };
  }
  if (/\b(web|http|pwa)\b/.test(hay)) {
    return {
      Icon: Globe,
      tone: "border-indigo-400/25 bg-indigo-500/12 text-indigo-300",
      tag: "WEB",
    };
  }
  return {
    Icon: Code2,
    tone: "border-indigo-400/25 bg-indigo-500/12 text-indigo-300",
    tag: "APP",
  };
}

function toExcerpt(markdown: string, maxLength = 145): string {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~-]/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trimEnd()}…`;
}

function matchesSkillFilter(
  project: ProjectItem,
  filter: SkillFilterDef,
): boolean {
  const haystack =
    `${project.tech_stack} ${project.title} ${project.desc}`.toLowerCase();
  return filter.aliases.some((alias) => {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(^|[^a-z0-9+#.])${escaped}([^a-z0-9+#.]|$)`, "i");
    return regex.test(haystack);
  });
}

function CardBottomRight3DBg({ tag }: { tag: string }) {
  const seed = tag.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const tiltX = 56 + (seed % 8);
  const tiltY = -22 - (seed % 10);

  const codeGlyph =
    tag === "FE"
      ? "</>"
      : tag === "JVM"
        ? "{ }"
        : tag === "PY"
          ? "fn()"
          : tag === "DB"
            ? "SQL"
            : tag === "OPS"
              ? "$ _"
              : tag === "API"
                ? "::"
                : "</>";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 select-none overflow-hidden opacity-75 transition-all duration-300",
        "group-hover:scale-105 group-hover:opacity-100",
      )}
      style={{ perspective: "620px" }}
    >
      <div className="absolute inset-4 rounded-full bg-indigo-500/20 blur-2xl transition-colors duration-300 group-hover:bg-sky-400/25" />

      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) rotateZ(${tiltY}deg)`,
        }}
      >
        <div
          className="absolute inset-3 rounded-2xl border border-indigo-300/15 bg-gradient-to-br from-indigo-500/[0.08] via-sky-500/[0.04] to-transparent"
          style={{
            transform: "translateZ(0px)",
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div
          className={cn(
            "absolute bottom-7 right-7 flex h-20 w-20 items-center justify-center rounded-xl backdrop-blur-[1px] transition-transform duration-300",
            "border border-sky-300/25 bg-gradient-to-tr from-indigo-500/20 via-sky-400/15 to-white/10",
            "shadow-[0_12px_28px_rgba(15,23,42,0.65)] group-hover:translate-z-6",
          )}
          style={{ transform: "translateZ(18px)" }}
        >
          <span className="font-mono text-xs font-semibold tracking-wider text-sky-200/80">
            {codeGlyph}
          </span>
        </div>

        <div
          className="absolute bottom-11 right-11 h-11 w-11 rounded-lg border border-indigo-200/35 bg-gradient-to-br from-white/20 via-indigo-300/15 to-transparent"
          style={{ transform: "translateZ(34px)" }}
        />
      </div>
    </div>
  );
}

export default function ProjectsSection({
  lang,
  heading,
  projects,
}: ProjectsSectionProps) {
  const [query, setQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<
    "all" | "frontend" | "backend"
  >("all");
  const [selectedSkillId, setSelectedSkillId] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const copy = {
    eyebrow: lang === "de" ? "Ausgewählte Arbeiten" : "Selected Work",
    subtitle:
      lang === "de"
        ? "Ausgewählte Projekte, Architektur-Entscheidungen und technische Umsetzung."
        : "Selected builds, architecture notes, and hands-on engineering work.",
    searchPlaceholder:
      lang === "de"
        ? "Projekte, Frameworks oder Tools durchsuchen…"
        : "Search projects, frameworks, or tools…",
    allSkills: lang === "de" ? "Alle Skills" : "All skills",
    details: lang === "de" ? "Details öffnen" : "View details",
    overview: lang === "de" ? "Projektübersicht" : "Project overview",
    stackLabel: lang === "de" ? "Tech-Stack" : "Tech stack",
    visit: lang === "de" ? "Projekt öffnen" : "Visit project",
    close: lang === "de" ? "Schließen" : "Close",
    escHint: lang === "de" ? "ESC zum Schließen" : "Press ESC to close",
    emptyTitle: lang === "de" ? "Keine Treffer" : "No matching projects",
    emptyHint:
      lang === "de"
        ? "Suchbegriff oder Skill-Filter zurücksetzen, um alle Projekte zu sehen."
        : "Reset your search or skill filter to view all projects.",
    reset: lang === "de" ? "Filter zurücksetzen" : "Reset filters",
  };

  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  const visibleSkillFilters = useMemo(() => {
    const byDomain =
      domainFilter === "all"
        ? CORE_SKILL_FILTERS
        : CORE_SKILL_FILTERS.filter((item) => item.domain === domainFilter);

    return byDomain.map((skill) => ({
      ...skill,
      count: projects.filter((p) => matchesSkillFilter(p, skill)).length,
    }));
  }, [domainFilter, projects]);

  const activeSkillFilter = useMemo(
    () =>
      CORE_SKILL_FILTERS.find((item) => item.id === selectedSkillId) ?? null,
    [selectedSkillId],
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects.filter((project) => {
      if (
        activeSkillFilter &&
        !matchesSkillFilter(project, activeSkillFilter)
      ) {
        return false;
      }

      if (domainFilter !== "all" && !activeSkillFilter) {
        const domainSkills = CORE_SKILL_FILTERS.filter(
          (item) => item.domain === domainFilter,
        );
        if (!domainSkills.some((item) => matchesSkillFilter(project, item))) {
          return false;
        }
      }

      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tech_stack.toLowerCase().includes(q) ||
        project.desc.toLowerCase().includes(q) ||
        project.date.toLowerCase().includes(q)
      );
    });
  }, [projects, query, domainFilter, activeSkillFilter]);

  const activeParsed = activeProject ? parseTitle(activeProject.title) : null;
  const activeBadge = activeProject ? resolveProjectBadge(activeProject) : null;
  const activeTechs = activeProject
    ? splitTechStack(activeProject.tech_stack)
    : [];

  const filterChipClass = (active: boolean) =>
    cn(
      "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition",
      active
        ? "bg-indigo-500/25 text-indigo-100 ring-1 ring-indigo-400/50"
        : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200",
    );

  return (
    <section className="space-y-6 text-slate-100">
      {/* Editorial Header */}
      <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b101b] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/90">
              {copy.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {heading}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300 tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {filteredProjects.length} / {projects.length}
          </div>
        </div>
      </header>

      {/* Search & Core Skill Filter Bar */}
      <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0e1422]/90 p-3.5 backdrop-blur-md sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">{copy.searchPlaceholder}</span>
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className={cn(
                "w-full rounded-xl py-2.5 pl-10 pr-9 text-sm text-slate-100 transition placeholder:text-slate-500",
                "border border-white/10 bg-[#090d16]",
                "focus:border-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
              )}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </label>
        </div>

        {/* Core Frontend & Backend Skills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedSkillId("all")}
            className={filterChipClass(selectedSkillId === "all")}
          >
            {copy.allSkills}
          </button>

          {visibleSkillFilters.map((skill) => {
            const active = selectedSkillId === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() =>
                  setSelectedSkillId((prev) =>
                    prev === skill.id ? "all" : skill.id,
                  )
                }
                className={filterChipClass(active)}
              >
                <span>{skill.label}</span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[10px] font-medium leading-none tabular-nums",
                    active
                      ? "bg-indigo-400/20 text-indigo-100"
                      : "bg-white/[0.05] text-slate-500",
                  )}
                >
                  {skill.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#0c121e]/70 px-6 py-12 text-center">
          <Sparkles
            className="mx-auto mb-3 text-slate-500"
            size={22}
            aria-hidden="true"
          />
          <p className="text-base font-medium text-slate-200">
            {copy.emptyTitle}
          </p>
          <p className="mt-1 text-sm text-slate-400">{copy.emptyHint}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDomainFilter("all");
              setSelectedSkillId("all");
            }}
            className="mt-4 inline-flex items-center rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white transition hover:bg-white/[0.12]"
          >
            {copy.reset}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const { title } = parseTitle(project.title);
            const { Icon, tone, tag } = resolveProjectBadge(project);
            const techs = splitTechStack(project.tech_stack);

            return (
              <button
                key={project.title}
                type="button"
                onClick={() => setActiveProject(project)}
                className={cn(
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 text-left transition duration-200",
                  "border border-white/10 bg-gradient-to-b from-[#11192d]/95 to-[#0b101b]/95",
                  "hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_22px_50px_-24px_rgba(79,70,229,0.35)]",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70",
                )}
              >
                <CardBottomRight3DBg tag={tag} />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border transition group-hover:scale-[1.03]",
                          tone,
                        )}
                      >
                        <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-400">
                        {tag}
                      </span>
                    </div>

                    {project.date && (
                      <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300 tabular-nums">
                        {project.date}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-lg font-semibold tracking-tight text-white transition group-hover:text-indigo-200">
                    {title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {toExcerpt(project.desc)}
                  </p>
                </div>

                <div className="relative z-10 mt-5 space-y-4">
                  {techs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {techs.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#162036] px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {techs.length > 4 && (
                        <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-400 tabular-nums">
                          +{techs.length - 4}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-xs font-medium text-indigo-300">
                    <span>{copy.details}</span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modern Editorial Project Detail Modal */}
      {activeProject && activeParsed && activeBadge && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03060c]/80 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-[#0b101b]",
              "border border-white/[0.12] shadow-[0_36px_110px_-18px_rgba(0,0,0,0.98),inset_0_1px_0_rgba(255,255,255,0.1)]",
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 h-60 w-60 rounded-full bg-indigo-500/15 blur-3xl"
            />

            {/* Header */}
            <div className="relative flex items-start justify-between gap-4 border-b border-white/[0.08] bg-gradient-to-b from-[#131c31] to-[#0d1424] px-6 py-6 sm:px-7">
              <div className="flex min-w-0 items-start gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
                    activeBadge.tone,
                  )}
                >
                  <activeBadge.Icon
                    size={21}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-300/95">
                      {copy.overview}
                    </span>
                    <span className="rounded-md border border-indigo-300/20 bg-indigo-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-indigo-200">
                      {activeBadge.tag}
                    </span>
                    {activeProject.date && (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-slate-300 tabular-nums">
                        <Calendar
                          size={12}
                          aria-hidden="true"
                          className="text-slate-400"
                        />
                        {activeProject.date}
                      </span>
                    )}
                  </div>

                  <h2
                    id="project-modal-title"
                    className="mt-2 text-2xl font-semibold tracking-tight text-[#f4f7fb] sm:text-[1.65rem] sm:leading-[1.2]"
                  >
                    {activeParsed.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={copy.close}
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-300 transition",
                  "border border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.1] hover:text-white",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70",
                )}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="relative space-y-6 overflow-y-auto px-6 py-6 sm:px-7">
              {activeTechs.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {copy.stackLabel}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeTechs.map((tech) => (
                      <span
                        key={tech}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium text-sky-100/95",
                          "border border-sky-300/20 bg-[#121c30] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
                        )}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-white/[0.07] bg-[#0e1526]/80 p-5 sm:p-6">
                <div
                  className={cn(
                    "prose prose-invert max-w-none text-[15px] leading-[1.78] text-[#cbd5e6]",
                    "prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[#f1f5fb]",
                    "prose-h2:mt-6 prose-h2:mb-2.5 prose-h2:text-lg prose-h3:mt-5 prose-h3:mb-2 prose-h3:text-base",
                    "prose-p:my-3 prose-p:text-[#cbd5e6] prose-strong:font-semibold prose-strong:text-white",
                    "prose-a:font-medium prose-a:text-indigo-300 prose-a:underline-offset-4 hover:prose-a:text-indigo-200",
                    "prose-ul:my-3 prose-ul:space-y-1.5 prose-li:text-[#cbd5e6] prose-li:marker:text-indigo-400",
                    "prose-blockquote:rounded-r-xl prose-blockquote:border-l-2 prose-blockquote:border-indigo-400/70 prose-blockquote:bg-indigo-500/[0.06] prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:text-slate-200 prose-blockquote:not-italic",
                    "prose-code:rounded-md prose-code:border prose-code:border-white/10 prose-code:bg-[#172238] prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[13px] prose-code:font-normal prose-code:text-sky-200 prose-code:before:content-none prose-code:after:content-none",
                    "prose-pre:rounded-xl prose-pre:border prose-pre:border-white/10 prose-pre:bg-[#070b14]",
                  )}
                >
                  <ReactMarkdown>{activeProject.desc}</ReactMarkdown>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#080d17] px-6 py-4 sm:px-7">
              <span className="hidden text-xs text-slate-500 sm:inline">
                {copy.escHint}
              </span>

              <div className="ml-auto flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                >
                  {copy.close}
                </button>

                {activeProject.link && (
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-110",
                      "border border-indigo-300/35 bg-gradient-to-r from-indigo-500 to-sky-500/90 shadow-[0_10px_28px_-10px_rgba(99,102,241,0.85)]",
                    )}
                  >
                    <span>{copy.visit}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
