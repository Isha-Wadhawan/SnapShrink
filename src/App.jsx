import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import imageCompression from 'browser-image-compression';
import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  Upload,
  Download,
  Zap,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Image as ImageIcon,
  FileText,
  Film,
  Layers,
  FileCheck2,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { TOOLS_CONFIG } from './toolsConfig';
import { AboutPage, PrivacyPolicyPage, TermsPage, ContactPage } from './LegalPages';
import PdfToolsPanel from './components/PdfToolsPanel';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const CATEGORY_THEMES = {
  'Image Tools': {
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
    button: 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20',
    pillActive: 'bg-orange-600 text-white border-orange-600',
    borderHover: 'hover:border-orange-400',
    iconBg: 'bg-orange-100 text-orange-600',
    accentText: 'text-orange-600',
    ring: 'border-orange-300 bg-orange-50/40',
    Icon: ImageIcon
  },
  'PDF Tools': {
    badge: 'bg-rose-100 text-rose-700 border-rose-200',
    button: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20',
    pillActive: 'bg-rose-600 text-white border-rose-600',
    borderHover: 'hover:border-rose-400',
    iconBg: 'bg-rose-100 text-rose-600',
    accentText: 'text-rose-600',
    ring: 'border-rose-300 bg-rose-50/40',
    Icon: FileText
  },
  'Video & Audio': {
    badge: 'bg-violet-100 text-violet-700 border-violet-200',
    button: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/20',
    pillActive: 'bg-violet-600 text-white border-violet-600',
    borderHover: 'hover:border-violet-400',
    iconBg: 'bg-violet-100 text-violet-600',
    accentText: 'text-violet-600',
    ring: 'border-violet-300 bg-violet-50/40',
    Icon: Film
  },
  'Batch & Utilities': {
    badge: 'bg-teal-100 text-teal-700 border-teal-200',
    button: 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20',
    pillActive: 'bg-teal-600 text-white border-teal-600',
    borderHover: 'hover:border-teal-400',
    iconBg: 'bg-teal-100 text-teal-600',
    accentText: 'text-teal-600',
    ring: 'border-teal-300 bg-teal-50/40',
    Icon: Layers
  }
};

const GROUPED_TOOLS = TOOLS_CONFIG.reduce((acc, tool) => {
  (acc[tool.category] ||= []).push(tool);
  return acc;
}, {});

const QUICK_NAV_TOOLS = [
  { to: '/tool/compress-image-to-50kb', label: 'Compress Image' },
  { to: '/tool/compress-pdf-to-100kb', label: 'Compress PDF' },
  { to: '/tool/jpg-to-pdf', label: 'Image to PDF' },
  { to: '/tool/pdf-to-jpg', label: 'PDF to Image' }
];

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
  { to: '/contact', label: 'Contact' }
];

