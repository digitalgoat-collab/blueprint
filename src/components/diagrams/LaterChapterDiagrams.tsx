import { useState } from 'react';
import { Check, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { SEVEN_DAY_PLAN } from '../../data/chapters';

/**
 * Chapter 5: Real Tamil Nadu Lead Qualification Examples + Interactive 5-Question Qualifier
 */
const QUALIFICATION_EXAMPLES = [
  {
    name: 'Karthik Subramanian',
    location: 'OMR / Padur, Chennai · IT Project Manager',
    grade: 'Grade A · Hot Buyer',
    gradeTone: 'hot' as const,
    answers: [
      { q: 'Purpose', a: 'Own family home construction within 1 year' },
      { q: 'Location & Fit', a: 'Specifically comparing Padur & Kelambakkam (1,200–1,500 sq.ft.)' },
      { q: 'Timeline', a: 'Wants to register within 30–45 days before school admission' },
      { q: 'Budget & Funding', a: '₹38L–₹45L budget; ₹12L savings + pre-approved HDFC loan' },
      { q: 'Decision Authority', a: 'Will visit this Saturday 10:30 AM with wife and father' },
    ],
    verdict: 'Assign to Senior Manager immediately. Send DTCP/RERA approval copy + Maps pin today and confirm Saturday family visit slot.',
  },
  {
    name: 'Meenakshi Sundaram',
    location: 'Saravanampatti, Coimbatore · Textile Business Owner',
    grade: 'Grade B · Warm Nurture',
    gradeTone: 'warm' as const,
    answers: [
      { q: 'Purpose', a: 'Long-term investment plot for daughter’s future' },
      { q: 'Location & Fit', a: 'Likes Saravanampatti–Annur belt; open to 1,200 sq.ft.' },
      { q: 'Timeline', a: '4–5 months (waiting for seasonal business receivable settlement)' },
      { q: 'Budget & Funding', a: '₹22L–₹26L self-funded (no bank loan needed)' },
      { q: 'Decision Authority', a: 'Joint decision with husband once funds mature' },
    ],
    verdict: 'Do NOT pressure weekly. Place in Grade B WhatsApp broadcast; share road/arch progress updates every 10 days to stay #1 when cash lands.',
  },
  {
    name: 'Praveen Kumar',
    location: 'Trichy Bypass Inquiry · Casual Browser',
    grade: 'Grade C · Cold / Unqualified',
    gradeTone: 'cold' as const,
    answers: [
      { q: 'Purpose', a: '"Just checking plot rates for general knowledge"' },
      { q: 'Location & Fit', a: 'Thought plots were inside main city near bus stand' },
      { q: 'Timeline', a: 'No timeline ("Maybe next year or later")' },
      { q: 'Budget & Funding', a: 'Expected ₹5L total (project starts at ₹19L)' },
      { q: 'Decision Authority', a: 'Not ready to involve family or visit' },
    ],
    verdict: 'Thank politely, send basic brochure link once, and mark Grade C. Stop spending manual daily calling hours here.',
  },
];

export function QualificationExamplesAndSimulator() {
  const [purpose, setPurpose] = useState<'clear' | 'unsure'>('clear');
  const [locationFit, setLocationFit] = useState<'match' | 'mismatch'>('match');
  const [timeline, setTimeline] = useState<'30-60' | '3-6m' | 'none'>('30-60');
  const [budget, setBudget] = useState<'fit' | 'stretch' | 'low'>('fit');
  const [familyReady, setFamilyReady] = useState<'yes' | 'solo'>('yes');

  // Deterministic transparent scoring for sales teams
  const score =
    (purpose === 'clear' ? 1 : 0) +
    (locationFit === 'match' ? 2 : 0) +
    (timeline === '30-60' ? 2 : timeline === '3-6m' ? 1 : 0) +
    (budget === 'fit' ? 3 : budget === 'stretch' ? 1 : 0) +
    (familyReady === 'yes' ? 2 : 0);

  let tier: 'A' | 'B' | 'C' = 'C';
  let tierLabel = 'Grade C · Archive / Passive Nurture';
  let nextStep =
    'Polite close on call. Send a single digital brochure link, log Grade C, and keep your team focused on ready buyers.';

  if (budget !== 'low' && locationFit === 'match' && score >= 8) {
    tier = 'A';
    tierLabel = 'Grade A · High-Priority Ready Buyer';
    nextStep =
      'Book a confirmed weekend family site visit immediately. Send DTCP/RERA approval copy, exact Google Maps pin, and assign your Senior Sales Manager.';
  } else if (budget !== 'low' && score >= 4) {
    tier = 'B';
    tierLabel = 'Grade B · Warm Nurture Buyer';
    nextStep =
      'Do not chase daily. Add to your structured WhatsApp Broadcast and send 1 real site progress video or EMI update every 7–10 days.';
  }

  return (
    <div className="my-10 space-y-8 print-avoid-break">
      {/* Real-world Lead Qualification Examples */}
      <figure className="border border-[#E5E5E5] bg-white p-6 sm:p-8">
        <div className="border-b border-[#E5E5E5] pb-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
            Case Studies 5.1 · Tamil Nadu Call Evaluations
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
            Three Real Lead Qualification Examples
          </h3>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {QUALIFICATION_EXAMPLES.map((ex) => (
            <div
              key={ex.name}
              className={`border p-5 flex flex-col justify-between ${
                ex.gradeTone === 'hot'
                  ? 'border-[#111111] bg-white'
                  : 'border-[#E5E5E5] bg-[#F8F8F8]'
              }`}
            >
              <div>
                <div className="border-b border-[#E5E5E5] pb-3">
                  <p
                    className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                      ex.gradeTone === 'hot'
                        ? 'text-[#E50914]'
                        : ex.gradeTone === 'warm'
                          ? 'text-[#111111]'
                          : 'text-[#666666]'
                    }`}
                  >
                    {ex.grade}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-[#111111]">
                    {ex.name}
                  </h4>
                  <p className="text-xs text-[#666666]">{ex.location}</p>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  {ex.answers.map((row) => (
                    <div key={row.q}>
                      <dt className="font-mono text-[11px] uppercase text-[#666666]">{row.q}</dt>
                      <dd className="mt-0.5 text-[#222222] leading-relaxed">{row.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 border-t border-[#E5E5E5] pt-3.5">
                <p className="font-mono text-[11px] uppercase text-[#111111] font-semibold">
                  Sales Verdict
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#444444]">{ex.verdict}</p>
              </div>
            </div>
          ))}
        </div>
      </figure>

      {/* Interactive 5-Question Lead Qualifier Simulator */}
      <section
        aria-label="Interactive 5-Question Lead Qualifier"
        className="no-print border border-[#111111] bg-[#F8F8F8] p-6 sm:p-8"
      >
        <div className="border-b border-[#E5E5E5] pb-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
            Interactive Practice Tool
          </p>
          <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
            Live 5-Question Buyer Qualifier
          </h3>
          <p className="mt-1 text-sm text-[#555555]">
            Test a live prospect’s answers below to see their exact Priority Grade and recommended next step.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Q1 */}
          <div>
            <p className="font-mono text-xs text-[#111111] font-semibold mb-2">
              01. Purchase Purpose
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { val: 'clear', label: 'Home / Invest' },
                { val: 'unsure', label: 'Just Checking' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setPurpose(opt.val as 'clear' | 'unsure')}
                  className={`min-h-[40px] px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                    purpose === opt.val
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#DCDCDC] bg-white text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q2 */}
          <div>
            <p className="font-mono text-xs text-[#111111] font-semibold mb-2">
              02. Location & Size Fit
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { val: 'match', label: 'Fits Corridor' },
                { val: 'mismatch', label: 'Wrong Area' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setLocationFit(opt.val as 'match' | 'mismatch')}
                  className={`min-h-[40px] px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                    locationFit === opt.val
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#DCDCDC] bg-white text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div>
            <p className="font-mono text-xs text-[#111111] font-semibold mb-2">
              03. Buying Timeline
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { val: '30-60', label: '≤ 60 Days' },
                { val: '3-6m', label: '3–6 Mos' },
                { val: 'none', label: 'No Plan' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setTimeline(opt.val as '30-60' | '3-6m' | 'none')}
                  className={`min-h-[40px] px-2 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                    timeline === opt.val
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#DCDCDC] bg-white text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q4 */}
          <div>
            <p className="font-mono text-xs text-[#111111] font-semibold mb-2">
              04. Budget & Loan Readiness
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { val: 'fit', label: 'Matches' },
                { val: 'stretch', label: 'Stretch' },
                { val: 'low', label: 'Too Low' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setBudget(opt.val as 'fit' | 'stretch' | 'low')}
                  className={`min-h-[40px] px-2 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                    budget === opt.val
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#DCDCDC] bg-white text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q5 */}
          <div className="md:col-span-2">
            <p className="font-mono text-xs text-[#111111] font-semibold mb-2">
              05. Family Decision-Makers Ready to Visit?
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { val: 'yes', label: 'Decision-Makers Aligned' },
                { val: 'solo', label: 'Solo Researcher Only' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setFamilyReady(opt.val as 'yes' | 'solo')}
                  className={`min-h-[40px] px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                    familyReady === opt.val
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#DCDCDC] bg-white text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output Bar */}
        <div
          className={`mt-6 p-5 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
            tier === 'A'
              ? 'border-[#E50914] bg-[#111111] text-white'
              : 'border-[#E5E5E5] bg-white text-[#111111]'
          }`}
        >
          <div>
            <p
              className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                tier === 'A' ? 'text-[#E50914]' : 'text-[#555555]'
              }`}
            >
              Qualification Result · Score {score}/10
            </p>
            <h4 className="mt-1 font-display text-lg font-bold">{tierLabel}</h4>
            <p
              className={`mt-1.5 text-sm leading-relaxed ${
                tier === 'A' ? 'text-neutral-300' : 'text-[#444444]'
              }`}
            >
              {nextStep}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Chapter 6 Diagram: A / B / C Lead Priority Sorting Pipeline + 70/25/5 Time Allocation
 */
export function PriorityPipelineDiagram() {
  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="border-b border-[#E5E5E5] pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
          Diagram 6.1 · Daily Sales Time Allocation
        </p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
          The 70 / 25 / 5 Lead Priority Pipeline
        </h3>
      </div>

      {/* Horizontal Time Allocation Bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs font-mono text-[#555555] mb-2">
          <span>Sales Floor Daily Energy Split</span>
          <span className="tabular-nums">100% Structured Focus</span>
        </div>
        <div className="flex h-10 w-full overflow-hidden border border-[#111111] font-mono text-xs font-semibold tabular-nums">
          <div
            className="flex items-center justify-center bg-[#E50914] text-white px-2"
            style={{ width: '70%' }}
          >
            70% · Grade A Hot Buyers
          </div>
          <div
            className="flex items-center justify-center bg-[#111111] text-white px-2"
            style={{ width: '25%' }}
          >
            25% · New & B
          </div>
          <div
            className="flex items-center justify-center bg-[#EAEAEA] text-[#111111] px-1"
            style={{ width: '5%' }}
          >
            5%
          </div>
        </div>
      </div>

      {/* Sorting buckets */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-[#E50914] bg-white p-4">
          <p className="font-mono text-xs font-semibold text-[#E50914] tabular-nums">
            GRADE A · ~15–20% OF LEADS
          </p>
          <h4 className="mt-1 font-display text-base font-bold text-[#111111]">
            Site-Visit Priority List
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[#444444]">
            Direct Senior Manager calls, exact Maps pin, approval copies, and fixed weekend family appointment.
          </p>
        </div>
        <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-4">
          <p className="font-mono text-xs font-semibold text-[#111111] tabular-nums">
            GRADE B · ~30–35% OF LEADS
          </p>
          <h4 className="mt-1 font-display text-base font-bold text-[#111111]">
            Automated WhatsApp Nurture
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
            10-day site construction updates, bank loan tips, and new phase alerts until their 3–6 month timeline opens.
          </p>
        </div>
        <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-4">
          <p className="font-mono text-xs font-semibold text-[#666666] tabular-nums">
            GRADE C · ~45–50% OF LEADS
          </p>
          <h4 className="mt-1 font-display text-base font-bold text-[#111111]">
            Zero Manual Calling Queue
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
            Archived cleanly after logging mismatch reason. Saves 3+ wasted hours per telecaller every single day.
          </p>
        </div>
      </div>
    </figure>
  );
}

/**
 * Chapter 7 Diagram: Weak Generic Ad vs. Blueprint High-Intent Ad Anatomy
 */
export function AdAnatomyComparisonDiagram() {
  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="border-b border-[#E5E5E5] pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
          Diagram 7.1 · Creative Teardown
        </p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
          Why Generic Real Estate Posters Fail vs. The 4-Part Blueprint Ad
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Weak Ad */}
        <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#555555]">
              <XCircle className="h-4 w-4 text-[#666666]" />
              Weak Generic Ad (Attracts Junk Leads)
            </span>
          </div>

          <div className="mt-4 border border-dashed border-[#CCCCCC] bg-white p-5 space-y-3">
            <p className="font-display text-base font-bold text-[#666666]">
              "MEGA FESTIVAL OFFER! LUXURY PLOTS NEAR CITY! HURRY!"
            </p>
            <p className="text-xs text-[#666666] leading-relaxed">
              Best investment opportunity! Book your dream land today with free gold coin. Call now for special discount!
            </p>
            <div className="pt-2 border-t border-[#EEEEEE] text-xs font-mono text-[#777777]">
              CTA Button: Learn More
            </div>
          </div>

          <ul className="mt-4 space-y-1.5 text-xs text-[#555555]">
            <li>— No exact locality or driving landmark mentioned</li>
            <li>— Hides starting price, inviting ₹4L browsers to a ₹24L layout</li>
            <li>— Zero DTCP / CMDA / RERA approval credentials shown</li>
          </ul>
        </div>

        {/* High-Intent Blueprint Ad */}
        <div className="border border-[#111111] bg-white p-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#111111]">
              <CheckCircle2 className="h-4 w-4 text-[#E50914]" />
              Blueprint High-Intent Ad (Attracts Ready Buyers)
            </span>
          </div>

          <div className="mt-4 border border-[#111111] bg-[#111111] text-white p-5 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E50914]">
              01 · Locality Hook — 10 Mins from Saravanampatti IT Park
            </p>
            <p className="font-display text-lg font-extrabold leading-snug">
              DTCP & RERA Approved Villa Plots — Starting ₹24 Lakhs (1,200 Sq.Ft.)
            </p>
            <p className="text-xs text-neutral-300 leading-relaxed">
              03 · Legal Proof — Ready 33-ft blacktop roads, clear patta, sweet groundwater & 80% SBI / HDFC loan approval.
            </p>
            <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400">04 · Specific CTA</span>
              <span className="text-white font-semibold">Get Layout Map & Price Sheet →</span>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5 text-xs text-[#222222]">
            <li>+ Pre-qualifies exact budget & corridor before the user clicks</li>
            <li>+ Builds instant legal credibility with DTCP/RERA & bank loans</li>
            <li>+ Sets clear expectation for WhatsApp brochure & site visit</li>
          </ul>
        </div>
      </div>
    </figure>
  );
}

/**
 * Chapter 8 Diagram: End-to-End Meta Ads Buyer Acquisition System Architecture
 */
export function MetaSystemArchitectureDiagram() {
  const nodes = [
    {
      step: '01',
      title: 'Audience Layer',
      detail: 'Commuter & residential hubs (15–35 km) + 20% Video/Page Retargeting',
    },
    {
      step: '02',
      title: 'High-Intent Creative',
      detail: '10 Posters + 3 Real Site Videos with Landmark, Price & Approval Proof',
    },
    {
      step: '03',
      title: 'Higher-Intent Form',
      detail: 'Review slider ON + Mandatory Budget Bracket & Purchase Timeline questions',
    },
    {
      step: '04',
      title: '5-Min WhatsApp Kit',
      detail: 'Instant Fact Card, Google Maps Pin & 45s Site Walkthrough Video',
    },
    {
      step: '05',
      title: 'A/B/C Site Visit Loop',
      detail: '5-Question Call → Grade A Weekend Visit → Weekly Ad Optimization',
    },
  ];

  return (
    <figure className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8 print-avoid-break">
      <div className="border-b border-[#E5E5E5] pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
          Diagram 8.1 · System Architecture
        </p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#111111]">
          The 5-Stage Meta Ads Buyer Acquisition Engine
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {nodes.map((node, index) => (
          <div
            key={node.step}
            className={`p-4 border flex flex-col justify-between ${
              index === 4
                ? 'border-[#E50914] bg-[#111111] text-white'
                : 'border-[#E5E5E5] bg-[#F8F8F8] text-[#111111]'
            }`}
          >
            <div>
              <span
                className={`font-mono text-xs font-semibold tabular-nums ${
                  index === 4 ? 'text-[#E50914]' : 'text-[#E50914]'
                }`}
              >
                STEP {node.step}
              </span>
              <h4 className="mt-1.5 font-display text-sm font-bold leading-snug">
                {node.title}
              </h4>
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  index === 4 ? 'text-neutral-300' : 'text-[#555555]'
                }`}
              >
                {node.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs text-[#666666]">
        Every week, Grade A site-visit outcomes feed directly back into Step 02 to scale top-performing creatives and cut wasted spend.
      </figcaption>
    </figure>
  );
}

/**
 * Chapter 9 Interactive 7-Day Execution Tracker
 */
interface SevenDayTrackerProps {
  checkedIds: Record<string, boolean>;
  onToggle: (taskId: string) => void;
  onResetGroup: (taskIds: string[]) => void;
}

export function SevenDayInteractiveTracker({
  checkedIds,
  onToggle,
  onResetGroup,
}: SevenDayTrackerProps) {
  const allTaskIds = SEVEN_DAY_PLAN.flatMap((d) => d.tasks.map((t) => t.id));
  const completedTotal = allTaskIds.filter((id) => checkedIds[id]).length;
  const totalTasks = allTaskIds.length;
  const percent = Math.round((completedTotal / totalTasks) * 100);

  return (
    <section
      aria-label="7-Day Real Estate Owner Action Plan Tracker"
      className="my-10 border border-[#E5E5E5] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#E5E5E5] pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
            Interactive Execution Sprint
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#111111]">
            7-Day Real Estate Owner’s Implementation Tracker
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-semibold text-[#111111] tabular-nums">
            {completedTotal} / {totalTasks} tasks ({percent}%)
          </span>
          {completedTotal > 0 && (
            <button
              type="button"
              onClick={() => onResetGroup(allTaskIds)}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Plan
            </button>
          )}
        </div>
      </div>

      {/* Overall 7-day progress rail */}
      <div className="mt-4 h-1.5 w-full bg-[#EAEAEA] overflow-hidden">
        <div
          className="h-full bg-[#E50914] transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${percent / 100})` }}
        />
      </div>

      <div className="mt-6 space-y-5">
        {SEVEN_DAY_PLAN.map((dayItem) => {
          const dayCompleted = dayItem.tasks.filter((t) => checkedIds[t.id]).length;
          const isDayDone = dayCompleted === dayItem.tasks.length;
          return (
            <div
              key={dayItem.day}
              className={`border p-5 print-avoid-break transition-colors ${
                isDayDone ? 'border-[#111111] bg-[#FAFAFA]' : 'border-[#E5E5E5] bg-[#F8F8F8]'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E5E5] pb-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E50914] tabular-nums">
                    {dayItem.dayLabel}
                  </span>
                  <h4 className="font-display text-base font-bold text-[#111111]">
                    {dayItem.title}
                  </h4>
                </div>
                <span className="font-mono text-xs text-[#666666] tabular-nums">
                  {dayItem.duration} · {dayCompleted}/{dayItem.tasks.length} done
                </span>
              </div>

              <p className="mt-2.5 text-xs text-[#555555]">{dayItem.objective}</p>

              <ul className="mt-3.5 space-y-2.5">
                {dayItem.tasks.map((task) => {
                  const isChecked = Boolean(checkedIds[task.id]);
                  return (
                    <li key={task.id}>
                      <label className="flex items-start gap-3 cursor-pointer group min-h-[36px] py-0.5">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isChecked}
                          onClick={() => onToggle(task.id)}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914] ${
                            isChecked
                              ? 'border-[#E50914] bg-[#E50914] text-white'
                              : 'border-[#111111] bg-white text-transparent group-hover:border-[#E50914]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                        </button>
                        <span
                          className={`text-sm leading-snug ${
                            isChecked ? 'line-through text-[#666666]' : 'text-[#222222]'
                          }`}
                        >
                          {task.label}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
