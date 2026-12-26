"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface PdfPreviewProps {
  url: string;
  title: string;
}

type PreviewStatus = "loading" | "ready" | "error";

interface PdfPageProxyLike {
  getViewport: (params: { scale: number }) => {
    width: number;
    height: number;
  };
  render: (params: {
    canvasContext: CanvasRenderingContext2D;
    canvas: HTMLCanvasElement;
    viewport: { width: number; height: number };
  }) => RenderTaskLike;
  cleanup: () => void;
}

interface PdfDocumentLike {
  numPages: number;
  getPage: (pageNumber: number) => Promise<PdfPageProxyLike>;
  destroy?: () => Promise<void>;
}

interface RenderTaskLike {
  promise: Promise<void>;
  cancel: () => void;
}

interface LoadingTaskLike {
  promise: Promise<PdfDocumentLike>;
  destroy: () => Promise<void>;
}

function resolveRequestUrl(url: string): string {
  const parsed = new URL(url, window.location.origin);

  if (parsed.pathname.endsWith("/api/documents/certifications")) {
    parsed.searchParams.delete("preview");

    if (!parsed.searchParams.has("format")) {
      parsed.searchParams.set("format", "base64");
    }
  } else if (
    !parsed.searchParams.has("format") &&
    !parsed.searchParams.has("preview")
  ) {
    parsed.searchParams.set("preview", "1");
  }

  return `${parsed.pathname}${parsed.search}`;
}

