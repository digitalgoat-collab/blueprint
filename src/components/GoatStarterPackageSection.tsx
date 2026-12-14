import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

interface GoatStarterPackageSectionProps {
  onBookStrategyClick: () => void;
  compact?: boolean;
}

export function GoatStarterPackageSection({
  onBookStrategyClick,
  compact = false,
}: GoatStarterPackageSectionProps) {
  const pkg = AGENCY_CONFIG.starterPackage;

  return (
    <section
      id="starter-package"
      aria-label="GOAT Starter Package"
      className={`${compact ? 'my-10' : 'my-16'} border border-[#111111] bg-white print-avoid-break`}
    >
      {/* Top Black Architectural Header Band */}
      <div className="bg-[#111111] text-white px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E50914]">
              {AGENCY_CONFIG.agencyName} · Real Estate Execution Partner
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {pkg.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-300">
              Complete Meta Ads buyer acquisition management, audience research, high-intent creative production, and daily campaign optimization tailored for Tamil Nadu property projects.
            </p>
          </div>

          <div className="border-t border-neutral-800 pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0 shrink-0">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
              Monthly Retainer
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums">
                {pkg.priceDisplay}
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#E50914]">
                {pkg.billingCycle}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-xs text-neutral-400">
              {pkg.adSpendNote}
            </p>
          </div>
        </div>
      </div>

      {/* Deliverables Grid + Single Focused Conversion Action */}
      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#E5E5E5] pb-4">
          <h3 className="font-display text-lg font-bold text-[#111111]">
            Everything Included Every Month
          </h3>
          <span className="font-mono text-xs text-[#666666] tabular-nums">
            07 Core Deliverables · Zero Hidden Fees
          </span>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {pkg.deliverables.map((item, idx) => (
            <li
              key={item}
              className="flex items-start gap-3.5 border border-[#E5E5E5] bg-[#F8F8F8] px-4 py-4"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#E50914] text-white">
                <Check className="h-3.5 w-3.5 stroke-[2.75]" />
              </span>
              <div className="flex-1">
                <span className="font-mono text-[11px] text-[#666666] tabular-nums mr-2">
                  0{idx + 1}
                </span>
                <span className="font-display text-sm sm:text-[15px] font-bold text-[#111111]">
                  {item}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Prominent CTA Block */}
        <div className="mt-8 border-t border-[#E5E5E5] pt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-lg">
            <p className="font-display text-base sm:text-lg font-bold text-[#111111]">
              Ready to build a predictable flow of qualified property buyers?
            </p>
            <p className="mt-1 text-sm text-[#555555]">
              Book a free 20-minute strategy discussion on WhatsApp to review your project location, buyer profile, and 30-day Meta Ads roadmap.
            </p>
          </div>

          <button
            type="button"
            onClick={onBookStrategyClick}
            className="no-print inline-flex items-center justify-center gap-2.5 bg-[#E50914] px-7 py-4 text-xs sm:text-sm font-display font-extrabold tracking-wide text-white hover:bg-[#C20710] transition-colors min-h-[52px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] shrink-0"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{pkg.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </button>
        </div>

        <p className="mt-4 text-xs text-[#666666] font-mono">
          Note: {pkg.adSpendNote} Media budget is paid directly to your own Meta Ads account for 100% billing transparency.
        </p>
      </div>
    </section>
  );
}
