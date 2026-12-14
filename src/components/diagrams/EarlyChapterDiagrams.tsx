import { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

/**
 * Chapter 1 Diagram: Cheap Lead Trap Funnel vs. Buyer-Intent Funnel
 */
export function LeadTrapComparisonDiagram() {
  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="border-b border-[#E5E5E5] pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
          Diagram 1.1 · Acquisition Economics
        </p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
          High-Volume Junk Leads vs. Buyer-Intent Acquisition Funnel
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left: Broken Cheap Lead Model */}
        <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <span className="font-display text-sm font-bold text-[#111111]">
              Conventional Cheap-Lead Model
            </span>
            <span className="font-mono text-xs text-[#666666] tabular-nums">₹50,000 Spend</span>
          </div>

          <div className="mt-5 space-y-3">
            {[
              { step: '01', label: 'Raw Clicks & Form Fills', value: '1,000 leads', width: '100%' },
              { step: '02', label: 'Answered Phone Calls', value: '310 calls', width: '58%' },
              { step: '03', label: 'Budget & Area Match', value: '40 relevant', width: '24%' },
              { step: '04', label: 'Completed Site Visits', value: '3 families', width: '10%' },
            ].map((row) => (
              <div key={row.step}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#333333]">
                    <span className="font-mono text-[#666666] mr-2">{row.step}</span>
                    {row.label}
                  </span>
                  <span className="font-mono font-semibold text-[#111111] tabular-nums">
                    {row.value}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-[#EAEAEA]">
                  <div className="h-full bg-[#777777]" style={{ width: row.width }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E5] pt-3.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#555555]">
              <XCircle className="h-4 w-4 text-[#666666]" />
              Result: Team Burnout
            </span>
            <span className="font-mono font-bold text-[#111111] tabular-nums">
              ₹16,667 / Site Visit
            </span>
          </div>
        </div>

        {/* Right: Buyer Blueprint Model */}
        <div className="border border-[#111111] bg-white p-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <span className="font-display text-sm font-bold text-[#111111]">
              The Buyer Blueprint Model
            </span>
            <span className="font-mono text-xs text-[#E50914] font-semibold tabular-nums">
              ₹50,000 Spend
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {[
              { step: '01', label: 'Price & Location Filtered Leads', value: '200 leads', width: '82%' },
              { step: '02', label: 'WhatsApp Brief + 15-Min Call', value: '148 reached', width: '68%' },
              { step: '03', label: 'Grade A & B Qualified Buyers', value: '96 relevant', width: '54%' },
              { step: '04', label: 'Completed Family Site Visits', value: '18 families', width: '38%' },
            ].map((row) => (
              <div key={row.step}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#111111]">
                    <span className="font-mono text-[#E50914] mr-2">{row.step}</span>
                    {row.label}
                  </span>
                  <span className="font-mono font-semibold text-[#111111] tabular-nums">
                    {row.value}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-[#F2F2F2]">
                  <div className="h-full bg-[#E50914]" style={{ width: row.width }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E5] pt-3.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
              <CheckCircle2 className="h-4 w-4 text-[#E50914]" />
              Result: 6x More Site Visits
            </span>
            <span className="font-mono font-bold text-[#E50914] tabular-nums">
              ₹2,778 / Site Visit
            </span>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-xs text-[#666666] leading-relaxed">
        Illustrative benchmark for DTCP residential plots (₹18L–₹28L) in Tamil Nadu growth corridors. Optimizing for buyer readiness cuts Cost Per Site Visit by up to 83%.
      </figcaption>
    </figure>
  );
}

/**
 * Chapter 2 Diagram: Buyer Trust vs. Decision Readiness Matrix
 */
export function BuyerPsychologyMatrixDiagram() {
  const quadrants = [
    {
      index: 'Q1',
      title: 'High Trust · High Readiness',
      outcome: 'Books Site Visit This Weekend',
      driver: 'Saw real site video, verified DTCP/RERA ID, budget aligns, family informed.',
      highlight: true,
    },
    {
      index: 'Q2',
      title: 'Low Trust · High Readiness',
      outcome: 'Buys From Your Competitor Instead',
      driver: 'Has funds and urgency today, but vague ads or missing approval details triggered doubt.',
      highlight: false,
    },
    {
      index: 'Q3',
      title: 'High Trust · Low Readiness',
      outcome: 'Warm Future Buyer (3–6 Months)',
      driver: 'Respects your brand; needs respectful monthly progress updates until loan/funds align.',
      highlight: false,
    },
    {
      index: 'Q4',
      title: 'Low Trust · Low Readiness',
      outcome: 'Silent Drop-Off / Unanswered Calls',
      driver: 'Clicked out of mild curiosity; ignores calls when approached with pushy sales pitches.',
      highlight: false,
    },
  ];

  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="border-b border-[#E5E5E5] pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
          Diagram 2.1 · Psychological Decision Matrix
        </p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
          How Trust & Readiness Determine Property Conversion
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {quadrants.map((q) => (
          <div
            key={q.index}
            className={`p-5 border ${
              q.highlight
                ? 'border-[#E50914] bg-[#111111] text-white'
                : 'border-[#E5E5E5] bg-[#F8F8F8] text-[#111111]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className={q.highlight ? 'text-[#E50914] font-semibold' : 'text-[#666666]'}>
                {q.index}
              </span>
              <span className={q.highlight ? 'text-neutral-300' : 'text-[#666666]'}>
                {q.title}
              </span>
            </div>
            <p
              className={`mt-2.5 font-display text-base font-bold ${
                q.highlight ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {q.outcome}
            </p>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                q.highlight ? 'text-neutral-300' : 'text-[#555555]'
              }`}
            >
              {q.driver}
            </p>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs text-[#666666]">
        Marketing cannot force a buyer’s financial timeline, but transparent legal and on-site proof immediately shifts high-readiness buyers from Q2 into Q1.
      </figcaption>
    </figure>
  );
}

/**
 * Chapter 3 Diagram: Interactive 5-Stage Real Estate Buyer Journey
 */
const JOURNEY_STAGES = [
  {
    step: '01',
    name: 'Latent Awareness',
    shortName: 'Awareness',
    channel: 'Instagram Reels / Facebook Feed',
    mindset: 'Scrolling after work. Knows they want a plot or bigger home someday, but is not actively calling builders yet.',
    killer: 'Cluttered discount posters with no location clarity or unbelievable prices that scream fake.',
    action: 'Stop the scroll with clean local landmarks, authentic site footage, and transparent starting price.',
  },
  {
    step: '02',
    name: 'Active Discovery',
    shortName: 'Discovery',
    channel: 'Meta Higher-Intent Lead Form',
    mindset: 'Comparing 3 to 5 corridors (e.g., Tambaram vs. Guduvanchery or Saravanampatti vs. Kalapatti) and checking budget fit.',
    killer: 'Asking only for Name + Phone without verifying budget or timeline, then calling 24 hours late.',
    action: 'Capture budget & timeline inside a Higher-Intent form and deliver a 1-page Fact Card on WhatsApp within 5 minutes.',
  },
  {
    step: '03',
    name: 'Trust Evaluation',
    shortName: 'Trust Check',
    channel: 'WhatsApp + Family Discussion',
    mindset: 'Sharing your brochure and Google Maps pin with spouse, parents, or friends. Silently verifying DTCP/RERA approvals.',
    killer: 'Endless "Sir, when will you come?" phone calls with zero legal proof, video tour, or cost breakdown.',
    action: 'Send a 45-second real site walkthrough video, approval ID, bank loan list, and conduct a calm 5-Question call.',
  },
  {
    step: '04',
    name: 'Physical Validation',
    shortName: 'Site Visit',
    channel: 'On-Site Family Inspection',
    mindset: 'Checking approach road width, groundwater/surroundings, Vaastu facing, exact plot corners, and developer professionalism.',
    killer: 'Unprepared site staff, missing approval files, or aggressive push to swipe a token cheque on the spot.',
    action: 'Host a structured 25-minute walkthrough with printed DTCP/RERA approvals and a written all-inclusive cost sheet.',
  },
  {
    step: '05',
    name: 'Commitment & Closure',
    shortName: 'Booking',
    channel: 'Legal Review & Registration',
    mindset: 'Verifying parent documents with their lawyer/banker and aligning token advance + registration schedule.',
    killer: 'Slow document sharing or surprise hidden charges introduced after the buyer verbally commits.',
    action: 'Hand over clean photocopy document set promptly, coordinate banker verification, and confirm milestone dates in writing.',
  },
];

export function InteractiveBuyerJourneyDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = JOURNEY_STAGES[activeIndex];

  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#E5E5E5] pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
            Diagram 3.1 · Interactive Buyer Journey
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
            The 5-Stage Property Buyer Journey Map
          </h3>
        </div>
        <span className="no-print text-xs text-[#666666]">
          Select a stage below to inspect playbook actions
        </span>
      </div>

      {/* Connected 5-stage stepper bar */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-2" role="tablist" aria-label="Buyer Journey Stages">
        {JOURNEY_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[56px] p-3 text-left border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914] ${
                isActive
                  ? 'border-[#E50914] bg-[#111111] text-white'
                  : 'border-[#E5E5E5] bg-[#F8F8F8] text-[#111111] hover:border-[#111111]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isActive ? 'text-[#E50914]' : 'text-[#666666]'
                  }`}
                >
                  {stage.step}
                </span>
                {idx < JOURNEY_STAGES.length - 1 && (
                  <ArrowRight
                    className={`hidden sm:block h-3.5 w-3.5 ${
                      isActive ? 'text-white' : 'text-[#999999]'
                    }`}
                  />
                )}
              </div>
              <div className="mt-1.5 font-display text-xs sm:text-sm font-bold leading-tight truncate">
                {stage.shortName}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Panel */}
      <div className="mt-5 border border-[#E5E5E5] bg-[#F8F8F8] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E5] pb-3">
          <h4 className="font-display text-base sm:text-lg font-bold text-[#111111]">
            Stage {current.step}: {current.name}
          </h4>
          <span className="font-mono text-xs text-[#666666]">
            Primary Touchpoint: {current.channel}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
              Buyer Mindset
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#222222]">{current.mindset}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
              What Kills the Deal
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#444444]">{current.killer}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#E50914]">
              Blueprint Action Required
            </p>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#111111]">
              {current.action}
            </p>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-xs text-[#666666]">
        Every touchpoint exists solely to advance the buyer safely from Stage N to Stage N+1.
      </figcaption>
    </figure>
  );
}

/**
 * Chapter 4 Diagram: Blind Calling vs Value-Led Cadence Visual
 */
export function FollowUpCadenceDiagram() {
  const milestones = [
    { day: 'Min 5', channel: 'WhatsApp', asset: 'Fact Card + Maps Pin' },
    { day: 'Min 15', channel: 'Call', asset: '5-Question Diagnosis' },
    { day: 'Day 2', channel: 'WhatsApp', asset: '45s Site Video' },
    { day: 'Day 6', channel: 'WhatsApp', asset: 'Cost & EMI Sheet' },
    { day: 'Day 12', channel: 'Call', asset: 'Weekend Visit Slot' },
    { day: 'Day 14', channel: 'WhatsApp', asset: 'Polite Close-Loop' },
  ];

  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="border-b border-[#E5E5E5] pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
          Diagram 4.1 · 14-Day Value-Led Cadence
        </p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
          Six High-Trust Touchpoints That Replace Daily Cold-Calling
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {milestones.map((m, idx) => (
          <div
            key={m.day}
            className="border border-[#E5E5E5] bg-[#F8F8F8] p-3.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="font-semibold text-[#E50914] tabular-nums">{m.day}</span>
              <span className="text-[#666666]">0{idx + 1}</span>
            </div>
            <div className="mt-3">
              <p className="font-mono text-[11px] uppercase text-[#555555]">{m.channel}</p>
              <p className="mt-0.5 font-display text-xs font-bold text-[#111111] leading-snug">
                {m.asset}
              </p>
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs text-[#666666]">
        Rule of Thumb: Never call twice in a row without sending one concrete visual proof item in between.
      </figcaption>
    </figure>
  );
}
