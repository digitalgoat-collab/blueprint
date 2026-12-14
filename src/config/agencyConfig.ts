/**
 * Single centralized configuration for THE DIGITAL GOAT.
 *
 * Edit `whatsappNumber` below to connect every "BOOK YOUR FREE PROJECT STRATEGY DISCUSSION"
 * button across the entire e-book to your live WhatsApp Business number.
 *
 * Format: Country code + 10-digit mobile number with NO "+" sign, spaces, or dashes.
 * Example for India: '919XXXXXXXXX'
 */
export const AGENCY_CONFIG = {
  agencyName: 'THE DIGITAL GOAT',
  publicationTitle: 'THE REAL ESTATE BUYER BLUEPRINT',
  publicationSubtitle: 'How to Attract, Identify & Convert the Right Buyers for Your Property.',
  targetRegion: 'Tamil Nadu, India',
  editionLabel: 'First Edition · Real Estate Performance Playbook',

  // =========================================================================
  // EDITABLE WHATSAPP CONFIGURATION (Single Source of Truth)
  // Leave empty ('') until you enter your agency's official WhatsApp number.
  // =========================================================================
  whatsappNumber: '',

  whatsappPrefillMessage:
    'Hello THE DIGITAL GOAT team, I just finished reading THE REAL ESTATE BUYER BLUEPRINT and would like to book my Free Project Strategy Discussion for the GOAT Starter Package (₹6,499/month).',

  starterPackage: {
    name: 'GOAT STARTER PACKAGE',
    priceDisplay: '₹6,499',
    billingCycle: '/ MONTH',
    adSpendNote: 'Ad spend is separate.',
    ctaLabel: 'BOOK YOUR FREE PROJECT STRATEGY DISCUSSION',
    deliverables: [
      'Meta Ads Campaign Setup & Management',
      'Buyer Audience Research',
      '10 Ad Posters',
      '3 Video Edits',
      'Daily Campaign Monitoring & Optimization',
      'Performance Reports',
      'WhatsApp Support',
    ],
  },
} as const;

const STORAGE_WHATSAPP_KEY = 'tdg_blueprint_custom_whatsapp_v1';

/**
 * Returns the active WhatsApp number, checking the centralized AGENCY_CONFIG first
 * and falling back to an optional browser-stored preview number set in the WhatsApp setup drawer.
 */
export function getConfiguredWhatsAppNumber(): string {
  const fromConfig = AGENCY_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (fromConfig.length >= 10) {
    return fromConfig;
  }
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(STORAGE_WHATSAPP_KEY) ?? '';
    return saved.replace(/[^\d]/g, '');
  }
  return '';
}

export function savePreviewWhatsAppNumber(rawNumber: string): string {
  const cleaned = rawNumber.replace(/[^\d]/g, '');
  if (typeof window !== 'undefined') {
    if (cleaned) {
      window.localStorage.setItem(STORAGE_WHATSAPP_KEY, cleaned);
    } else {
      window.localStorage.removeItem(STORAGE_WHATSAPP_KEY);
    }
  }
  return cleaned;
}

export function buildWhatsAppUrl(phoneDigits: string, customMessage?: string): string {
  const cleaned = phoneDigits.replace(/[^\d]/g, '');
  const message = customMessage?.trim() || AGENCY_CONFIG.whatsappPrefillMessage;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
