import { AGENCY_CONFIG } from '../config/agencyConfig';
import { CHAPTERS, EDITORIAL_IMAGES, SEVEN_DAY_PLAN } from '../data/chapters';
import type { ChapterDiagramId } from '../data/types';

function PrintChapterDiagram({ diagramId }: { diagramId: ChapterDiagramId }) {
  switch (diagramId) {
    case 'lead-trap-comparison':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 1.1 · Acquisition Economics
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            High-Volume Junk Leads vs. Buyer-Intent Acquisition Funnel (₹50,000 Spend)
          </p>
          <div className="mt-3 grid grid-cols-2 gap-4 text-xs">
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-display font-bold text-[#111111] border-b border-[#E5E5E5] pb-1.5">
                Conventional Cheap-Lead Model
              </p>
              <div className="mt-2.5 space-y-2">
                {[
                  { label: '01 Raw Clicks & Form Fills', val: '1,000 leads', w: '100%' },
                  { label: '02 Answered Phone Calls', val: '310 calls', w: '58%' },
                  { label: '03 Budget & Area Match', val: '40 relevant', w: '24%' },
                  { label: '04 Completed Site Visits', val: '3 families', w: '10%' },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between text-[11px]">
                      <span>{r.label}</span>
                      <strong className="font-mono">{r.val}</strong>
                    </div>
                    <div className="mt-1 h-2 w-full bg-[#E5E5E5]">
                      <div className="h-full bg-[#777777]" style={{ width: r.w }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 pt-2 border-t border-[#E5E5E5] flex justify-between text-[11px] font-mono">
                <span>Result: Team Burnout</span>
                <strong>₹16,667 / Visit</strong>
              </p>
            </div>
            <div className="border border-[#111111] bg-white p-3">
              <p className="font-display font-bold text-[#111111] border-b border-[#E5E5E5] pb-1.5">
                The Buyer Blueprint Model
              </p>
              <div className="mt-2.5 space-y-2">
                {[
                  { label: '01 Price & Location Filtered', val: '200 leads', w: '82%' },
                  { label: '02 WhatsApp + 15-Min Call', val: '148 reached', w: '68%' },
                  { label: '03 Grade A & B Qualified', val: '96 relevant', w: '54%' },
                  { label: '04 Completed Site Visits', val: '18 families', w: '38%' },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between text-[11px]">
                      <span>{r.label}</span>
                      <strong className="font-mono">{r.val}</strong>
                    </div>
                    <div className="mt-1 h-2 w-full bg-[#F2F2F2]">
                      <div className="h-full bg-[#E50914]" style={{ width: r.w }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 pt-2 border-t border-[#E5E5E5] flex justify-between text-[11px] font-mono">
                <span className="font-semibold">Result: 6x More Site Visits</span>
                <strong className="text-[#E50914]">₹2,778 / Visit</strong>
              </p>
            </div>
          </div>
        </figure>
      );

    case 'buyer-psychology-matrix':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 2.1 · Psychological Decision Matrix
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            How Trust & Readiness Determine Property Conversion
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div className="border border-[#E50914] bg-[#111111] text-white p-3">
              <p className="font-mono text-[10px] text-[#E50914] font-semibold">Q1 · High Trust · High Readiness</p>
              <p className="mt-1 font-display font-bold">Books Site Visit This Weekend</p>
              <p className="mt-1 text-[11px] text-neutral-300">Saw real site video, verified DTCP/RERA ID, budget aligns, family informed.</p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-mono text-[10px] text-[#666666]">Q2 · Low Trust · High Readiness</p>
              <p className="mt-1 font-display font-bold text-[#111111]">Buys From Your Competitor Instead</p>
              <p className="mt-1 text-[11px] text-[#555555]">Has funds and urgency today, but vague ads or missing approval details triggered doubt.</p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-mono text-[10px] text-[#666666]">Q3 · High Trust · Low Readiness</p>
              <p className="mt-1 font-display font-bold text-[#111111]">Warm Future Buyer (3–6 Months)</p>
              <p className="mt-1 text-[11px] text-[#555555]">Respects your brand; needs respectful monthly progress updates until funds align.</p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-mono text-[10px] text-[#666666]">Q4 · Low Trust · Low Readiness</p>
              <p className="mt-1 font-display font-bold text-[#111111]">Silent Drop-Off / Unanswered Calls</p>
              <p className="mt-1 text-[11px] text-[#555555]">Clicked out of mild curiosity; ignores calls when approached with pushy sales pitches.</p>
            </div>
          </div>
        </figure>
      );

    case 'buyer-journey-interactive':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 3.1 · 5-Stage Property Buyer Journey Map
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            Complete Stage-by-Stage Mindset, Deal-Killers & Blueprint Actions
          </p>
          <table className="mt-3 w-full border-collapse border border-[#E5E5E5] text-[11px]">
            <thead>
              <tr className="bg-[#111111] text-white">
                <th className="p-2 text-left font-bold">Stage</th>
                <th className="p-2 text-left font-bold">Buyer Mindset</th>
                <th className="p-2 text-left font-bold">What Kills the Deal</th>
                <th className="p-2 text-left font-bold">Blueprint Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              <tr>
                <td className="p-2 font-bold text-[#111111]"><span className="text-[#E50914] font-mono">01</span> Awareness</td>
                <td className="p-2">Scrolling Instagram/Facebook after work; latent interest.</td>
                <td className="p-2">Cluttered discount posters with no location clarity.</td>
                <td className="p-2 font-medium">Lead with landmark, real site video & transparent starting price.</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="p-2 font-bold text-[#111111]"><span className="text-[#E50914] font-mono">02</span> Discovery</td>
                <td className="p-2">Comparing 3–5 corridors and evaluating budget fit.</td>
                <td className="p-2">Name+Phone-only forms and calling 24 hours late.</td>
                <td className="p-2 font-medium">Use Higher-Intent form & send WhatsApp Fact Card in 5 mins.</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-[#111111]"><span className="text-[#E50914] font-mono">03</span> Trust Check</td>
                <td className="p-2">Sharing brochure & Maps pin inside family WhatsApp group.</td>
                <td className="p-2">Pushy calls with zero approval proof or cost sheet.</td>
                <td className="p-2 font-medium">Send 45s site video, DTCP/RERA ID & run 5-Question call.</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="p-2 font-bold text-[#111111]"><span className="text-[#E50914] font-mono">04</span> Site Visit</td>
                <td className="p-2">Checking approach road, water, Vaastu, and builder credibility.</td>
                <td className="p-2">Unprepared staff, missing legal copies, or pressure tactics.</td>
                <td className="p-2 font-medium">25-min walkthrough with printed approval file & written cost sheet.</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-[#111111]"><span className="text-[#E50914] font-mono">05</span> Booking</td>
                <td className="p-2">Lawyer/banker document check & token advance alignment.</td>
                <td className="p-2">Slow document handover or surprise hidden charges.</td>
                <td className="p-2 font-medium">Share clean document set promptly & confirm milestones in writing.</td>
              </tr>
            </tbody>
          </table>
        </figure>
      );

    case 'followup-cadence':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 4.1 · 14-Day Value-Led Cadence
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            Six High-Trust Touchpoints That Replace Daily Cold-Calling
          </p>
          <div className="mt-3 grid grid-cols-6 gap-2 text-[11px]">
            {[
              { day: 'Min 5', ch: 'WhatsApp', asset: 'Fact Card + Maps Pin' },
              { day: 'Min 15', ch: 'Call', asset: '5-Question Diagnosis' },
              { day: 'Day 2', ch: 'WhatsApp', asset: '45s Site Video' },
              { day: 'Day 6', ch: 'WhatsApp', asset: 'Cost & EMI Sheet' },
              { day: 'Day 12', ch: 'Call', asset: 'Weekend Visit Slot' },
              { day: 'Day 14', ch: 'WhatsApp', asset: 'Polite Close-Loop' },
            ].map((m, i) => (
              <div key={m.day} className="border border-[#E5E5E5] bg-[#F8F8F8] p-2">
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="font-bold text-[#E50914]">{m.day}</span>
                  <span className="text-[#666666]">0{i + 1}</span>
                </div>
                <p className="mt-1.5 font-mono text-[9px] uppercase text-[#555555]">{m.ch}</p>
                <p className="font-display text-[11px] font-bold text-[#111111] leading-tight">
                  {m.asset}
                </p>
              </div>
            ))}
          </div>
        </figure>
      );

    case 'qualification-examples':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Case Studies 5.1 · Tamil Nadu Lead Qualification Examples
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            Applying the 5-Question Framework to Real Inquiries
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
            <div className="border border-[#111111] bg-white p-3">
              <p className="font-mono text-[10px] font-bold text-[#E50914]">GRADE A · HOT BUYER</p>
              <p className="mt-0.5 font-display text-xs font-bold text-[#111111]">Karthik Subramanian</p>
              <p className="text-[10px] text-[#666666]">OMR / Padur, Chennai · IT Manager</p>
              <ul className="mt-2 space-y-1 text-[#222222]">
                <li><strong>Purpose:</strong> Own family home construction</li>
                <li><strong>Fit:</strong> Padur/Kelambakkam (1,200–1,500 sq.ft.)</li>
                <li><strong>Timeline:</strong> 30–45 days</li>
                <li><strong>Budget:</strong> ₹38L–₹45L (Pre-approved HDFC loan)</li>
                <li><strong>Family:</strong> Visiting Saturday with wife & father</li>
              </ul>
              <p className="mt-2 pt-2 border-t border-[#E5E5E5] font-medium text-[#111111]">
                Verdict: Assign Senior Manager & confirm Saturday slot immediately.
              </p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-mono text-[10px] font-bold text-[#111111]">GRADE B · WARM NURTURE</p>
              <p className="mt-0.5 font-display text-xs font-bold text-[#111111]">Meenakshi Sundaram</p>
              <p className="text-[10px] text-[#666666]">Saravanampatti, Coimbatore · Business Owner</p>
              <ul className="mt-2 space-y-1 text-[#222222]">
                <li><strong>Purpose:</strong> Long-term investment for daughter</li>
                <li><strong>Fit:</strong> Saravanampatti–Annur (1,200 sq.ft.)</li>
                <li><strong>Timeline:</strong> 4–5 months</li>
                <li><strong>Budget:</strong> ₹22L–₹26L self-funded</li>
                <li><strong>Family:</strong> Joint decision with husband</li>
              </ul>
              <p className="mt-2 pt-2 border-t border-[#E5E5E5] font-medium text-[#333333]">
                Verdict: Add to Grade B WhatsApp updates every 10 days; no pushy calls.
              </p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-mono text-[10px] font-bold text-[#666666]">GRADE C · UNQUALIFIED</p>
              <p className="mt-0.5 font-display text-xs font-bold text-[#111111]">Praveen Kumar</p>
              <p className="text-[10px] text-[#666666]">Trichy Bypass · Casual Browser</p>
              <ul className="mt-2 space-y-1 text-[#222222]">
                <li><strong>Purpose:</strong> General rate curiosity only</li>
                <li><strong>Fit:</strong> Expected central city bus-stand plot</li>
                <li><strong>Timeline:</strong> None ("Maybe next year")</li>
                <li><strong>Budget:</strong> ₹5L (Project starts ₹19L)</li>
                <li><strong>Family:</strong> Not ready to involve family</li>
              </ul>
              <p className="mt-2 pt-2 border-t border-[#E5E5E5] font-medium text-[#555555]">
                Verdict: Polite close, send brochure once, stop manual daily calls.
              </p>
            </div>
          </div>
        </figure>
      );

    case 'priority-pipeline':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 6.1 · Daily Sales Time Allocation
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            The 70 / 25 / 5 Lead Priority Pipeline
          </p>
          <div className="mt-3 flex h-8 w-full border border-[#111111] font-mono text-[10px] font-bold">
            <div className="flex items-center justify-center bg-[#E50914] text-white" style={{ width: '70%' }}>
              70% · Grade A Hot Buyers
            </div>
            <div className="flex items-center justify-center bg-[#111111] text-white" style={{ width: '25%' }}>
              25% · New & B
            </div>
            <div className="flex items-center justify-center bg-[#EAEAEA] text-[#111111]" style={{ width: '5%' }}>
              5%
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
            <div className="border border-[#E50914] p-2.5">
              <p className="font-mono text-[10px] font-bold text-[#E50914]">GRADE A (~15–20%)</p>
              <p className="font-display font-bold text-[#111111]">Site-Visit Priority List</p>
              <p className="mt-1 text-[#444444]">Senior Manager calls, approval files & confirmed weekend appointment.</p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-2.5">
              <p className="font-mono text-[10px] font-bold text-[#111111]">GRADE B (~30–35%)</p>
              <p className="font-display font-bold text-[#111111]">WhatsApp Nurture</p>
              <p className="mt-1 text-[#555555]">10-day site progress & loan updates until 3–6 month timeline opens.</p>
            </div>
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-2.5">
              <p className="font-mono text-[10px] font-bold text-[#666666]">GRADE C (~45–50%)</p>
              <p className="font-display font-bold text-[#111111]">Zero Manual Calling</p>
              <p className="mt-1 text-[#555555]">Archived cleanly so reps save 3+ hours daily for real buyers.</p>
            </div>
          </div>
        </figure>
      );

    case 'ad-anatomy-comparison':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 7.1 · Creative Teardown
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            Weak Generic Poster vs. 4-Part Blueprint High-Intent Ad
          </p>
          <div className="mt-3 grid grid-cols-2 gap-4 text-[11px]">
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-3">
              <p className="font-display font-bold text-[#555555]">✕ Weak Generic Ad (Attracts Junk Leads)</p>
              <div className="mt-2 border border-dashed border-[#CCCCCC] bg-white p-3">
                <p className="font-display font-bold text-[#666666]">"MEGA FESTIVAL OFFER! LUXURY PLOTS NEAR CITY!"</p>
                <p className="mt-1 text-[#666666]">Book dream land today with free gold coin. Call now for discount!</p>
              </div>
              <p className="mt-2 text-[#555555]">Missing locality landmark, missing price filter, and zero DTCP/RERA proof.</p>
            </div>
            <div className="border border-[#111111] bg-white p-3">
              <p className="font-display font-bold text-[#111111]">✓ Blueprint High-Intent Ad (Attracts Ready Buyers)</p>
              <div className="mt-2 bg-[#111111] text-white p-3">
                <p className="font-mono text-[9px] text-[#E50914]">01 · 10 MINS FROM SARAVANAMPATTI IT PARK</p>
                <p className="mt-1 font-display font-bold text-xs">DTCP & RERA Villa Plots — Starting ₹24 Lakhs (1,200 Sq.Ft.)</p>
                <p className="mt-1 text-[10px] text-neutral-300">Ready 33-ft blacktop roads, clear patta & 80% SBI / HDFC loan.</p>
                <p className="mt-1.5 pt-1.5 border-t border-neutral-800 font-mono text-[10px]">CTA: Get Layout Map & Price Sheet →</p>
              </div>
              <p className="mt-2 text-[#222222]">Pre-qualifies budget, location & trust before the prospect taps.</p>
            </div>
          </div>
        </figure>
      );

    case 'meta-system-architecture':
      return (
        <figure className="my-5 border border-[#E5E5E5] bg-white p-4 print-avoid-break">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-semibold">
            Diagram 8.1 · System Architecture
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
            The 5-Stage Meta Ads Buyer Acquisition Engine
          </p>
          <div className="mt-3 grid grid-cols-5 gap-2 text-[10px]">
            {[
              { step: '01', title: 'Audience Layer', desc: 'Commuter/work hubs (15–35 km) + 20% Retargeting' },
              { step: '02', title: 'High-Intent Creative', desc: '10 Posters + 3 Real Site Videos w/ Price & Approval' },
              { step: '03', title: 'Higher-Intent Form', desc: 'Review slider ON + Budget & Timeline questions' },
              { step: '04', title: '5-Min WhatsApp Kit', desc: 'Fact Card, Maps Pin & 45s Site Walkthrough Video' },
              { step: '05', title: 'A/B/C Visit Loop', desc: '5-Q Call → Grade A Visit → Weekly Ad Optimization' },
            ].map((node, i) => (
              <div
                key={node.step}
                className={`p-2.5 border ${
                  i === 4 ? 'border-[#E50914] bg-[#111111] text-white' : 'border-[#E5E5E5] bg-[#F8F8F8] text-[#111111]'
                }`}
              >
                <p className="font-mono font-bold text-[#E50914]">STEP {node.step}</p>
                <p className="mt-1 font-display font-bold text-[11px]">{node.title}</p>
                <p className={`mt-1 leading-snug ${i === 4 ? 'text-neutral-300' : 'text-[#555555]'}`}>{node.desc}</p>
              </div>
            ))}
          </div>
        </figure>
      );

    default:
      return null;
  }
}

/**
 * Hidden on screen, displayed exclusively during @media print so "Save as PDF"
 * exports the complete 10-chapter publication cleanly on A4 pages.
 */
export function PrintFullBookView() {
  return (
    <div className="hidden print-only bg-white text-[#111111]">
      {/* Print Cover Page */}
      <section className="print-break-after py-8">
        <div className="border-b-2 border-[#111111] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E50914] font-semibold">
            {AGENCY_CONFIG.agencyName} · Interactive Digital Publication · {AGENCY_CONFIG.targetRegion}
          </p>
          <h1 className="mt-6 font-display text-5xl font-extrabold tracking-tight leading-[1.05] text-[#111111]">
            THE REAL ESTATE <span className="text-[#E50914]">BUYER BLUEPRINT</span>
          </h1>
          <p className="mt-4 font-display text-xl font-bold text-[#222222] max-w-2xl leading-snug">
            {AGENCY_CONFIG.publicationSubtitle}
          </p>
          <p className="mt-4 text-sm text-[#444444] max-w-2xl leading-relaxed">
            A practical 10-chapter acquisition and sales playbook written exclusively for real estate business owners, builders, layout promoters, and property developers across Tamil Nadu, India.
          </p>
        </div>

        <div className="mt-6 border border-[#111111] overflow-hidden max-h-[380px]">
          <img
            src={EDITORIAL_IMAGES.coverFacade}
            alt="Contemporary South Indian residential villa architecture"
            className="w-full h-[360px] object-cover"
          />
        </div>

        <div className="mt-6 grid grid-cols-4 gap-4 border-t border-[#111111] pt-4 text-xs">
          <div>
            <p className="font-mono text-[10px] text-[#666666]">Chapters</p>
            <p className="font-display font-extrabold text-[#111111]">10 Complete Guides</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#666666]">Core System</p>
            <p className="font-display font-extrabold text-[#111111]">5-Question Qualifier</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#666666]">Execution Sprint</p>
            <p className="font-display font-extrabold text-[#111111]">7-Day Action Plan</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#666666]">Published By</p>
            <p className="font-display font-extrabold text-[#E50914]">{AGENCY_CONFIG.agencyName}</p>
          </div>
        </div>
      </section>

      {/* Print Table of Contents */}
      <section className="print-break-after py-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#E50914] font-semibold">
          Table of Contents
        </p>
        <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#111111]">
          Inside The Blueprint — All 10 Chapters
        </h2>
        <ol className="mt-6 divide-y divide-[#E5E5E5] border-y border-[#111111]">
          {CHAPTERS.map((ch) => (
            <li key={ch.id} className="py-3.5 flex items-baseline justify-between gap-4 print-avoid-break">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#E50914]">
                    {ch.indexLabel}
                  </span>
                  <span className="font-display text-sm font-bold text-[#111111]">
                    {ch.title}
                  </span>
                </div>
                <p className="mt-1 pl-7 text-xs text-[#555555]">{ch.summary}</p>
              </div>
              <span className="font-mono text-[11px] text-[#666666] shrink-0">{ch.readingTime}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Print All 10 Complete Chapters */}
      {CHAPTERS.map((chapter) => (
        <article key={chapter.id} className="print-break-before py-4">
          <header className="border-b-2 border-[#111111] pb-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E50914] font-semibold">
              Chapter {chapter.indexLabel} of 10 · {chapter.category} · {chapter.readingTime}
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold leading-tight text-[#111111]">
              {chapter.title}
            </h2>
            <p className="mt-2 text-xs text-[#555555]">{chapter.summary}</p>
          </header>

          <blockquote className="my-5 border-y border-[#E5E5E5] py-3.5 font-display text-base font-bold text-[#111111] print-avoid-break">
            “{chapter.openingQuote}”
          </blockquote>

          <p className="text-[13px] leading-[1.7] text-[#222222]">{chapter.leadParagraph}</p>

          <div className="mt-5 space-y-5">
            {chapter.sections.map((section, idx) => (
              <div key={section.heading}>
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="mt-2 text-[13px] leading-[1.7] text-[#2B2B2B]">
                    {p}
                  </p>
                ))}
                {section.bulletPoints && (
                  <ul className="mt-3 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5] text-[12.5px]">
                    {section.bulletPoints.map((bp) => (
                      <li key={bp.title} className="py-2 print-avoid-break">
                        <strong className="font-display text-[#111111]">{bp.title}:</strong>{' '}
                        <span className="text-[#333333]">{bp.detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <aside className="mt-4 border border-[#111111] bg-[#F8F8F8] p-3.5 print-avoid-break">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-bold">
                      {section.callout.label}
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-[#111111]">
                      {section.callout.text}
                    </p>
                  </aside>
                )}
                {section.figure && (
                  <figure className="my-4 print-avoid-break">
                    <div className="border border-[#E5E5E5] overflow-hidden">
                      <img
                        src={section.figure.src}
                        alt={section.figure.alt}
                        className="w-full h-[210px] object-cover"
                      />
                    </div>
                    <figcaption className="mt-1.5 text-[11px] text-[#666666]">
                      <strong className="font-mono text-[#111111]">{section.figure.figureNumber}</strong> ·{' '}
                      {section.figure.caption}
                    </figcaption>
                  </figure>
                )}
                {section.table && (
                  <div className="mt-4 print-avoid-break">
                    {section.table.caption && (
                      <p className="mb-1.5 font-mono text-[10px] text-[#666666]">
                        {section.table.caption}
                      </p>
                    )}
                    <table className="w-full border-collapse border border-[#E5E5E5] text-[11.5px]">
                      <thead>
                        <tr className="bg-[#111111] text-white">
                          {section.table.headers.map((h) => (
                            <th key={h} className="p-2 text-left font-display font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((r, rIdx) => (
                          <tr
                            key={rIdx}
                            className={`border-t border-[#E5E5E5] ${
                              rIdx % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-white'
                            }`}
                          >
                            {r.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`p-2 align-top ${
                                  cIdx === 0 ? 'font-semibold text-[#111111]' : 'text-[#333333]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.script && (
                  <div className="mt-4 border border-[#E5E5E5] bg-[#F8F8F8] p-3.5 print-avoid-break">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-bold">
                      {section.script.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#666666]">{section.script.context}</p>
                    <div className="mt-2.5 space-y-2 text-xs">
                      {section.script.lines.map((line, lIdx) => (
                        <p key={lIdx}>
                          <strong className="font-mono uppercase text-[#111111]">{line.speaker}:</strong>{' '}
                          “{line.text}”
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {idx === chapter.diagramPlacementAfterSection && (
                  <PrintChapterDiagram diagramId={chapter.diagramId} />
                )}
              </div>
            ))}
          </div>

          {chapter.number === 9 && (
            <div className="mt-5 space-y-2.5">
              {SEVEN_DAY_PLAN.map((day) => (
                <div key={day.day} className="border border-[#E5E5E5] bg-[#F8F8F8] p-3 print-avoid-break">
                  <div className="flex justify-between items-baseline">
                    <p className="font-display text-xs font-bold text-[#111111]">
                      <span className="font-mono text-[#E50914] mr-2">{day.dayLabel}</span>
                      {day.title}
                    </p>
                    <span className="font-mono text-[10px] text-[#666666]">{day.duration}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#555555]">{day.objective}</p>
                  <ul className="mt-2 space-y-1 text-[11.5px] text-[#222222]">
                    {day.tasks.map((t) => (
                      <li key={t.id}>☐ {t.label}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {chapter.checklist && (
            <div className="mt-5 border border-[#E5E5E5] bg-[#F8F8F8] p-4 print-avoid-break">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-bold">
                Action Checklist
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
                {chapter.checklist.title}
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#222222]">
                {chapter.checklist.items.map((item) => (
                  <li key={item.id}>
                    ☐ <span className="font-medium">{item.label}</span>
                    {item.detail ? <span className="text-[#666666]"> — {item.detail}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {chapter.number === 10 && (
            <div className="mt-5 border-2 border-[#111111] print-avoid-break">
              <div className="bg-[#111111] text-white p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914]">
                  {AGENCY_CONFIG.agencyName} · Real Estate Execution Partner
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {AGENCY_CONFIG.starterPackage.name}
                  </h3>
                  <p className="font-display text-2xl font-extrabold text-white">
                    {AGENCY_CONFIG.starterPackage.priceDisplay}{' '}
                    <span className="font-mono text-xs text-[#E50914]">
                      {AGENCY_CONFIG.starterPackage.billingCycle}
                    </span>
                  </p>
                </div>
                <p className="mt-1 font-mono text-xs text-neutral-300">
                  {AGENCY_CONFIG.starterPackage.adSpendNote}
                </p>
              </div>
              <div className="bg-white p-5">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Everything Included Every Month
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#111111]">
                  {AGENCY_CONFIG.starterPackage.deliverables.map((d, i) => (
                    <li key={d} className="border border-[#E5E5E5] bg-[#F8F8F8] px-3 py-2 font-medium">
                      <span className="font-mono text-[#E50914] font-bold mr-1.5">0{i + 1}</span>
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 bg-[#E50914] text-white px-4 py-3 text-center font-display text-xs font-extrabold tracking-wide">
                  {AGENCY_CONFIG.starterPackage.ctaLabel}
                </div>
              </div>
            </div>
          )}

          {/* Chapter Key Takeaways */}
          <div className="mt-5 border-t border-[#111111] pt-3.5 print-avoid-break">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914] font-bold">
              Chapter {chapter.indexLabel} · Key Takeaways
            </p>
            <ol className="mt-2 grid grid-cols-3 gap-2.5 text-[11px]">
              {chapter.keyTakeaways.map((takeaway, tIdx) => (
                <li key={tIdx} className="border border-[#E5E5E5] bg-[#F8F8F8] p-2.5">
                  <span className="font-mono font-bold text-[#E50914]">0{tIdx + 1}</span>
                  <p className="mt-1 font-medium text-[#111111] leading-snug">{takeaway}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      ))}
    </div>
  );
}
