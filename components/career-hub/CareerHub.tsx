"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Calendar,
  Download,
  Globe,
  Loader2,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import translations from "@/data/translations.json";
import initialCerts from "@/data/certifications.json";
import SidebarNav from "./SidebarNav";
import ProfileSection from "./ProfileSection";
import SkillsSection from "./SkillsSection";
import CvSection from "./CvSection";
import CertificationsSection from "./CertificationsSection";
import ProjectsSection from "./ProjectsSection";
import ContactSection from "./ContactSection";
import PdfPopupModal from "./PdfPopupModal";
import CertModal from "./CertModal";
import type {
  Cert,
  Lang,
  NavId,
  ProfileTranslations,
  ProjectItem,
  SkillsTranslations,
} from "./types";

interface HubTranslations extends ProfileTranslations, SkillsTranslations {
  login_title?: string;
  password_label?: string;
  login_button?: string;
  nav_profile?: string;
  nav_skills?: string;
  nav_cv?: string;
  nav_certifications?: string;
  nav_projects?: string;
  nav_contact?: string;
  cv_title?: string;
  view_fullscreen?: string;
  contact_title?: string;
  contact_subtitle?: string;
  contact_details_head?: string;
  projects_list?: ProjectItem[];
}

interface CertsByLang {
  de: Cert[];
  en: Cert[];
}

export interface PdfModalState {
  open: boolean;
  title: string;
  sourceUrl: string;
  pdfData: ArrayBuffer | null;
  loading: boolean;
  error: string;
}

const TYPED_TRANSLATIONS = translations as Record<Lang, HubTranslations>;
const TYPED_INITIAL_CERTS = initialCerts as CertsByLang;

const EMPTY_PDF_MODAL: PdfModalState = {
  open: false,
  title: "",
  sourceUrl: "",
  pdfData: null,
  loading: false,
  error: "",
};

const CAL_BOOKING_URL = "https://cal.com/behdad-tabrizi";

function FullStackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060911]",
      )}
    >
      <div
        className={cn(
          "absolute -left-36 -top-36 h-[520px] w-[620px] rounded-full blur-[90px]",
          "bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.22),rgba(56,189,248,0.1)_48%,transparent_72%)]",
        )}
      />
      <div
        className="absolute -left-24 -top-24 h-[460px] w-[560px]"
        style={{ perspective: "1100px" }}
      >
        <div
          className={cn(
            "absolute inset-8 rounded-[36px] border border-indigo-300/15",
            "bg-gradient-to-br from-indigo-500/[0.08] via-sky-400/[0.03] to-transparent",
            "shadow-[0_30px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]",
          )}
          style={{
            transform:
              "rotateX(54deg) rotateY(-24deg) rotateZ(18deg) translateZ(-40px)",
            transformStyle: "preserve-3d",
          }}
        />
        <div
          className={cn(
            "absolute inset-16 rounded-[28px] border border-sky-300/15",
            "bg-gradient-to-tr from-sky-400/[0.06] via-transparent to-indigo-400/[0.06]",
            "shadow-[0_24px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)]",
          )}
          style={{
            transform:
              "rotateX(54deg) rotateY(-24deg) rotateZ(18deg) translateZ(38px)",
            transformStyle: "preserve-3d",
          }}
        />
        <div
          className="h-full w-full opacity-[0.08]"
          style={{
            transform: "rotateX(54deg) rotateY(-24deg) rotateZ(18deg)",
            backgroundImage:
              "linear-gradient(to right, rgba(165,180,252,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.45) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 75% 75% at 30% 30%, black 15%, transparent 82%)",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_65%,transparent_35%,rgba(4,6,12,0.78)_100%)]" />
    </div>
  );
}

