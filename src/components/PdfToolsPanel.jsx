import React, { useEffect, useMemo, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  mergePdfs,
  reorderPdfPages,
  splitPdfByRanges,
  downloadPdfBytes,
} from "../pdfTools";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

function resolveMode(mode, toolSlug) {
  const source = toolSlug || mode || "merge";
  if (source === "pdf-merge" || source === "merge") return "merge";
  if (source === "pdf-reorder" || source === "reorder") return "reorder";
  if (source === "pdf-split" || source === "split") return "split";
  return "merge";
}

function bytesToBlobUrl(bytes) {
  const blob = new Blob([bytes], { type: "application/pdf" });
  return URL.createObjectURL(blob);
}

export default function PdfToolsPanel({ mode = "merge", toolSlug, files = [] }) {
  const activeMode = useMemo(() => resolveMode(mode, toolSlug), [mode, toolSlug]);

  const [mergeList, setMergeList] = useState([]);
  const [pages, setPages] = useState([]); // [{ originalIndex: 0, pageNum: 1, thumb: dataUrl }]
  const [splitRange, setSplitRange] = useState("1-2, 3");

  // Browser preview & output state
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewName, setPreviewName] = useState("SnapShrink_Output.pdf");
  const [previewBytes, setPreviewBytes] = useState(null);
  const [splitParts, setSplitParts] = useState([]); // [{ name, bytes }]

  const [dragIndex, setDragIndex] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Revoke active Blob URL on change/unmount to avoid memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // Reset outputs when switching tool mode or changing uploaded files
  useEffect(() => {
    setError("");
    setSplitParts([]);
    setPreviewBytes(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, [activeMode, files]);

  // Sync incoming files for merge mode
  useEffect(() => {
    if (activeMode === "merge") {
      setMergeList(files);
    }
  }, [files, activeMode]);

  // Render page thumbnails for reorder & split modes
  useEffect(() => {
    if ((activeMode !== "reorder" && activeMode !== "split") || !files[0]) {
      setPages([]);
      return;
    }

    let cancelled = false;

    async function renderThumbnails() {
      setLoading(true);
      setError("");
      try {
        const buffer = await files[0].arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
        const rendered = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 0.35 });
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          canvas.width = viewport.width;
          canvas.height = viewport.height;

          await page.render({ canvasContext: ctx, viewport }).promise;
          rendered.push({
            originalIndex: i - 1,
            pageNum: i,
            thumb: canvas.toDataURL("image/jpeg", 0.75),
          });
        }

        if (!cancelled) setPages(rendered);
      } catch (err) {
        if (!cancelled) {
          setError("Could not read PDF pages. The file may be encrypted or corrupted.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    renderThumbnails();
    return () => {
      cancelled = true;
    };
  }, [files, activeMode]);

  const showPreview = (bytes, filename) => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return bytesToBlobUrl(bytes);
    });
    setPreviewName(filename);
    setPreviewBytes(bytes);
  };

  // Move helper for both file list (merge) and page thumbnails (reorder)
  const moveItem = (list, setter, index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    const copy = [...list];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setter(copy);
  };

  const removeMergeFile = (index) => {
    setMergeList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (mergeList.length < 2) {
      setError("Add at least 2 PDF files to merge.");
      return;
    }
    setLoading(true);
    setError("");
    setSplitParts([]);
    try {
      const bytes = await mergePdfs(mergeList);
      showPreview(bytes, "SnapShrink_Merged.pdf");
    } catch (err) {
      setError(err.message || "Failed to merge PDFs.");
    } finally {
      setLoading(false);
    }
  };

  const handleReorderPreview = async () => {
    if (!files[0] || pages.length === 0) return;
    setLoading(true);
    setError("");
    setSplitParts([]);
    try {
      const orderIndices = pages.map((p) => p.originalIndex);
      const bytes = await reorderPdfPages(files[0], orderIndices);
      const outName = files[0].name.replace(/\.pdf$/i, "_reordered.pdf");
      showPreview(bytes, outName);
    } catch (err) {
      setError(err.message || "Failed to reorder PDF.");
    } finally {
      setLoading(false);
    }
  };

  const handleSplitPreview = async () => {
    if (!files[0]) return;
    setLoading(true);
    setError("");
    try {
      const parts = await splitPdfByRanges(files[0], splitRange);
      setSplitParts(parts);
      if (parts[0]) {
        showPreview(parts[0].bytes, parts[0].name);
      }
    } catch (err) {
      setError(err.message || "Failed to split PDF.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadAllSplit = () => {
    splitParts.forEach((part, idx) => {
      setTimeout(() => {
        downloadPdfBytes(part.bytes, part.name);
      }, idx * 150);
    });
  };

  return (
    <div className="space-y-4 mt-4">
      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/40 px-4 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* MERGE UI */}
      {activeMode === "merge" && (
        <div className="space-y-3">
          <ul className="divide-y divide-zinc-800 rounded-lg border border-zinc-800 bg-zinc-900">
            {mergeList.map((file, idx) => (
              <li
                key={`${file.name}-${file.size}-${idx}`}
                className="flex items-center justify-between px-3 py-2 text-sm text-zinc-200"
              >
                <span className="truncate pr-2">
                  {idx + 1}. {file.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(mergeList, setMergeList, idx, -1)}
                    className="px-2 py-1 text-xs rounded bg-zinc-800 disabled:opacity-40"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === mergeList.length - 1}
                    onClick={() => moveItem(mergeList, setMergeList, idx, 1)}
                    className="px-2 py-1 text-xs rounded bg-zinc-800 disabled:opacity-40"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMergeFile(idx)}
                    className="px-2 py-1 text-xs rounded bg-red-900/50 text-red-300"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <button
            type="button"
            disabled={loading || mergeList.length < 2}
            onClick={handleMerge}
            className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-sm font-medium text-white"
          >
            {loading ? "Merging..." : `Merge ${mergeList.length} PDFs & Preview`}
          </button>
        </div>
      )}

      {/* REORDER UI */}
{/* REORDER UI */}
      {activeMode === "reorder" && (
        <div className="space-y-4">
          <p className="text-xs text-slate-600">
            Drag and drop page cards to rearrange them before generating your preview.
          </p>

          {loading && (
            <p className="text-xs text-slate-500">Rendering page thumbnails...</p>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pages.map((p, idx) => (
              <div
                key={p.originalIndex}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIndex === null || dragIndex === idx) return;
                  setPages((prev) => {
                    const updated = [...prev];
                    const [moved] = updated.splice(dragIndex, 1);
                    updated.splice(idx, 0, moved);
                    return updated;
                  });
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`rounded-xl p-2.5 flex flex-col items-center gap-2 cursor-grab active:cursor-grabbing transition shadow-sm ${
                  dragIndex === idx
                    ? "bg-rose-100/90 ring-2 ring-rose-300 opacity-80"
                    : "bg-amber-50/70 hover:bg-rose-50/80"
                }`}
              >
                <img
                  src={p.thumb}
                  alt={`Page ${p.pageNum}`}
                  className="w-full h-36 object-contain bg-white rounded-lg pointer-events-none"
                />
                <span className="text-xs text-slate-600">
                  Pos {idx + 1} (Orig p.{p.pageNum})
                </span>
                <button
                  type="button"
                  disabled={pages.length <= 1}
                  onClick={() =>
                    setPages((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="px-2.5 py-0.5 text-xs rounded-md bg-rose-100 hover:bg-rose-200 text-rose-700 disabled:opacity-40"
                >
                  ✕ Remove
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={loading || pages.length === 0}
            onClick={handleReorderPreview}
            className="w-full py-2.5 rounded-xl bg-violet-400 hover:bg-violet-500 disabled:opacity-50 text-sm font-medium text-white shadow-sm transition"
          >
            {loading ? "Building PDF..." : "Apply Order & Preview PDF"}
          </button>
        </div>
      )}

      {/* SPLIT UI */}
    {activeMode === "split" && files[0] && (
  <div className="space-y-4 rounded-2xl border border-rose-200/70 bg-amber-50/75 p-4 shadow-xs">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="text-sm font-semibold text-slate-700">
          Split PDF Pages
        </h3>
        <p className="text-xs text-slate-500">
          Enter page numbers or ranges separated by commas—each group creates a separate PDF.
        </p>
      </div>
      <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
        Total pages: {pages.length}
      </span>
    </div>

    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-600">
        Page Ranges
      </label>
      <input
        type="text"
        value={splitRange}
        onChange={(e) => setSplitRange(e.target.value)}
        placeholder="e.g. 1-3, 4, 5-8"
        className="w-full rounded-xl border border-rose-200/80 bg-white px-3.5 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-200/70 transition"
      />
    </div>

    <button
      type="button"
      disabled={loading || pages.length === 0}
      onClick={handleSplitPreview}
      className="w-full py-2.5 rounded-xl border border-violet-300 bg-violet-400 hover:bg-violet-500 disabled:opacity-50 text-sm font-medium text-white shadow-xs transition"
    >
      {loading ? "Splitting..." : "Split & Preview PDFs"}
    </button>

    {splitParts.length > 0 && (
      <div className="rounded-xl border border-rose-200/70 bg-white/85 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">
            Generated Parts ({splitParts.length})
          </span>
          <button
            type="button"
            onClick={handleDownloadAllSplit}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-emerald-200 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 transition"
          >
            Download All ({splitParts.length})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {splitParts.map((part) => {
            const isSelected = previewName === part.name;
            return (
              <div
                key={part.name}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition ${
                  isSelected
                    ? "border-violet-300 bg-violet-50/90 text-slate-800"
                    : "border-slate-200/80 bg-amber-50/50 text-slate-700 hover:border-rose-200"
                }`}
              >
                <span className="font-medium truncate" title={part.name}>
                  {part.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => showPreview(part.bytes, part.name)}
                    className="px-2.5 py-1 rounded-lg border border-violet-200 bg-white hover:bg-violet-100/70 text-violet-700 font-medium transition"
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadPdfBytes(part.bytes, part.name)}
                    className="px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium transition"
                  >
                    Save
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )}
  </div>
)}

      {/* LIVE BROWSER PREVIEW + DOWNLOAD BAR */}
      {previewUrl && previewBytes && (
        <div className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-zinc-300 truncate">
              Previewing: <strong className="text-white">{previewName}</strong>
            </span>
            <div className="flex items-center gap-2">
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
              >
                Open in New Tab
              </a>
              <button
                type="button"
                onClick={() => downloadPdfBytes(previewBytes, previewName)}
                className="px-3 py-1.5 text-xs rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
              >
                Download {previewName}
              </button>
            </div>
          </div>

          <iframe
            src={previewUrl}
            title="Generated PDF Preview"
            className="w-full h-[540px] rounded-lg border border-zinc-800 bg-white"
          />
        </div>
      )}
    </div>
  );
}