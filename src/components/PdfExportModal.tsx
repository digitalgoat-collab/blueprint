import { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import {
  buildStandaloneOfflineHtml,
  OFFLINE_EXPORT_FILENAME,
  preloadEmbeddedImages,
  type EmbeddedImagesMap,
} from '../utils/exportBlueprintHtml';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PdfExportModal({ isOpen, onClose }: PdfExportModalProps) {
  const [embeddedImages, setEmbeddedImages] = useState<EmbeddedImagesMap>({});
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Pre-load local editorial assets as base64 data URIs when the modal opens so
  // clicking "Download Offline Print-Ready File (.HTML)" executes synchronously
  // with direct user gesture activation and embeds every image cleanly offline.
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setStatusMessage('');
    setErrorMessage('');

    preloadEmbeddedImages()
      .then((map) => {
        if (active) setEmbeddedImages(map);
      })
      .catch(() => {
        // Offline HTML falls back gracefully to inline vector graphics
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  /**
   * Executes window.print() synchronously inside the click handler to preserve
   * browser user-gesture activation across Chrome on Mac & Windows.
   * All navigation, buttons, and modals are hidden via @media print while
   * PrintFullBookView renders the complete 10-chapter A4 publication.
   */
  const handlePrintPdf = () => {
    setErrorMessage('');
    try {
      if (typeof window === 'undefined' || typeof window.print !== 'function') {
        setErrorMessage(
          'Your browser environment does not support direct printing. Please use the offline HTML download below and open it in Chrome to Save as PDF.'
        );
        return;
      }

      const handleAfterPrint = () => {
        window.removeEventListener('afterprint', handleAfterPrint);
        onClose();
      };
      window.addEventListener('afterprint', handleAfterPrint);

      // Call synchronously directly from user click (no setTimeout)
      window.print();
      setStatusMessage('Print dialog opened. Choose “Save as PDF” as your destination.');
    } catch {
      setErrorMessage(
        'Could not open the print dialog automatically. Press Ctrl+P (Windows) or Cmd+P (Mac), or download the offline HTML file below.'
      );
    }
  };

  /**
   * Builds and triggers a direct download of the complete standalone offline HTML file
   * using Blob + URL.createObjectURL() with deferred revocation so Chrome Mac & Windows
   * finish writing the file reliably.
   */
  const handleDownloadOfflineEdition = () => {
    setErrorMessage('');
    try {
      const html = buildStandaloneOfflineHtml(embeddedImages);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);

      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = OFFLINE_EXPORT_FILENAME;
      anchor.rel = 'noopener';
      anchor.style.display = 'none';

      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      // Defer revoking the Blob URL so the browser download stream completes safely
      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 60_000);

      setStatusMessage(`Downloaded ${OFFLINE_EXPORT_FILENAME} — open anytime offline or print to PDF.`);
    } catch {
      setErrorMessage(
        'Unable to trigger file download in this browser window. Please check your browser download permissions and try again.'
      );
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md border border-[#111111] bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-[#E5E5E5] bg-[#111111] px-6 py-5 text-white">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E50914]">
              Complete 10-Chapter Edition
            </p>
            <h2 id="pdf-modal-title" className="mt-1 font-display text-xl font-extrabold">
              Download as PDF
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download dialog"
            className="p-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm leading-relaxed text-[#444444]">
            Export the full <strong>{AGENCY_CONFIG.publicationTitle}</strong> — including all 10 chapters, diagrams, comparison tables, scripts, checklists, the 7-day action plan, and the GOAT Starter Package.
          </p>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="w-full flex items-center justify-center gap-2.5 bg-[#E50914] px-5 py-3.5 text-xs font-display font-extrabold tracking-wide text-white hover:bg-[#C20710] transition-colors min-h-[48px] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>PRINT / SAVE COMPLETE E-BOOK AS PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadOfflineEdition}
            className="w-full flex items-center justify-center gap-2.5 border border-[#111111] bg-white px-5 py-3.5 text-xs font-display font-bold tracking-wide text-[#111111] hover:bg-[#F5F5F5] transition-colors min-h-[48px] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>DOWNLOAD OFFLINE PRINT-READY FILE (.HTML)</span>
          </button>

          {statusMessage && (
            <div
              role="status"
              className="flex items-start gap-2 border border-[#111111] bg-[#F8F8F8] px-3.5 py-2.5 text-xs text-[#111111]"
            >
              <Check className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="border border-[#E50914] bg-[#FFF5F5] px-3.5 py-2.5 text-xs font-medium text-[#111111]"
            >
              {errorMessage}
            </div>
          )}

          <p className="font-mono text-[11px] text-[#666666] leading-relaxed">
            Tip: In Chrome’s print window, choose “Save as PDF” and enable “Background graphics” for crisp red &amp; black agency formatting.
          </p>
        </div>
      </div>
    </div>
  );
}