function Header3D({
  lang,
  sectionLabel,
  downloadingCv,
  onOpenMobile,
  onLangChange,
  onDownloadCv,
}: {
  lang: Lang;
  sectionLabel: string;
  downloadingCv: boolean;
  onOpenMobile: () => void;
  onLangChange: (next: Lang) => void;
  onDownloadCv: () => void;
}) {
  return (
    <header
      className={cn(
        "sticky top-3 z-30 mb-8 overflow-hidden rounded-3xl px-4 py-3.5 backdrop-blur-xl sm:px-6 sm:py-4",
        "border border-white/[0.11] bg-gradient-to-b from-[#131d33]/92 via-[#0c1220]/95 to-[#080c16]/98",
        "shadow-[0_22px_55px_-26px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.14)]",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 h-36 w-56 rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-nowrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={onOpenMobile}
            aria-label={lang === "de" ? "Menü öffnen" : "Open menu"}
            className={cn(
              "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-200 transition lg:hidden",
              "border border-white/12 bg-white/[0.05]",
              "shadow-[0_8px_18px_-8px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)]",
              "hover:border-indigo-300/40 hover:bg-indigo-500/15 hover:text-white",
            )}
          >
            <Menu size={18} />
          </button>

          <div
            className={cn(
              "hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl text-indigo-200 sm:flex",
              "border border-indigo-300/30 bg-gradient-to-br from-indigo-500/25 via-sky-500/15 to-transparent",
              "shadow-[0_10px_22px_-10px_rgba(99,102,241,0.85),inset_0_1px_0_rgba(255,255,255,0.2)]",
            )}
          >
            <Sparkles size={17} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-300/90">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="truncate">
                {lang === "de"
                  ? "Persönliches Portfolio"
                  : "Personal portfolio"}
              </span>
            </div>
            <div className="truncate whitespace-nowrap text-sm font-semibold tracking-tight text-[#f4f7fb] sm:text-base lg:text-lg">
              {sectionLabel}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={lang === "de" ? "Termin buchen" : "Book Appointment"}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-emerald-100 transition-all duration-200 sm:px-3.5 sm:text-sm",
              "border border-emerald-300/35 bg-emerald-500/15 shadow-[0_10px_24px_-10px_rgba(16,185,129,0.55)]",
              "hover:-translate-y-0.5 hover:border-emerald-200/60 hover:bg-emerald-500/25 hover:text-white active:translate-y-0",
            )}
          >
            <Calendar size={15} className="shrink-0 text-emerald-200" />
            <span className="hidden whitespace-nowrap md:inline">
              {lang === "de" ? "Termin buchen" : "Book Appointment"}
            </span>
          </a>

          <button
            type="button"
            onClick={onDownloadCv}
            disabled={downloadingCv}
            aria-busy={downloadingCv}
            aria-label={lang === "de" ? "CV herunterladen" : "Download CV"}
            className={cn(
              "group inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white transition-all duration-200 sm:px-3.5 sm:text-sm",
              "border border-indigo-300/35 bg-gradient-to-b from-indigo-400/25 via-indigo-500/20 to-indigo-600/20",
              "shadow-[0_10px_24px_-10px_rgba(99,102,241,0.85),inset_0_1px_0_rgba(255,255,255,0.22)]",
              "hover:-translate-y-0.5 hover:border-indigo-200/60 hover:from-indigo-400/35 hover:to-indigo-500/30 active:translate-y-0",
              "disabled:cursor-not-allowed disabled:opacity-60",
            )}
          >
            {downloadingCv ? (
              <Loader2
                size={15}
                className="shrink-0 animate-spin text-indigo-200"
              />
            ) : (
              <Download
                size={15}
                className="shrink-0 text-indigo-200 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            )}
            <span className="hidden whitespace-nowrap sm:inline">
              {downloadingCv
                ? lang === "de"
                  ? "Lädt…"
                  : "Downloading…"
                : lang === "de"
                  ? "CV herunterladen"
                  : "Download CV"}
            </span>
          </button>

          <div
            role="group"
            aria-label="Language"
            className={cn(
              "inline-flex shrink-0 items-center rounded-xl p-1",
              "border border-white/10 bg-[#070b14]/90 shadow-[inset_0_2px_6px_rgba(0,0,0,0.75)]",
            )}
          >
            <Globe
              size={13}
              aria-hidden="true"
              className="ml-2 mr-1.5 hidden shrink-0 text-slate-400 sm:block"
            />
            {(["de", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  aria-pressed={active}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-colors duration-200",
                    active
                      ? "bg-gradient-to-b from-indigo-400/30 to-indigo-500/20 text-white ring-1 ring-indigo-300/45 shadow-[0_6px_16px_-6px_rgba(99,102,241,0.9)]"
                      : "text-slate-400 hover:text-slate-100",
                  )}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

export default function CareerHub() {
  const [lang, setLang] = useState<Lang>("de");
  const [section, setSection] = useState<NavId>("profile");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloadingCv, setDownloadingCv] = useState(false);

  const [certs, setCerts] = useState<Cert[]>(TYPED_INITIAL_CERTS.de);
  const [modal, setModal] = useState<Cert | null | false>(false);
  const [pdfModal, setPdfModal] = useState<PdfModalState>(EMPTY_PDF_MODAL);
  const [notice, setNotice] = useState("");

  const t = TYPED_TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const fetchCerts = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/certifications?lang=${lang}`);
      if (res.ok) {
        const data = (await res.json()) as Cert[];
        setCerts(data);
      } else {
        setCerts(TYPED_INITIAL_CERTS[lang]);
      }
    } catch {
      setCerts(TYPED_INITIAL_CERTS[lang]);
    }
  }, [lang]);

  useEffect(() => {
    if (section === "certifications") {
      void fetchCerts();
    }
  }, [section, lang, fetchCerts]);

  const handleDownloadCv = async () => {
    if (downloadingCv) return;
    setDownloadingCv(true);
    setNotice("");

    try {
      const url = `/api/documents/cv?lang=${lang}&download=1`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) {
        throw new Error(
          lang === "de"
            ? "Lebenslauf konnte nicht heruntergeladen werden."
            : "Unable to download CV.",
        );
      }

      const blob = await res.blob();
      const disposition = res.headers.get("content-disposition") || "";
      const match = disposition.match(/filename="?([^";]+)"?/i);
      const filename =
        match?.[1] ||
        (lang === "de"
          ? "Behdad-Tabrizi-Lebenslauf.pdf"
          : "Behdad-Tabrizi-CV.pdf");

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch (err) {
      setNotice(
        err instanceof Error
          ? err.message
          : lang === "de"
            ? "Download fehlgeschlagen."
            : "Download failed.",
      );
    } finally {
      setDownloadingCv(false);
    }
  };

  const openPdf = async (url: string, title = "Document") => {
    setPdfModal({
      open: true,
      title,
      sourceUrl: url,
      pdfData: null,
      loading: true,
      error: "",
    });

    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/pdf" },
      });

      if (!res.ok) {
        const text = await res.text();
        let message = `Document unavailable (${res.status}).`;
        try {
          const parsed = JSON.parse(text) as { error?: string };
          if (parsed.error) message = parsed.error;
        } catch {
          if (text.trim()) message = text.trim();
        }
        throw new Error(message);
      }

      const buffer = await res.arrayBuffer();
      if (buffer.byteLength === 0) {
        throw new Error(
          "Response body was 0 bytes. Check if a browser extension or download manager intercepted the PDF request.",
        );
      }

      setPdfModal(
        (prev: PdfModalState): PdfModalState => ({
          ...prev,
          pdfData: buffer,
          loading: false,
          error: "",
        }),
      );
    } catch (err) {
      setPdfModal(
        (prev: PdfModalState): PdfModalState => ({
          ...prev,
          pdfData: null,
          loading: false,
          error:
            err instanceof Error ? err.message : "Unable to open document.",
        }),
      );
    }
  };

  const closePdf = () => {
    setPdfModal(EMPTY_PDF_MODAL);
  };

  const goToSection = (id: NavId) => {
    setSection(id);
    setMobileOpen(false);
    setNotice("");
  };

  const submitCert = async (form: FormData) => {
    const editing = modal && typeof modal === "object" ? modal : null;
    const endpoint = editing
      ? `/api/admin/certifications/${encodeURIComponent(editing.file)}`
      : "/api/admin/certifications";
    form.set("lang", lang);

    const res = await fetch(endpoint, {
      method: editing ? "PUT" : "POST",
      body: form,
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      setNotice(data.error || "Save failed.");
      return;
    }

    setModal(false);
    await fetchCerts();
    setNotice(lang === "de" ? "Zertifikat gespeichert." : "Certificate saved.");
  };

  const deleteCert = async (cert: Cert) => {
    const confirmed = window.confirm(
      lang === "de"
        ? `„${cert.title}“ wirklich löschen?`
        : `Delete “${cert.title}”?`,
    );
    if (!confirmed) return;

    const res = await fetch(
      `/api/admin/certifications/${encodeURIComponent(cert.file)}?lang=${lang}`,
      { method: "DELETE" },
    );

    if (res.ok) {
      await fetchCerts();
      setNotice(
        lang === "de" ? "Zertifikat gelöscht." : "Certificate deleted.",
      );
    } else {
      setNotice("Delete failed.");
    }
  };

  const navLabels: Record<NavId, string> = {
    profile: t.nav_profile ?? "Profile",
    skills: t.nav_skills ?? "Skills",
    cv: t.nav_cv ?? "CV",
    certifications: t.nav_certifications ?? "Certifications",
    projects: t.nav_projects ?? "Projects",
    contact: t.nav_contact ?? "Contact",
  };

  const projects: ProjectItem[] = t.projects_list ?? [];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060911] text-slate-100">
      <FullStackBackdrop />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1520px]">
        <SidebarNav
          lang={lang}
          section={section}
          navLabels={navLabels}
          mobileOpen={mobileOpen}
          onSelectSection={goToSection}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-12 lg:py-9">
          <Header3D
            lang={lang}
            sectionLabel={navLabels[section]}
            downloadingCv={downloadingCv}
            onOpenMobile={() => setMobileOpen(true)}
            onLangChange={setLang}
            onDownloadCv={() => void handleDownloadCv()}
          />

          {notice && (
            <div
              className={cn(
                "mb-6 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-indigo-200",
                "border border-indigo-400/25 bg-indigo-500/12 shadow-[0_12px_30px_-14px_rgba(99,102,241,0.7)]",
              )}
            >
              <span>{notice}</span>
              <button
                type="button"
                onClick={() => setNotice("")}
                aria-label="Dismiss notification"
                className="shrink-0 text-indigo-300 hover:text-white"
              >
                <X size={15} />
              </button>
            </div>
          )}

          {section === "profile" && (
            <ProfileSection lang={lang} t={t} onNavigate={goToSection} />
          )}

          {section === "skills" && <SkillsSection lang={lang} t={t} />}

          {section === "cv" && (
            <CvSection
              lang={lang}
              cvTitle={t.cv_title ?? "CV"}
              onOpenPdf={openPdf}
              onNotice={setNotice}
            />
          )}

          {section === "certifications" && (
            <CertificationsSection
              lang={lang}
              titleHeading={t.nav_certifications ?? "Certifications"}
              certs={certs}
              onAdd={() => setModal(null)}
              onEdit={(cert) => setModal(cert)}
              onDelete={deleteCert}
              onOpenPdf={openPdf}
            />
          )}

          {section === "projects" && (
            <ProjectsSection
              lang={lang}
              heading={t.nav_projects ?? "Projects"}
              projects={projects}
            />
          )}

          {section === "contact" && (
            <ContactSection
              lang={lang}
              title={t.contact_title ?? "Contact"}
              subtitle={t.contact_subtitle ?? ""}
              detailsHeading={t.contact_details_head ?? ""}
            />
          )}

          <footer className="mt-14 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Behdad Tabrizi</span>
          </footer>
        </main>
      </div>

      <PdfPopupModal
        open={pdfModal.open}
        title={pdfModal.title}
        sourceUrl={pdfModal.sourceUrl}
        pdfData={pdfModal.pdfData}
        loading={pdfModal.loading}
        error={pdfModal.error}
        lang={lang}
        onClose={closePdf}
      />

      {modal !== false && (
        <CertModal
          lang={lang}
          cert={modal}
          onClose={() => setModal(false)}
          onSave={submitCert}
        />
      )}
    </div>
  );
}