const formatBytes = (bytes) => {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

const isMultiFileTool = (tool) =>
  Boolean(
    tool?.supportsMultiple ||
      tool?.engine === 'multi-image' ||
      tool?.engine === 'pdf-merge' ||
      tool?.engine === 'image-to-pdf' ||
      tool?.slug === 'bulk-image-compressor' ||
      tool?.slug === 'merge-pdf' ||
      tool?.slug === 'jpg-to-pdf'
  );

const getPdfActionMode = (tool) => {
  if (tool?.engine === 'pdf-merge' || tool?.slug === 'merge-pdf') return 'merge';
  if (tool?.engine === 'pdf-reorder' || tool?.slug === 'reorder-pdf') return 'reorder';
  if (tool?.engine === 'pdf-split' || tool?.slug === 'split-pdf') return 'split';
  return null;
};

const getActiveTargetBytes = (tool, selectedTargetKB) => {
  if (tool?.slug === 'compress-pdf-to-50kb') return 50 * 1024;
  if (tool?.engine === 'image' || tool?.engine === 'multi-image' || tool?.engine === 'pdf') {
    const kb = typeof selectedTargetKB === 'number' && selectedTargetKB > 0 ? selectedTargetKB : tool?.targetKB;
    return typeof kb === 'number' && kb > 0 ? kb * 1024 : null;
  }
  return null;
};

async function renderPdfPageToCanvas(pdf, pageNum, scale) {
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  return { canvas, width: viewport.width, height: viewport.height };
}

function AllToolsDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
          open
            ? 'bg-rose-100 text-rose-800 border-rose-300 shadow-2xs'
            : 'bg-amber-50 text-rose-700 border-rose-200/80 hover:bg-rose-100/80 hover:border-rose-300'
        }`}
      >
        <span>All Tools</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="fixed sm:absolute left-3 right-3 sm:left-0 sm:right-auto top-full mt-2 sm:w-[90vw] max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 sm:p-5 z-50">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-h-[65vh] sm:max-h-[70vh] overflow-y-auto pr-1">
            {Object.entries(GROUPED_TOOLS).map(([category, tools]) => {
              const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES['Image Tools'];
              const CatIcon = theme.Icon;

              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center gap-1.5 pb-1.5 border-b border-slate-100">
                    <span className={`p-1 rounded-md shrink-0 ${theme.iconBg}`}>
                      <CatIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-800">
                      {category}
                    </span>
                  </div>

                  <ul className="space-y-1">
                    {tools.map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          to={`/tool/${tool.slug}`}
                          onClick={() => setOpen(false)}
                          className="block px-2 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
                        >
                          {tool.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function ToolWorkspace({ activeTool }) {
  const isMulti = isMultiFileTool(activeTool);
  const pdfActionMode = getPdfActionMode(activeTool);
  const fileInputRef = useRef(null);

  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [results, setResults] = useState([]);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [pdfPreview, setPdfPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [targetKB, setTargetKB] = useState(activeTool.defaultKB || 100);
  const [quality, setQuality] = useState(activeTool.defaultQuality || 0.7);
  const [isCompressing, setIsCompressing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const theme = CATEGORY_THEMES[activeTool.category] || CATEGORY_THEMES['Image Tools'];
  const CategoryIcon = theme.Icon;
  const activeTargetBytes = getActiveTargetBytes(activeTool, targetKB);

  const revokeUrlList = (items = []) => {
    items.forEach((item) => {
      if (item?.url && item.url.startsWith('blob:')) {
        URL.revokeObjectURL(item.url);
      }
    });
  };

  const handleResetWorkspace = () => {
    revokeUrlList(previews);
    revokeUrlList(results);
    if (result?.url?.startsWith('blob:')) URL.revokeObjectURL(result.url);
    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl);

    setFiles([]);
    setPreviews([]);
    setResults([]);
    setFile(null);
    setPreviewUrl('');
    setPdfPreview(null);
    setResult(null);
    setError('');
    setProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  useEffect(() => {
    revokeUrlList(previews);
    revokeUrlList(results);
    if (result?.url?.startsWith('blob:')) URL.revokeObjectURL(result.url);
    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl);

    setFiles([]);
    setPreviews([]);
    setResults([]);
    setFile(null);
    setPreviewUrl('');
    setPdfPreview(null);
    setResult(null);
    setError('');
    setProgress(0);
    setTargetKB(activeTool.defaultKB || 100);
    setQuality(activeTool.defaultQuality || 0.7);
    if (fileInputRef.current) fileInputRef.current.value = '';
    document.title = `${activeTool.title} — SnapShrink`;
  }, [activeTool]);

  useEffect(() => {
    return () => {
      revokeUrlList(previews);
      revokeUrlList(results);
      if (result?.url?.startsWith('blob:')) URL.revokeObjectURL(result.url);
      if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    };
  }, [previews, results, result, previewUrl]);

  const selectFile = async (incoming) => {
    if (!incoming) return;
    const list = Array.isArray(incoming)
      ? incoming.filter(Boolean)
      : Array.from(incoming).filter(Boolean);

    if (!list.length) return;

    revokeUrlList(previews);
    revokeUrlList(results);
    if (result?.url?.startsWith('blob:')) URL.revokeObjectURL(result.url);
    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl);

    const chosen = isMulti ? list : [list[0]];

    setError('');
    setResults([]);
    setResult(null);
    setProgress(0);
    setFiles(chosen);
    setFile(chosen[0]);

    const nextPreviews = await Promise.all(
      chosen.map(async (item) => {
        if (item.type.startsWith('image/')) {
          return { file: item, url: URL.createObjectURL(item), pages: null };
        }
        if (item.type === 'application/pdf' || item.name.toLowerCase().endsWith('.pdf')) {
          try {
            const pdf = await pdfjsLib.getDocument({ data: await item.arrayBuffer() }).promise;
            const { canvas } = await renderPdfPageToCanvas(pdf, 1, 0.45);
            return {
              file: item,
              url: canvas.toDataURL('image/jpeg', 0.75),
              pages: pdf.numPages
            };
          } catch {
            return { file: item, url: '', pages: null };
          }
        }
        return { file: item, url: '', pages: null };
      })
    );

    setPreviews(nextPreviews);
    const firstIsImage = nextPreviews[0]?.file?.type?.startsWith('image/');
    setPreviewUrl(firstIsImage ? nextPreviews[0].url : '');
    setPdfPreview(
      nextPreviews[0]?.pages ? { url: nextPreviews[0].url, pages: nextPreviews[0].pages } : null
    );
  };

  const handleProcess = async () => {
    if (!file) return;
    setIsCompressing(true);
    setError('');
    setProgress(15);

    try {
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      const sourceFiles = isMulti && files.length > 0 ? files : [file];

      if (activeTool.engine === 'image' || activeTool.engine === 'multi-image') {
        if (isMulti && sourceFiles.length > 1) {
          const batchResults = [];

          for (let idx = 0; idx < sourceFiles.length; idx++) {
            const current = sourceFiles[idx];
            const itemBase = current.name.replace(/\.[^/.]+$/, '');
            const compressedBlob = await imageCompression(current, {
              maxSizeMB: Math.max(0.01, targetKB / 1024),
              maxWidthOrHeight: 1920,
              useWebWorker: true,
              initialQuality: quality
            });

            batchResults.push({
              name: `snapshrink_${itemBase}.jpg`,
              originalSize: current.size,
              size: compressedBlob.size,
              url: URL.createObjectURL(compressedBlob)
            });

            setProgress(Math.round(((idx + 1) / sourceFiles.length) * 100));
          }

          setResults(batchResults);
        } else {
          const compressedBlob = await imageCompression(file, {
            maxSizeMB: Math.max(0.01, targetKB / 1024),
            maxWidthOrHeight: 1920,
            useWebWorker: true,
            initialQuality: quality
          });

          setProgress(100);
          setResult({
            url: URL.createObjectURL(compressedBlob),
            size: compressedBlob.size,
            name: `snapshrink_${baseName}.jpg`
          });
        }
      } else if (activeTool.engine === 'pdf') {
        const originalBytes = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: originalBytes }).promise;
        const maxTargetBytes = activeTargetBytes;

        let currentScale = maxTargetBytes ? 0.85 : Math.max(0.75, Math.min(1.3, 0.8 + quality * 0.5));
        let currentQuality = maxTargetBytes ? Math.min(quality, 0.45) : quality;
        let bestBlob = null;

        for (let attempt = 0; attempt < 4; attempt++) {
          const newPdf = await PDFDocument.create();

          for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const { canvas, width, height } = await renderPdfPageToCanvas(pdf, pageNum, currentScale);
            const jpgDataUrl = canvas.toDataURL('image/jpeg', currentQuality);
            const base64Data = jpgDataUrl.split(',')[1];
            const binaryStr = atob(base64Data);
            const jpgBytes = new Uint8Array(binaryStr.length);
            for (let i = 0; i < binaryStr.length; i++) {
              jpgBytes[i] = binaryStr.charCodeAt(i);
            }

            const jpgImage = await newPdf.embedJpg(jpgBytes);
            newPdf.addPage([width, height]).drawImage(jpgImage, {
              x: 0,
              y: 0,
              width,
              height
            });

            const baseProgress = attempt * 22;
            const stepProgress = Math.round((pageNum / pdf.numPages) * 22);
            setProgress(Math.min(95, 15 + baseProgress + stepProgress));
          }

          const pdfBytes = await newPdf.save();
          const candidateBlob = new Blob([pdfBytes], { type: 'application/pdf' });

          if (!bestBlob || candidateBlob.size < bestBlob.size) {
            bestBlob = candidateBlob;
          }

          const fitsTarget = maxTargetBytes
            ? candidateBlob.size <= maxTargetBytes
            : candidateBlob.size < file.size;

          if (fitsTarget || currentScale <= 0.4) {
            break;
          }

          currentScale = Math.max(0.4, currentScale * 0.78);
          currentQuality = Math.max(0.18, currentQuality * 0.75);
        }

        const finalBlob = bestBlob && bestBlob.size < file.size ? bestBlob : bestBlob;

        setProgress(100);
        setResult({
          url: URL.createObjectURL(finalBlob),
          size: finalBlob.size,
          name: `snapshrink_${file.name}`
        });
      } else if (activeTool.engine === 'image-to-pdf') {
        const newPdf = await PDFDocument.create();
        let totalImageBytes = 0;

        for (let idx = 0; idx < sourceFiles.length; idx++) {
          const currentImg = sourceFiles[idx];
          const processedImg = await imageCompression(currentImg, {
            maxSizeMB: Math.max(0.1, (targetKB / sourceFiles.length) / 1024),
            maxWidthOrHeight: 1600,
            useWebWorker: true,
            initialQuality: quality
          });

          const imgBytes = new Uint8Array(await processedImg.arrayBuffer());
          totalImageBytes += currentImg.size;

          const isPng =
            processedImg.type === 'image/png' ||
            currentImg.name.toLowerCase().endsWith('.png');
          const embedded = isPng
            ? await newPdf.embedPng(imgBytes)
            : await newPdf.embedJpg(imgBytes);

          newPdf
            .addPage([embedded.width, embedded.height])
            .drawImage(embedded, {
              x: 0,
              y: 0,
              width: embedded.width,
              height: embedded.height
            });

          setProgress(20 + Math.round(((idx + 1) / sourceFiles.length) * 65));
        }

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const outputName =
          sourceFiles.length > 1 ? `${baseName}_combined.pdf` : `${baseName}.pdf`;

        setProgress(100);
        setResult({
          url: URL.createObjectURL(blob),
          size: blob.size,
          originalSize: totalImageBytes,
          name: outputName
        });
      } else if (activeTool.engine === 'pdf-to-jpg') {
        const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
        const pageItems = [];

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const { canvas } = await renderPdfPageToCanvas(pdf, pageNum, 1.5);
          const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', quality));
          const perPageEstimate = Math.max(1, Math.round(file.size / pdf.numPages));

          pageItems.push({
            name:
              pdf.numPages === 1
                ? `${baseName}_page1.jpg`
                : `${baseName}_page${pageNum}.jpg`,
            originalSize: perPageEstimate,
            size: blob.size,
            url: URL.createObjectURL(blob)
          });

          setProgress(15 + Math.round((pageNum / pdf.numPages) * 85));
        }

        if (pageItems.length === 1) {
          setProgress(100);
          setResult({
            url: pageItems[0].url,
            size: pageItems[0].size,
            name: pageItems[0].name
          });
        } else {
          setResults(pageItems);
        }
      } else {
        setError('Video/Audio browser compressor is launching soon—try any Image or PDF tool right now!');
      }
    } catch {
      setError('Could not process this file. Please double-check the format and try again.');
    } finally {
      setIsCompressing(false);
    }
  };

  const totalOriginalBytes = isMulti && files.length > 0
    ? files.reduce((sum, f) => sum + f.size, 0)
    : file?.size || 0;

  const totalOutputBytes = results.length > 0
    ? results.reduce((sum, item) => sum + item.size, 0)
    : result?.size || 0;

  const savedPercent =
    totalOriginalBytes > 0 && totalOutputBytes > 0
      ? Math.max(0, Math.round(((totalOriginalBytes - totalOutputBytes) / totalOriginalBytes) * 100))
      : 0;

  const singleOriginalBytes = result?.originalSize || file?.size || 0;
  const singleSavedPercent =
    singleOriginalBytes > 0 && result?.size
      ? Math.max(0, Math.round(((singleOriginalBytes - result.size) / singleOriginalBytes) * 100))
      : 0;

  return (
    <div className="w-full">
      {/* Centered Header */}
      <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 pt-6 sm:pt-8 pb-5 sm:pb-6">
        <span className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full border mb-3 ${theme.badge}`}>
          <CategoryIcon className="w-3.5 h-3.5 shrink-0" />
          {activeTool.category}
        </span>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {activeTool.title}
        </h1>
        <p className="text-xs sm:text-base text-slate-600 mt-2 sm:mt-2.5 max-w-2xl mx-auto">
          {activeTool.subtitle}
        </p>
      </div>

      {/* Centered Tool Card */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6">
        <div className="w-full bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl shadow-sm px-3.5 sm:px-8 py-5 sm:py-8">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              selectFile(e.dataTransfer.files);
            }}
            className={`w-full rounded-2xl border-2 border-dashed px-3.5 sm:px-8 py-8 sm:py-12 text-center transition-all ${
              isDragging
                ? 'border-slate-900 bg-slate-100 scale-[0.99]'
                : file
                  ? theme.ring
                  : 'border-slate-300 bg-slate-50/70 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            <input
              ref={fileInputRef}
              id="file-upload"
              type="file"
              multiple={isMulti}
              accept={activeTool.accept}
              onChange={(e) => {
                selectFile(e.target.files);
                e.target.value = '';
              }}
              className="hidden"
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center w-full min-w-0">
              {file ? (
                <>
                  {isMulti && previews.length > 1 ? (
                    <div className="flex flex-wrap justify-center gap-2 mb-3">
                      {previews.slice(0, 6).map((p, i) =>
                        p.url ? (
                          <img
                            key={i}
                            src={p.url}
                            alt={p.file.name}
                            className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-xl border border-slate-200 bg-white"
                          />
                        ) : (
                          <div
                            key={i}
                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl ${theme.iconBg} flex items-center justify-center`}
                          >
                            <FileCheck2 className="w-6 h-6" />
                          </div>
                        )
                      )}
                    </div>
                  ) : previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={file.name}
                      className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-2xl border border-slate-200 shadow-xs mb-3 bg-white"
                    />
                  ) : pdfPreview ? (
                    <div className="relative mb-3 flex flex-col items-center">
                      <img
                        src={pdfPreview.url}
                        alt={`${file.name} page 1 preview`}
                        className="w-20 h-28 sm:w-24 sm:h-32 object-cover rounded-xl border border-slate-200 shadow-xs bg-white"
                      />
                      <span className="mt-1.5 inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-700">
                        Page 1 of {pdfPreview.pages}
                      </span>
                    </div>
                  ) : (
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${theme.iconBg} flex items-center justify-center mb-3 shadow-xs`}>
                      <FileCheck2 className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                  )}

                  <p className="font-bold text-sm sm:text-lg text-slate-900 break-all max-w-full px-1">
                    {isMulti && files.length > 1
                      ? `${files.length} files selected (${file.name} + ${files.length - 1} more)`
                      : file.name}
                  </p>
                  <div className="mt-2.5 inline-flex flex-wrap items-center justify-center gap-2 bg-white border border-slate-200 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold text-slate-700 max-w-full">
                    <span>Original: {formatBytes(totalOriginalBytes)}</span>
                    <span className="text-slate-300">•</span>
                    <span className={`${theme.accentText} underline`}>Change file</span>
                  </div>
                </>
              ) : (
                <>
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${theme.iconBg} flex items-center justify-center mb-4 shadow-xs`}>
                    <Upload className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className={`px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition mb-3 ${theme.button}`}>
                    {isMulti ? 'Select Files or Drop Here' : 'Select File or Drop Here'}
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-500">
                    100% browser-based • Zero server uploads • Free to use
                  </p>
                </>
              )}
            </label>
          </div>

          {error && (
            <div className="mt-4 px-4 py-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium text-center">
              {error}
            </div>
          )}

          {pdfActionMode && files.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-100">
              <PdfToolsPanel mode={pdfActionMode} files={files} />
            </div>
          )}

          {file && !pdfActionMode && (
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-5">
              {(activeTool.engine === 'image' || activeTool.engine === 'multi-image') && (
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
                      Target Size Preset
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-700 shrink-0">
                      Max {targetKB} KB
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {[20, 50, 100, 200, 500].map((kb) => (
                      <button
                        key={kb}
                        type="button"
                        onClick={() => setTargetKB(kb)}
                        className={`px-2 py-2.5 rounded-xl text-xs font-mono font-bold border transition cursor-pointer ${
                          targetKB === kb
                            ? theme.pillActive
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {kb}KB
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-bold uppercase tracking-wider text-slate-500 text-[11px] sm:text-xs">
                    Compression Strength / Clarity
                  </span>
                  <span className={`font-mono font-bold shrink-0 ${theme.accentText}`}>
                    {Math.round(quality * 100)}% Clarity
                  </span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="0.95"
                  step="0.05"
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={handleProcess}
                disabled={isCompressing}
                className={`w-full font-extrabold px-4 sm:px-6 py-3.5 sm:py-4 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer disabled:opacity-50 ${theme.button}`}
              >
                {isCompressing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                    <span>Shrinking File... {progress}%</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 shrink-0" />
                    <span className="truncate">{activeTool.title} Now</span>
                  </>
                )}
              </button>
            </div>
          )}

          {result && file && (
            <div className="mt-6 bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-xs sm:text-base text-slate-900 break-all sm:truncate">
                      {result.name || 'Done! File Ready'}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono mt-1">
                      <span className="text-slate-500 line-through">
                        {formatBytes(singleOriginalBytes)}
                      </span>
                      <span className="text-slate-400">→</span>
                      <strong className="text-emerald-700 text-xs sm:text-sm">
                        {formatBytes(result.size)}
                      </strong>
                      {singleSavedPercent > 0 && (
                        <span className="bg-emerald-600 text-white px-2 py-0.5 rounded-md font-bold">
                          -{singleSavedPercent}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={handleResetWorkspace}
                    className="px-3.5 sm:px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition cursor-pointer shrink-0"
                  >
                    Reset
                  </button>
                  <a
                    href={result.url}
                    download={result.name}
                    className="flex-1 sm:flex-initial bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md transition whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    Download
                  </a>
                </div>
              </div>

              {activeTargetBytes && result.size > activeTargetBytes && (
                <div className="text-xs font-medium text-amber-900 bg-amber-100/90 border border-amber-300 rounded-xl px-3.5 py-2.5">
                  File size is {formatBytes(result.size)} (above the {formatBytes(activeTargetBytes)} target). Lower the clarity slider or dimensions to shrink it further.
                </div>
              )}
            </div>
          )}

          {results.length > 0 && (
            <div className="mt-6 bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-extrabold text-sm sm:text-base text-slate-900">
                  Done! {results.length} Processed {results.length === 1 ? 'File' : 'Files'} Ready
                </p>
                {totalOriginalBytes > 0 && (
                  <div className="text-xs font-mono text-slate-700 flex items-center gap-1.5">
                    <span>{formatBytes(totalOriginalBytes)}</span>
                    <span>→</span>
                    <strong className="text-emerald-700">{formatBytes(totalOutputBytes)}</strong>
                    {savedPercent > 0 && (
                      <span className="bg-emerald-600 text-white px-2 py-0.5 rounded font-bold">
                        -{savedPercent}%
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="divide-y divide-emerald-200/70">
                {results.map((item, idx) => {
                  const pct =
                    item.originalSize > 0
                      ? Math.max(0, Math.round(((item.originalSize - item.size) / item.originalSize) * 100))
                      : 0;

                  return (
                    <div
                      key={`${item.name}-${idx}`}
                      className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="text-xs font-mono min-w-0">
                        <p className="font-sans font-bold text-slate-900 break-all">{item.name}</p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span className="text-slate-500">{formatBytes(item.originalSize)}</span>
                          <span>→</span>
                          <strong className="text-emerald-700">{formatBytes(item.size)}</strong>
                          {pct > 0 && (
                            <span className="bg-emerald-600 text-white px-1.5 py-0.5 rounded font-bold">
                              -{pct}%
                            </span>
                          )}
                        </div>
                      </div>
                      <a
                        href={item.url}
                        download={item.name}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-1.5 shrink-0 transition w-full sm:w-auto"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        Download
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Centered Guide & FAQ Section */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 mt-7 sm:mt-8">
        <article className="w-full bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl shadow-sm px-4 sm:px-8 py-6 sm:py-9 space-y-7 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">
              How to Use {activeTool.title}
            </h2>
            <p>{activeTool.guide}</p>

            {activeTool.steps && (
              <ol className="mt-4 space-y-2 list-decimal list-inside text-slate-700 font-medium">
                {activeTool.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            )}
          </div>

          {activeTool.useCases && (
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-3">
                Recommended Portal & Exam Upload Specifications
              </h3>
              <div className="overflow-x-auto border border-slate-200 rounded-2xl w-full">
                <table className="w-full min-w-[440px] text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Portal / Use Case</th>
                      <th className="py-3 px-4">Target File Size</th>
                      <th className="py-3 px-4">Accepted Format</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeTool.useCases.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-4 font-semibold text-slate-800">{row.portal}</td>
                        <td className="py-3 px-4 font-mono text-emerald-700 font-bold whitespace-nowrap">
                          {row.recommendedSize}
                        </td>
                        <td className="py-3 px-4 text-slate-600">{row.format}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTool.faqs && (
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-3 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-orange-600 shrink-0" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-3">
                {activeTool.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <p className="font-bold text-slate-900">{faq.q}</p>
                    <p className="text-xs text-slate-600 mt-1">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}

function ToolRouteWrapper() {
  const { slug } = useParams();
  const matched = TOOLS_CONFIG.find((t) => t.slug === slug) || TOOLS_CONFIG[0];
  return <ToolWorkspace activeTool={matched} />;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

const totalToolsCount =
  typeof TOOLS_CONFIG !== 'undefined' && Array.isArray(TOOLS_CONFIG)
    ? TOOLS_CONFIG.length
    : Object.values(GROUPED_TOOLS || {}).reduce(
        (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
        0
      );

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-slate-50/60">
        {/* Responsive Single-Row Desktop Header + Mobile Quick Strip */}
        <header className="w-full bg-white/95 backdrop-blur-md border-b border-rose-200/70 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
            {/* Left: SnapShrink Logo + Desktop Tool Links */}
            <div className="flex items-center gap-6 lg:gap-10 min-w-0">
              <Link to="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-rose-200 via-amber-100 to-sky-200 border border-rose-300/80 flex items-center justify-center shadow-2xs transition-transform duration-200 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-4 h-4 sm:w-5 sm:h-5 text-rose-700"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 9V6a2 2 0 0 1 2-2h3M20 9V6a2 2 0 0 0-2-2h-3M4 15v3a2 2 0 0 0 2 2h3M20 15v3a2 2 0 0 1-2 2h-3"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 12h6M12 9v6"
                      stroke="#7c3aed"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 block leading-none">
                    Snap<span className="text-rose-600">Shrink</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-0.5 block">
                    Browser Suite
                  </span>
                </div>
              </Link>

              <nav
                aria-label="Primary Tools"
                className="hidden lg:flex items-center gap-6 text-xs font-bold text-slate-600"
              >
                <div className="flex items-center gap-5">
                  {QUICK_NAV_TOOLS.slice(0, 4).map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="px-2 py-1.5 rounded-lg hover:bg-rose-50/80 hover:text-rose-700 transition whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="pl-3 border-l border-rose-100">
                  <AllToolsDropdown />
                </div>
              </nav>
            </div>

            {/* Right: About & Contact */}
            <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
              <Link
                to="/about"
                className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-rose-50/80 hover:text-rose-700 transition whitespace-nowrap"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold text-rose-800 bg-rose-50/80 border border-rose-200/80 hover:bg-rose-100 transition whitespace-nowrap"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Compact Mobile & Tablet Quick-Tool Strip */}
          <nav
            aria-label="Mobile Quick Tools"
            className="flex lg:hidden items-center gap-2 sm:gap-3 max-w-6xl mx-auto px-3.5 sm:px-6 py-2.5 border-t border-rose-100 overflow-x-auto text-xs font-bold text-slate-600"
          >
            <div className="shrink-0">
              <AllToolsDropdown />
            </div>
            {QUICK_NAV_TOOLS.slice(0, 4).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-2.5 py-1 rounded-lg hover:bg-rose-50/80 hover:text-rose-700 transition whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="#all-tools"
              className="px-2.5 py-1 rounded-lg bg-violet-50/80 hover:bg-violet-100/80 text-violet-700 transition whitespace-nowrap shrink-0"
            >
              All {totalToolsCount} Tools
            </a>
          </nav>
        </header>

        {/* Centered Main Content */}
        <main className="flex-1 w-full pb-12 sm:pb-16">
          <Routes>
            <Route path="/" element={<ToolWorkspace activeTool={TOOLS_CONFIG[0]} />} />
            <Route path="/tool/:slug" element={<ToolRouteWrapper />} />
            <Route path="/about" element={<div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-8"><AboutPage /></div>} />
            <Route path="/privacy-policy" element={<div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-8"><PrivacyPolicyPage /></div>} />
            <Route path="/terms" element={<div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-8"><TermsPage /></div>} />
            <Route path="/contact" element={<div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-8"><ContactPage /></div>} />
          </Routes>

          {/* All Tools Directory */}
          <section id="all-tools" className="max-w-6xl mx-auto mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-slate-200 px-3.5 sm:px-6">
            <div className="mb-6 sm:mb-7 text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                All {totalToolsCount} Browser Compression & Converter Tools
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Pick a specialized tool for target file sizes, PDF page conversion, or quick format prep.
              </p>
            </div>

            <div className="space-y-8 sm:space-y-9">
              {Object.entries(GROUPED_TOOLS).map(([category, tools]) => {
                const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES['Image Tools'];
                const CatIcon = theme.Icon;

                return (
                  <div key={category}>
                    <div className="flex items-center gap-2 mb-3 sm:mb-3.5">
                      <span className={`p-1.5 rounded-lg shrink-0 ${theme.iconBg}`}>
                        <CatIcon className="w-4 h-4" />
                      </span>
                      <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                        {category}
                      </h3>
                      <span className="text-xs font-mono font-bold text-slate-400">
                        ({tools.length})
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
                      {tools.map((tool) => (
                        <Link
                          key={tool.slug}
                          to={`/tool/${tool.slug}`}
                          className={`group bg-white border border-slate-200 ${theme.borderHover} rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 shadow-xs hover:shadow-md transition min-w-0`}
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-slate-900 truncate">
                              {tool.title}
                            </p>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                              {tool.subtitle}
                            </p>
                          </div>
                          <ArrowRight className={`w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition shrink-0 ${theme.accentText}`} />
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>

        {/* Centered Footer */}
        <footer className="w-full bg-white border-t border-slate-200 py-7 sm:py-9 text-xs text-slate-500">
          <div className="max-w-6xl mx-auto px-3.5 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="text-center md:text-left">
              <p className="font-extrabold text-xs sm:text-sm text-slate-900">
                SnapShrink — Free Browser File Compression & Conversion
              </p>
              <p className="mt-1">
                Processed locally inside your browser so your files stay on your device.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 font-bold text-slate-700">
              {FOOTER_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className="hover:text-rose-700 transition whitespace-nowrap">
                  {link.label}
                </Link>
              ))}
            </div>

            <p className="text-xs text-slate-500">
  Developed by{" "}
  <a
    href="https://isha-portfolio-three.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="underline hover:text-slate-700"
  >
    Isha Wadhawan
  </a>
</p>
          </div>
        </footer>
        
      </div>
    </BrowserRouter>
  );
}