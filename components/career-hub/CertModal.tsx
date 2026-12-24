"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Cert, Lang } from "./types";

interface CertModalProps {
  lang: Lang;
  cert: Cert | null;
  onClose: () => void;
  onSave: (form: FormData) => Promise<void> | void;
}

export default function CertModal({
  lang,
  cert,
  onClose,
  onSave,
}: CertModalProps) {
  const fields = [
    {
      name: "title",
      label: lang === "de" ? "Titel" : "Title",
      value: cert?.title || "",
      required: true,
    },
    {
      name: "icon",
      label: "Icon / Emoji",
      value: cert?.icon || "📄",
      required: false,
    },
    {
      name: "category",
      label: lang === "de" ? "Kategorie" : "Category",
      value: cert?.category || "",
      required: true,
    },
    {
      name: "filename",
      label: lang === "de" ? "Dateiname (.pdf)" : "Filename (.pdf)",
      value: cert?.file || "",
      required: true,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md",
        "bg-black/75",
      )}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void onSave(new FormData(e.currentTarget));
        }}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "w-full max-w-lg rounded-2xl p-6 shadow-2xl",
          "border border-white/10 bg-[#111827]",
        )}
      >
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-100">
            {cert
              ? lang === "de"
                ? "Zertifikat bearbeiten"
                : "Edit certificate"
              : lang === "de"
                ? "Neues Zertifikat"
                : "New certificate"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="btn-secondary p-2"
          >
            <X size={17} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field.name} className="text-xs text-slate-400">
              {field.label}
              <input
                name={field.name}
                defaultValue={field.value}
                required={field.required}
                className={cn(
                  "mt-2 w-full rounded-xl p-3 text-sm text-slate-100 transition-colors",
                  "border border-white/10 bg-[#0b0f17]",
                  "focus:border-indigo-400 focus:outline-none",
                )}
              />
            </label>
          ))}
        </div>

        <label className="mt-4 block text-xs text-slate-400">
          {lang === "de"
            ? "PDF hochladen / ersetzen (optional)"
            : "Upload / replace PDF (optional)"}
          <input
            name="file"
            type="file"
            accept="application/pdf"
            className={cn(
              "mt-2 block text-sm text-slate-400",
              "file:mr-3 file:rounded-xl file:px-3.5 file:py-2 file:text-xs file:font-medium file:text-indigo-200 file:transition-colors",
              "file:border file:border-indigo-400/25 file:bg-indigo-500/15 hover:file:bg-indigo-500/25",
            )}
          />
        </label>

        <div className="mt-7 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-sm"
          >
            {lang === "de" ? "Abbrechen" : "Cancel"}
          </button>
          <button type="submit" className="btn-primary text-sm">
            {lang === "de" ? "Speichern" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
