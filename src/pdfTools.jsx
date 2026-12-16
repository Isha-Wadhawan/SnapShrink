import { PDFDocument } from "pdf-lib";

/**
 * Helper to trigger a browser download from Uint8Array bytes
 */
export function downloadPdfBytes(bytes, filename = "output.pdf") {
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * 1. MERGE MULTIPLE PDFs
 * @param {File[]} pdfFiles - Ordered array of PDF File objects
 * @returns {Promise<Uint8Array>}
 */
export async function mergePdfs(pdfFiles) {
  const mergedPdf = await PDFDocument.create();

  for (const file of pdfFiles) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return await mergedPdf.save();
}

/**
 * 2. REORDER (OR DELETE) PAGES IN A SINGLE PDF
 * @param {File} pdfFile - Original PDF File
 * @param {number[]} newPageOrder - 0-based page indices in desired order (e.g., [2, 0, 1])
 * @returns {Promise<Uint8Array>}
 */
export async function reorderPdfPages(pdfFile, newPageOrder) {
  const arrayBuffer = await pdfFile.arrayBuffer();
  const srcPdf = await PDFDocument.load(arrayBuffer);
  const newPdf = await PDFDocument.create();

  const copiedPages = await newPdf.copyPages(srcPdf, newPageOrder);
  copiedPages.forEach((page) => newPdf.addPage(page));

  return await newPdf.save();
}

/**
 * 3. SPLIT PDF BY PAGE RANGES
 * Example range string: "1-3, 5, 7-9" -> returns one PDF per comma-separated group
 * @param {File} pdfFile
 * @param {string} rangeString - 1-based page ranges
 * @returns {Promise<{ name: string, bytes: Uint8Array }[]>}
 */
export async function splitPdfByRanges(pdfFile, rangeString) {
  const arrayBuffer = await pdfFile.arrayBuffer();
  const srcPdf = await PDFDocument.load(arrayBuffer);
  const totalPages = srcPdf.getPageCount();
  const baseName = pdfFile.name.replace(/\.pdf$/i, "");

  const groups = rangeString
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (groups.length === 0) {
    throw new Error("Enter at least one valid page or range (e.g., 1-3, 5).");
  }

  const outputs = [];

  for (let i = 0; i < groups.length; i++) {
    const group = groups[i];
    const indices = [];

    if (group.includes("-")) {
      const [startStr, endStr] = group.split("-");
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);

      if (isNaN(start) || isNaN(end) || start < 1 || end > totalPages || start > end) {
        throw new Error(`Invalid range "${group}". PDF has ${totalPages} pages.`);
      }
      for (let p = start; p <= end; p++) indices.push(p - 1);
    } else {
      const pageNum = parseInt(group, 10);
      if (isNaN(pageNum) || pageNum < 1 || pageNum > totalPages) {
        throw new Error(`Invalid page "${group}". PDF has ${totalPages} pages.`);
      }
      indices.push(pageNum - 1);
    }

    const partPdf = await PDFDocument.create();
    const copied = await partPdf.copyPages(srcPdf, indices);
    copied.forEach((page) => partPdf.addPage(page));

    outputs.push({
      name: `${baseName}_part_${i + 1}_(${group}).pdf`,
      bytes: await partPdf.save(),
    });
  }

  return outputs;
}