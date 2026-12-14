import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Settings2, X } from 'lucide-react';
import {
  AGENCY_CONFIG,
  buildWhatsAppUrl,
  getConfiguredWhatsAppNumber,
  savePreviewWhatsAppNumber,
} from '../config/agencyConfig';

interface WhatsAppBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WhatsAppBookingModal({ isOpen, onClose }: WhatsAppBookingModalProps) {
  const [projectName, setProjectName] = useState('');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('DTCP / CMDA Plots');
  const [activeNumber, setActiveNumber] = useState('');
  const [draftNumber, setDraftNumber] = useState('');
  const [showNumberConfig, setShowNumberConfig] = useState(false);
  const [numberError, setNumberError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const current = getConfiguredWhatsAppNumber();
      setActiveNumber(current);
      setDraftNumber(current);
      setShowNumberConfig(!current);
      setNumberError('');
      setCopied(false);
    }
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

  const customMessageParts = [
    'Hello THE DIGITAL GOAT team,',
    'I just read THE REAL ESTATE BUYER BLUEPRINT and would like to book my Free Project Strategy Discussion for the GOAT Starter Package (₹6,499/month).',
  ];
  if (projectName.trim()) {
    customMessageParts.push(`Project Name: ${projectName.trim()}`);
  }
  if (city.trim()) {
    customMessageParts.push(`Location / City: ${city.trim()}`);
  }
  if (propertyType) {
    customMessageParts.push(`Property Type: ${propertyType}`);
  }
  const finalMessage = customMessageParts.join('\n');

  const isHardcodedInConfig = AGENCY_CONFIG.whatsappNumber.replace(/[^\d]/g, '').length >= 10;
  const waHref = activeNumber.length >= 10 ? buildWhatsAppUrl(activeNumber, finalMessage) : '';

  const handleSavePreviewNumber = () => {
    const cleaned = draftNumber.replace(/[^\d]/g, '');
    if (cleaned.length < 10 || cleaned.length > 15) {
      setNumberError('Enter a valid WhatsApp number with country code (10–15 digits, e.g. 91 followed by 10 digits).');
      return;
    }
    const saved = savePreviewWhatsAppNumber(cleaned);
    setActiveNumber(saved);
    setNumberError('');
    setShowNumberConfig(false);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(finalMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg border border-[#111111] bg-white shadow-xl max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E5E5E5] bg-[#111111] px-6 py-5 text-white">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E50914]">
              {AGENCY_CONFIG.agencyName} · GOAT Starter Package
            </p>
            <h2 id="whatsapp-modal-title" className="mt-1 font-display text-xl font-extrabold">
              Book Your Free Project Strategy Discussion
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Quick Project Context Form */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wa-project" className="block font-mono text-xs text-[#111111] mb-1.5">
                Project / Company Name (Optional)
              </label>
              <input
                id="wa-project"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g., Sri Lakshmi Enclave"
                className="w-full border border-[#CCCCCC] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wa-city" className="block font-mono text-xs text-[#111111] mb-1.5">
                City / Corridor (Optional)
              </label>
              <input
                id="wa-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Coimbatore / OMR Chennai"
                className="w-full border border-[#CCCCCC] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <p className="block font-mono text-xs text-[#111111] mb-2">Property Category</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {['DTCP / CMDA Plots', 'Independent Villas', 'Apartments / Flats'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setPropertyType(type)}
                  className={`min-h-[40px] px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    propertyType === type
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E5E5E5] bg-[#F8F8F8] text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* WhatsApp Message Preview */}
          <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                WhatsApp Message Preview
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] hover:text-[#E50914] transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#E50914]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Text'}
              </button>
            </div>
            <p className="whitespace-pre-line text-xs leading-relaxed text-[#222222]">
              {finalMessage}
            </p>
          </div>

          {/* Single-setting WhatsApp Number Configuration */}
          {!isHardcodedInConfig && (
            <div className="border border-[#E5E5E5] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111]">
                  <Settings2 className="h-3.5 w-3.5 text-[#E50914]" />
                  WhatsApp Number Setting
                </span>
                {activeNumber && !showNumberConfig && (
                  <button
                    type="button"
                    onClick={() => setShowNumberConfig(true)}
                    className="text-xs font-medium text-[#E50914] hover:underline cursor-pointer"
                  >
                    Edit Number
                  </button>
                )}
              </div>

              {showNumberConfig ? (
                <div className="mt-3 space-y-2.5">
                  <p className="text-xs text-[#555555] leading-relaxed">
                    No default phone number is hardcoded. Enter your official WhatsApp number below (with country code, no spaces) to connect this CTA immediately, or set{' '}
                    <code className="font-mono text-[11px] bg-[#F3F3F3] px-1 py-0.5 text-[#111111]">
                      AGENCY_CONFIG.whatsappNumber
                    </code>{' '}
                    in <code className="font-mono text-[11px]">src/config/agencyConfig.ts</code>.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={draftNumber}
                      onChange={(e) => {
                        setDraftNumber(e.target.value);
                        setNumberError('');
                      }}
                      placeholder="e.g., 91XXXXXXXXXX"
                      aria-label="WhatsApp number with country code"
                      className="flex-1 border border-[#111111] px-3 py-2 text-sm font-mono text-[#111111] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSavePreviewNumber}
                      className="bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#333333] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Save Number
                    </button>
                  </div>
                  {numberError && (
                    <p className="text-xs font-medium text-[#E50914]">{numberError}</p>
                  )}
                </div>
              ) : (
                <p className="mt-2 font-mono text-xs text-[#555555] tabular-nums">
                  Connected destination: +{activeNumber}
                </p>
              )}
            </div>
          )}

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2 border-t border-[#E5E5E5]">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#E5E5E5] px-5 py-3 text-xs font-semibold text-[#333333] hover:border-[#111111] transition-colors cursor-pointer"
            >
              Cancel
            </button>

            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E50914] px-6 py-3 text-xs font-display font-extrabold tracking-wide text-white hover:bg-[#C20710] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>OPEN WHATSAPP CHAT</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleSavePreviewNumber}
                className="inline-flex items-center justify-center gap-2 bg-[#E50914] px-6 py-3 text-xs font-display font-extrabold tracking-wide text-white hover:bg-[#C20710] transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>CONNECT NUMBER TO CONTINUE</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