export default function PdfPreview({ url, title }: PdfPreviewProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const docRef = useRef<{
    url: string;
    pdf: PdfDocumentLike;
    loadingTask: LoadingTaskLike;
  } | null>(null);

  const renderSeqRef = useRef(0);
  const activeRenderTasksRef = useRef<RenderTaskLike[]>([]);

  const [status, setStatus] = useState<PreviewStatus>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [zoom, setZoom] = useState(0.75);
  const [containerWidth, setContainerWidth] = useState(0);
  const [docReadyVersion, setDocReadyVersion] = useState(0);

  // Measure outer width once settled, ignoring scrollbar/animation jitter
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | null = null;
    let lastWidth = Math.round(el.clientWidth);
    if (lastWidth > 0) {
      setContainerWidth(lastWidth);
    }

    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0]?.contentRect.width ?? 0);
      if (nextWidth <= 0) return;

      // Ignore minor jitter (e.g. scrollbar appearing/disappearing)
      if (Math.abs(nextWidth - lastWidth) < 24) return;

      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        lastWidth = nextWidth;
        setContainerWidth(nextWidth);
      }, 120);
    });

    observer.observe(el);

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Step 1: Fetch & parse PDF only when `url` changes
  useEffect(() => {
    let cancelled = false;

    async function loadDocument() {
      setStatus("loading");
      setErrorMessage("");
      setPageCount(0);

      // Tear down previous document if URL changed
      if (docRef.current && docRef.current.url !== url) {
        const prev = docRef.current;
        docRef.current = null;
        void prev.loadingTask.destroy();
      }

      try {
        const requestUrl = resolveRequestUrl(url);
        const response = await fetch(requestUrl, { cache: "no-store" });

        if (!response.ok) {
          const message = await response.text();
          throw new Error(`HTTP ${response.status}: ${message}`);
        }

        const contentType = response.headers.get("content-type") || "";
        let pdfBytes: Uint8Array;

        if (contentType.includes("application/json")) {
          const data = (await response.json()) as { base64?: string };
          if (!data.base64) {
            throw new Error("Missing base64 payload in response.");
          }

          const binary = atob(data.base64);
          pdfBytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) {
            pdfBytes[i] = binary.charCodeAt(i);
          }
        } else {
          pdfBytes = new Uint8Array(await response.arrayBuffer());
        }

        if (cancelled) return;

        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const task = pdfjsLib.getDocument({
          data: pdfBytes,
        }) as unknown as LoadingTaskLike;

        const pdf = await task.promise;
        if (cancelled) {
          void task.destroy();
          return;
        }

        docRef.current = { url, pdf, loadingTask: task };
        setPageCount(pdf.numPages);
        setDocReadyVersion((v) => v + 1);
      } catch (error) {
        if (!cancelled) {
          setStatus("error");
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Failed to load PDF preview.",
          );
        }
      }
    }

    void loadDocument();

    return () => {
      cancelled = true;
    };
  }, [url]);

  // Cleanup PDF document on unmount
  useEffect(() => {
    return () => {
      activeRenderTasksRef.current.forEach((task) => task.cancel());
      activeRenderTasksRef.current = [];
      if (docRef.current) {
        void docRef.current.loadingTask.destroy();
        docRef.current = null;
      }
    };
  }, []);

  // Step 2: Render pages when document, zoom, or settled width changes
  useEffect(() => {
    const docEntry = docRef.current;
    const container = containerRef.current;
    if (!docEntry || docEntry.url !== url || !container) return;

    const seq = ++renderSeqRef.current;
    let cancelled = false;

    // Cancel any in-flight page renders from a previous zoom/width
    activeRenderTasksRef.current.forEach((task) => task.cancel());
    activeRenderTasksRef.current = [];

    async function renderPages() {
      const { pdf } = docEntry!;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const measuredWidth =
        containerWidth ||
        outerRef.current?.clientWidth ||
        Math.min(window.innerWidth - 64, 960);
      const availableWidth = Math.max(320, measuredWidth - 48);

      const fragment = document.createDocumentFragment();

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        if (cancelled || seq !== renderSeqRef.current) return;

        const page = await pdf.getPage(pageNumber);
        if (cancelled || seq !== renderSeqRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = availableWidth / baseViewport.width;
        const displayScale = Math.min(Math.max(fitScale * zoom, 0.6), 3.0);

        const displayViewport = page.getViewport({ scale: displayScale });
        const renderViewport = page.getViewport({
          scale: displayScale * dpr,
        });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) {
          throw new Error("Canvas 2D context unavailable.");
        }

        canvas.width = Math.round(renderViewport.width);
        canvas.height = Math.round(renderViewport.height);
        canvas.style.width = `${Math.round(displayViewport.width)}px`;
        canvas.style.height = "auto";
        canvas.className = cn(
          "block h-auto max-w-full rounded-xl bg-white shadow-2xl",
          "ring-1 ring-black/10",
        );

        const pageWrapper = document.createElement("div");
        pageWrapper.className = "flex w-full flex-col items-center gap-2";

        const pageLabel = document.createElement("span");
        pageLabel.className = "text-xs font-medium text-slate-400";
        pageLabel.textContent = `Page ${pageNumber} of ${pdf.numPages}`;

        pageWrapper.appendChild(canvas);
        pageWrapper.appendChild(pageLabel);
        fragment.appendChild(pageWrapper);

        const renderTask = page.render({
          canvasContext: context,
          canvas,
          viewport: renderViewport,
        });

        activeRenderTasksRef.current.push(renderTask);
        try {
          await renderTask.promise;
        } catch (err) {
          // Ignore cancellations triggered by zoom/resize
          if (cancelled || seq !== renderSeqRef.current) return;
          const isCancel =
            err instanceof Error && err.name === "RenderingCancelledException";
          if (!isCancel) throw err;
        } finally {
          activeRenderTasksRef.current = activeRenderTasksRef.current.filter(
            (t) => t !== renderTask,
          );
        }

        page.cleanup();
      }

      if (cancelled || seq !== renderSeqRef.current) return;

      // Atomic swap so there is zero flashing between zoom/resize renders
      container!.replaceChildren(fragment);
      setStatus("ready");
    }

    void renderPages().catch((error) => {
      if (!cancelled && seq === renderSeqRef.current) {
        setStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to render PDF preview.",
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [url, zoom, containerWidth, docReadyVersion]);

  const zoomButtonClass = cn(
    "rounded-lg p-1.5 text-slate-200 transition-colors",
    "border border-white/10 bg-white/5 hover:bg-white/10",
  );

  return (
    <div ref={outerRef} className="flex min-h-[420px] w-full flex-col">
      {status === "error" && (
        <div
          className={cn(
            "m-4 rounded-2xl px-4 py-3 text-sm text-rose-200",
            "border border-rose-400/30 bg-rose-500/10",
          )}
        >
          <div className="font-semibold">PDF preview failed</div>
          <div className="mt-1 break-all font-mono text-xs">{errorMessage}</div>
        </div>
      )}

      {status === "ready" && (
        <div
          className={cn(
            "sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 backdrop-blur",
            "border-b border-white/10 bg-slate-950/90",
          )}
        >
          <div className="min-w-0">
            <span className="truncate text-sm font-medium text-slate-200">
              {title}
            </span>
            <span className="ml-2 text-xs text-slate-400">
              {pageCount} {pageCount === 1 ? "page" : "pages"}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.max(0.75, +(z - 0.2).toFixed(2)))
              }
              className={zoomButtonClass}
              aria-label="Zoom out"
            >
              <ZoomOut size={14} aria-hidden="true" />
            </button>
            <span className="min-w-[3.25rem] text-center text-xs text-slate-300 tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))
              }
              className={zoomButtonClass}
              aria-label="Zoom in"
            >
              <ZoomIn size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1.15)}
              className={zoomButtonClass}
              aria-label="Reset zoom"
            >
              <RotateCcw size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {status === "loading" && (
        <div className="flex min-h-[360px] items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div
              className={cn(
                "h-8 w-8 animate-spin rounded-full border-2",
                "border-slate-500 border-t-blue-500",
              )}
            />
            <p className="text-sm text-slate-400">Loading {title}…</p>
          </div>
        </div>
      )}

      <div
        ref={containerRef}
        className={cn(
          "flex w-full flex-col items-center gap-6 overflow-x-auto overflow-y-auto p-4 sm:p-6",
          status !== "ready" && "hidden",
        )}
      />
    </div>
  );
}
