import { AGENCY_CONFIG } from '../config/agencyConfig';
import { CHAPTERS, EDITORIAL_IMAGES, SEVEN_DAY_PLAN } from '../data/chapters';
import type { ChapterDiagramId } from '../data/types';

export interface EmbeddedImagesMap {
  [originalPath: string]: string;
}

export const OFFLINE_EXPORT_FILENAME = 'The-Digital-GOAT-Real-Estate-Buyer-Blueprint.html';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Fetches local editorial images and converts them to base64 data URIs so the
 * downloaded standalone HTML works 100% offline with zero broken/external URLs.
 */
export async function preloadEmbeddedImages(): Promise<EmbeddedImagesMap> {
  const paths = Object.values(EDITORIAL_IMAGES);
  const results: EmbeddedImagesMap = {};

  await Promise.all(
    paths.map(async (assetPath) => {
      try {
        const res = await fetch(assetPath);
        if (!res.ok) return;
        const blob = await res.blob();
        const dataUri = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              resolve(reader.result);
            } else {
              reject(new Error('Failed to encode image'));
            }
          };
          reader.onerror = () => reject(new Error('FileReader error'));
          reader.readAsDataURL(blob);
        });
        results[assetPath] = dataUri;
      } catch {
        // Gracefully skip if unavailable — standalone HTML renders crisp typographic frame instead
      }
    })
  );

  return results;
}

function renderOfflineDiagramHtml(diagramId: ChapterDiagramId): string {
  switch (diagramId) {
    case 'lead-trap-comparison':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 1.1 · Acquisition Economics</div>
          <div class="diagram-title">High-Volume Junk Leads vs. Buyer-Intent Acquisition Funnel (₹50,000 Spend)</div>
          <div class="two-col">
            <div class="panel panel-muted">
              <div class="panel-head"><span>Conventional Cheap-Lead Model</span><span class="mono">₹50,000</span></div>
              <div class="bar-row"><div class="bar-meta"><span>01 Raw Clicks &amp; Form Fills</span><strong>1,000 leads</strong></div><div class="bar-track"><div class="bar-fill bar-gray" style="width:100%"></div></div></div>
              <div class="bar-row"><div class="bar-meta"><span>02 Answered Phone Calls</span><strong>310 calls</strong></div><div class="bar-track"><div class="bar-fill bar-gray" style="width:58%"></div></div></div>
              <div class="bar-row"><div class="bar-meta"><span>03 Budget &amp; Area Match</span><strong>40 relevant</strong></div><div class="bar-track"><div class="bar-fill bar-gray" style="width:24%"></div></div></div>
              <div class="bar-row"><div class="bar-meta"><span>04 Completed Site Visits</span><strong>3 families</strong></div><div class="bar-track"><div class="bar-fill bar-gray" style="width:10%"></div></div></div>
              <div class="panel-foot"><span>Result: Team Burnout</span><strong class="mono">₹16,667 / Site Visit</strong></div>
            </div>
            <div class="panel panel-dark-border">
              <div class="panel-head"><span>The Buyer Blueprint Model</span><span class="mono red">₹50,000</span></div>
              <div class="bar-row"><div class="bar-meta"><span>01 Price &amp; Location Filtered</span><strong>200 leads</strong></div><div class="bar-track"><div class="bar-fill bar-red" style="width:82%"></div></div></div>
              <div class="bar-row"><div class="bar-meta"><span>02 WhatsApp + 15-Min Call</span><strong>148 reached</strong></div><div class="bar-track"><div class="bar-fill bar-red" style="width:68%"></div></div></div>
              <div class="bar-row"><div class="bar-meta"><span>03 Grade A &amp; B Qualified</span><strong>96 relevant</strong></div><div class="bar-track"><div class="bar-fill bar-red" style="width:54%"></div></div></div>
              <div class="bar-row"><div class="bar-meta"><span>04 Completed Site Visits</span><strong>18 families</strong></div><div class="bar-track"><div class="bar-fill bar-red" style="width:38%"></div></div></div>
              <div class="panel-foot"><strong>Result: 6x More Site Visits</strong><strong class="mono red">₹2,778 / Site Visit</strong></div>
            </div>
          </div>
          <figcaption class="fig-caption">Illustrative benchmark for DTCP residential plots (₹18L–₹28L) in Tamil Nadu growth corridors. Optimizing for buyer readiness cuts Cost Per Site Visit by up to 83%.</figcaption>
        </figure>
      `;

    case 'buyer-psychology-matrix':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 2.1 · Psychological Decision Matrix</div>
          <div class="diagram-title">How Trust &amp; Readiness Determine Property Conversion</div>
          <div class="two-col">
            <div class="quad quad-dark">
              <div class="mono red">Q1 · High Trust · High Readiness</div>
              <h4>Books Site Visit This Weekend</h4>
              <p>Saw real site video, verified DTCP/RERA ID, budget aligns, family informed.</p>
            </div>
            <div class="quad">
              <div class="mono muted">Q2 · Low Trust · High Readiness</div>
              <h4>Buys From Your Competitor Instead</h4>
              <p>Has funds and urgency today, but vague ads or missing approval details triggered doubt.</p>
            </div>
            <div class="quad">
              <div class="mono muted">Q3 · High Trust · Low Readiness</div>
              <h4>Warm Future Buyer (3–6 Months)</h4>
              <p>Respects your brand; needs respectful monthly progress updates until loan/funds align.</p>
            </div>
            <div class="quad">
              <div class="mono muted">Q4 · Low Trust · Low Readiness</div>
              <h4>Silent Drop-Off / Unanswered Calls</h4>
              <p>Clicked out of mild curiosity; ignores calls when approached with pushy sales pitches.</p>
            </div>
          </div>
          <figcaption class="fig-caption">Marketing cannot force a buyer’s financial timeline, but transparent legal and on-site proof immediately shifts high-readiness buyers from Q2 into Q1.</figcaption>
        </figure>
      `;

    case 'buyer-journey-interactive':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 3.1 · 5-Stage Property Buyer Journey Map</div>
          <div class="diagram-title">Complete Stage-by-Stage Mindset, Deal-Killers &amp; Blueprint Actions</div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Buyer Mindset</th>
                <th>What Kills the Deal</th>
                <th>Blueprint Action Required</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong class="red mono">01</strong> <strong>Latent Awareness</strong><br/><span class="small muted">Instagram / Facebook</span></td>
                <td>Scrolling after work; knows they want a plot or bigger home someday.</td>
                <td>Cluttered discount posters with no location clarity or unbelievable prices.</td>
                <td><strong>Lead with clean local landmarks, authentic site footage &amp; transparent starting price.</strong></td>
              </tr>
              <tr>
                <td><strong class="red mono">02</strong> <strong>Active Discovery</strong><br/><span class="small muted">Meta Lead Form</span></td>
                <td>Comparing 3–5 corridors and checking budget fit.</td>
                <td>Asking only Name + Phone without verifying budget/timeline, calling 24 hrs late.</td>
                <td><strong>Use Higher-Intent form &amp; deliver 1-page Fact Card on WhatsApp within 5 mins.</strong></td>
              </tr>
              <tr>
                <td><strong class="red mono">03</strong> <strong>Trust Evaluation</strong><br/><span class="small muted">WhatsApp + Family</span></td>
                <td>Sharing brochure &amp; Maps pin with spouse/parents; checking DTCP/RERA approvals.</td>
                <td>Endless "When will you come?" calls with zero legal proof or video tour.</td>
                <td><strong>Send 45s real site walkthrough video, approval ID &amp; run calm 5-Question call.</strong></td>
              </tr>
              <tr>
                <td><strong class="red mono">04</strong> <strong>Physical Validation</strong><br/><span class="small muted">On-Site Visit</span></td>
                <td>Checking approach road width, groundwater, Vaastu facing &amp; builder credibility.</td>
                <td>Unprepared site staff, missing legal files, or pushy closing pressure.</td>
                <td><strong>Host 25-min walkthrough with printed approval file &amp; written cost sheet.</strong></td>
              </tr>
              <tr>
                <td><strong class="red mono">05</strong> <strong>Commitment &amp; Closure</strong><br/><span class="small muted">Legal &amp; Registration</span></td>
                <td>Verifying parent documents with lawyer/banker &amp; aligning token advance.</td>
                <td>Slow document sharing or surprise hidden charges introduced late.</td>
                <td><strong>Hand over clean photocopy document set promptly &amp; confirm dates in writing.</strong></td>
              </tr>
            </tbody>
          </table>
        </figure>
      `;

    case 'followup-cadence':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 4.1 · 14-Day Value-Led Cadence</div>
          <div class="diagram-title">Six High-Trust Touchpoints That Replace Daily Cold-Calling</div>
          <div class="six-col">
            <div class="step-card"><div class="mono red">Min 5</div><div class="small muted">WhatsApp</div><strong>Fact Card + Maps Pin</strong></div>
            <div class="step-card"><div class="mono red">Min 15</div><div class="small muted">Call</div><strong>5-Question Diagnosis</strong></div>
            <div class="step-card"><div class="mono red">Day 2</div><div class="small muted">WhatsApp</div><strong>45s Site Video</strong></div>
            <div class="step-card"><div class="mono red">Day 6</div><div class="small muted">WhatsApp</div><strong>Cost &amp; EMI Sheet</strong></div>
            <div class="step-card"><div class="mono red">Day 12</div><div class="small muted">Call</div><strong>Weekend Visit Slot</strong></div>
            <div class="step-card"><div class="mono red">Day 14</div><div class="small muted">WhatsApp</div><strong>Polite Close-Loop</strong></div>
          </div>
          <figcaption class="fig-caption">Rule of Thumb: Never call twice in a row without sending one concrete visual proof item in between.</figcaption>
        </figure>
      `;

    case 'qualification-examples':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Case Studies 5.1 · Tamil Nadu Lead Qualification Examples</div>
          <div class="diagram-title">Applying the 5-Question Framework to Real Inquiries</div>
          <div class="three-col">
            <div class="case-card case-hot">
              <div class="mono red">GRADE A · HOT BUYER</div>
              <h4>Karthik Subramanian</h4>
              <div class="small muted">OMR / Padur, Chennai · IT Project Manager</div>
              <ul>
                <li><strong>Purpose:</strong> Own family home construction within 1 year</li>
                <li><strong>Location:</strong> Padur &amp; Kelambakkam (1,200–1,500 sq.ft.)</li>
                <li><strong>Timeline:</strong> 30–45 days before school admission</li>
                <li><strong>Budget:</strong> ₹38L–₹45L (₹12L savings + pre-approved HDFC loan)</li>
                <li><strong>Family:</strong> Visiting Saturday 10:30 AM with wife &amp; father</li>
              </ul>
              <div class="verdict"><strong>Verdict:</strong> Assign Senior Manager immediately. Send DTCP/RERA copy + Maps pin &amp; confirm Saturday visit.</div>
            </div>
            <div class="case-card">
              <div class="mono">GRADE B · WARM NURTURE</div>
              <h4>Meenakshi Sundaram</h4>
              <div class="small muted">Saravanampatti, Coimbatore · Textile Business Owner</div>
              <ul>
                <li><strong>Purpose:</strong> Long-term investment plot for daughter</li>
                <li><strong>Location:</strong> Saravanampatti–Annur belt (1,200 sq.ft.)</li>
                <li><strong>Timeline:</strong> 4–5 months (awaiting seasonal receivables)</li>
                <li><strong>Budget:</strong> ₹22L–₹26L self-funded (no bank loan)</li>
                <li><strong>Family:</strong> Joint decision with husband once funds mature</li>
              </ul>
              <div class="verdict"><strong>Verdict:</strong> Do NOT pressure weekly. Place in Grade B WhatsApp broadcast with site updates every 10 days.</div>
            </div>
            <div class="case-card">
              <div class="mono muted">GRADE C · UNQUALIFIED</div>
              <h4>Praveen Kumar</h4>
              <div class="small muted">Trichy Bypass Inquiry · Casual Browser</div>
              <ul>
                <li><strong>Purpose:</strong> General rate curiosity only</li>
                <li><strong>Location:</strong> Expected central city bus-stand plot</li>
                <li><strong>Timeline:</strong> No timeline ("Maybe next year")</li>
                <li><strong>Budget:</strong> Expected ₹5L total (project starts at ₹19L)</li>
                <li><strong>Family:</strong> Not ready to involve family or visit</li>
              </ul>
              <div class="verdict"><strong>Verdict:</strong> Thank politely, send brochure link once, mark Grade C &amp; stop daily calling hours.</div>
            </div>
          </div>
        </figure>
      `;

    case 'priority-pipeline':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 6.1 · Daily Sales Time Allocation</div>
          <div class="diagram-title">The 70 / 25 / 5 Lead Priority Pipeline</div>
          <div class="split-bar">
            <div class="split-a">70% · Grade A Hot Buyers</div>
            <div class="split-b">25% · New &amp; B</div>
            <div class="split-c">5%</div>
          </div>
          <div class="three-col" style="margin-top:14px;">
            <div class="case-card case-red">
              <div class="mono red">GRADE A · ~15–20%</div>
              <h4>Site-Visit Priority List</h4>
              <p>Senior Manager calls, exact Maps pin, approval copies &amp; confirmed weekend family visit.</p>
            </div>
            <div class="case-card">
              <div class="mono">GRADE B · ~30–35%</div>
              <h4>Automated WhatsApp Nurture</h4>
              <p>10-day site progress updates, bank loan tips &amp; new phase alerts until 3–6 month timeline opens.</p>
            </div>
            <div class="case-card">
              <div class="mono muted">GRADE C · ~45–50%</div>
              <h4>Zero Manual Calling Queue</h4>
              <p>Archived cleanly after logging mismatch reason. Saves 3+ hours per rep every single day.</p>
            </div>
          </div>
        </figure>
      `;

    case 'ad-anatomy-comparison':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 7.1 · Creative Teardown</div>
          <div class="diagram-title">Weak Generic Ad vs. The 4-Part Blueprint High-Intent Ad</div>
          <div class="two-col">
            <div class="panel panel-muted">
              <div class="panel-head"><span>✕ Weak Generic Ad (Attracts Junk Leads)</span></div>
              <div class="ad-mock ad-weak">
                <strong>"MEGA FESTIVAL OFFER! LUXURY PLOTS NEAR CITY! HURRY!"</strong>
                <p>Best investment opportunity! Book your dream land today with free gold coin. Call now for special discount!</p>
                <div class="small muted">CTA Button: Learn More</div>
              </div>
              <ul class="compact-list">
                <li>— No exact locality or driving landmark mentioned</li>
                <li>— Hides starting price, inviting ₹4L browsers to a ₹24L layout</li>
                <li>— Zero DTCP / CMDA / RERA approval credentials shown</li>
              </ul>
            </div>
            <div class="panel panel-dark-border">
              <div class="panel-head"><span>✓ Blueprint High-Intent Ad (Attracts Ready Buyers)</span></div>
              <div class="ad-mock ad-strong">
                <div class="mono red" style="font-size:10px;">01 · 10 MINS FROM SARAVANAMPATTI IT PARK</div>
                <strong>DTCP &amp; RERA Approved Villa Plots — Starting ₹24 Lakhs (1,200 Sq.Ft.)</strong>
                <p>03 · Ready 33-ft blacktop roads, clear patta, sweet groundwater &amp; 80% SBI / HDFC loan approval.</p>
                <div class="ad-cta">04 · Specific CTA: Get Layout Map &amp; Price Sheet →</div>
              </div>
              <ul class="compact-list">
                <li>+ Pre-qualifies exact budget &amp; corridor before the user clicks</li>
                <li>+ Builds instant legal credibility with DTCP/RERA &amp; bank loans</li>
                <li>+ Sets clear expectation for WhatsApp brochure &amp; site visit</li>
              </ul>
            </div>
          </div>
        </figure>
      `;

    case 'meta-system-architecture':
      return `
        <figure class="diagram-box avoid-break">
          <div class="diagram-kicker">Diagram 8.1 · System Architecture</div>
          <div class="diagram-title">The 5-Stage Meta Ads Buyer Acquisition Engine</div>
          <div class="five-col">
            <div class="step-card"><div class="mono red">STEP 01</div><strong>Audience Layer</strong><p>Commuter &amp; residential hubs (15–35 km) + 20% Video/Page Retargeting</p></div>
            <div class="step-card"><div class="mono red">STEP 02</div><strong>High-Intent Creative</strong><p>10 Posters + 3 Real Site Videos with Landmark, Price &amp; Approval Proof</p></div>
            <div class="step-card"><div class="mono red">STEP 03</div><strong>Higher-Intent Form</strong><p>Review slider ON + Mandatory Budget Bracket &amp; Timeline questions</p></div>
            <div class="step-card"><div class="mono red">STEP 04</div><strong>5-Min WhatsApp Kit</strong><p>Instant Fact Card, Google Maps Pin &amp; 45s Site Walkthrough Video</p></div>
            <div class="step-card step-dark"><div class="mono red">STEP 05</div><strong>A/B/C Site Visit Loop</strong><p>5-Question Call → Grade A Weekend Visit → Weekly Ad Optimization</p></div>
          </div>
          <figcaption class="fig-caption">Every week, Grade A site-visit outcomes feed directly back into Step 02 to scale top-performing creatives and cut wasted spend.</figcaption>
        </figure>
      `;

    default:
      return '';
  }
}

export function buildStandaloneOfflineHtml(embeddedImages: EmbeddedImagesMap = {}): string {
  const coverImageUri = embeddedImages[EDITORIAL_IMAGES.coverFacade];

  const coverVisualHtml = coverImageUri
    ? `<div class="cover-photo"><img src="${coverImageUri}" alt="Contemporary residential villa architecture in South India" /></div>`
    : `<div class="cover-graphic">
        <svg viewBox="0 0 640 220" width="100%" height="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architectural Blueprint Graphic">
          <rect width="640" height="220" fill="#111111" />
          <line x1="0" y1="55" x2="640" y2="55" stroke="#2A2A2A" stroke-width="1" />
          <line x1="0" y1="110" x2="640" y2="110" stroke="#2A2A2A" stroke-width="1" />
          <line x1="0" y1="165" x2="640" y2="165" stroke="#2A2A2A" stroke-width="1" />
          <line x1="160" y1="0" x2="160" y2="220" stroke="#2A2A2A" stroke-width="1" />
          <line x1="320" y1="0" x2="320" y2="220" stroke="#2A2A2A" stroke-width="1" />
          <line x1="480" y1="0" x2="480" y2="220" stroke="#2A2A2A" stroke-width="1" />
          <rect x="44" y="42" width="160" height="136" fill="none" stroke="#FFFFFF" stroke-width="2" />
          <rect x="204" y="76" width="140" height="102" fill="none" stroke="#E50914" stroke-width="2" />
          <rect x="344" y="54" width="252" height="124" fill="none" stroke="#FFFFFF" stroke-width="1.5" />
          <text x="60" y="102" fill="#E50914" font-family="monospace" font-size="12" font-weight="700">TAMIL NADU REAL ESTATE EDITION</text>
          <text x="60" y="132" fill="#FFFFFF" font-family="sans-serif" font-size="20" font-weight="800">PLOTS · VILLAS · GATED COMMUNITIES</text>
        </svg>
      </div>`;

  const chaptersHtml = CHAPTERS.map((ch) => {
    const sectionsHtml = ch.sections
      .map((sec, idx) => {
        const paras = sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
        const bullets = sec.bulletPoints
          ? `<ul class="editorial-list">${sec.bulletPoints
              .map(
                (b) =>
                  `<li><strong>${escapeHtml(b.title)}:</strong> ${escapeHtml(b.detail)}</li>`
              )
              .join('')}</ul>`
          : '';
        const callout = sec.callout
          ? `<aside class="callout avoid-break"><div class="label">${escapeHtml(sec.callout.label)}</div><p><strong>${escapeHtml(sec.callout.text)}</strong></p></aside>`
          : '';
        const figUri = sec.figure ? embeddedImages[sec.figure.src] : undefined;
        const figureHtml =
          sec.figure && figUri
            ? `<figure class="editorial-figure avoid-break"><img src="${figUri}" alt="${escapeHtml(sec.figure.alt)}" /><figcaption><strong>${escapeHtml(sec.figure.figureNumber)}</strong> · ${escapeHtml(sec.figure.caption)}</figcaption></figure>`
            : '';
        const table = sec.table
          ? `<div class="avoid-break">${
              sec.table.caption
                ? `<div class="table-caption">${escapeHtml(sec.table.caption)}</div>`
                : ''
            }<table class="data-table"><thead><tr>${sec.table.headers
              .map((h) => `<th>${escapeHtml(h)}</th>`)
              .join('')}</tr></thead><tbody>${sec.table.rows
              .map(
                (row) =>
                  `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
              )
              .join('')}</tbody></table></div>`
          : '';
        const script = sec.script
          ? `<div class="callout avoid-break"><div class="label">${escapeHtml(sec.script.label)}</div><div class="small muted" style="margin-bottom:8px;">${escapeHtml(sec.script.context)}</div>${sec.script.lines
              .map(
                (l) =>
                  `<p><strong class="mono">${escapeHtml(l.speaker.toUpperCase())}:</strong> “${escapeHtml(l.text)}”</p>`
              )
              .join('')}</div>`
          : '';
        const diagram =
          idx === ch.diagramPlacementAfterSection ? renderOfflineDiagramHtml(ch.diagramId) : '';
        return `<section class="sub-section"><h2>${escapeHtml(sec.heading)}</h2>${paras}${bullets}${callout}${figureHtml}${table}${script}${diagram}</section>`;
      })
      .join('');

    const sevenDayHtml =
      ch.number === 9
        ? `<div class="seven-day-wrap">${SEVEN_DAY_PLAN.map(
            (d) =>
              `<div class="day-card avoid-break"><div class="day-head"><span><strong class="mono red">${escapeHtml(d.dayLabel)}</strong> — <strong>${escapeHtml(d.title)}</strong></span><span class="mono small muted">${escapeHtml(d.duration)}</span></div><p class="small muted">${escapeHtml(d.objective)}</p><ul>${d.tasks
                .map((t) => `<li>&#9744; ${escapeHtml(t.label)}</li>`)
                .join('')}</ul></div>`
          ).join('')}</div>`
        : '';

    const checklistHtml = ch.checklist
      ? `<div class="checklist-box avoid-break"><div class="label">Interactive Action Checklist</div><h3>${escapeHtml(ch.checklist.title)}</h3><p class="small muted">${escapeHtml(ch.checklist.subtitle)}</p><ul>${ch.checklist.items
          .map(
            (item) =>
              `<li>&#9744; <strong>${escapeHtml(item.label)}</strong>${
                item.detail ? ` <span class="muted">— ${escapeHtml(item.detail)}</span>` : ''
              }</li>`
          )
          .join('')}</ul></div>`
      : '';

    const packageHtml =
      ch.number === 10
        ? `<div class="pkg avoid-break">
            <div class="pkg-top">
              <div class="mono red">${escapeHtml(AGENCY_CONFIG.agencyName)} · REAL ESTATE EXECUTION PARTNER</div>
              <div class="pkg-head">
                <h2>${escapeHtml(AGENCY_CONFIG.starterPackage.name)}</h2>
                <div class="pkg-price">${escapeHtml(AGENCY_CONFIG.starterPackage.priceDisplay)} <span class="mono red">${escapeHtml(AGENCY_CONFIG.starterPackage.billingCycle)}</span></div>
              </div>
              <p class="pkg-note">${escapeHtml(AGENCY_CONFIG.starterPackage.adSpendNote)}</p>
            </div>
            <div class="pkg-body">
              <div class="label">Everything Included Every Month</div>
              <ul class="pkg-grid">${AGENCY_CONFIG.starterPackage.deliverables
                .map(
                  (d, idx) =>
                    `<li><span class="mono red">0${idx + 1}</span> <strong>${escapeHtml(d)}</strong></li>`
                )
                .join('')}</ul>
              <div class="pkg-cta">${escapeHtml(AGENCY_CONFIG.starterPackage.ctaLabel)}</div>
            </div>
          </div>`
        : '';

    const takeawaysHtml = `<div class="takeaways avoid-break"><div class="label">Chapter ${ch.indexLabel} · Key Takeaways</div><div class="three-col">${ch.keyTakeaways
      .map(
        (t, idx) =>
          `<div class="takeaway-item"><div class="mono red">0${idx + 1}</div><p>${escapeHtml(t)}</p></div>`
      )
      .join('')}</div></div>`;

    return `
      <article id="${escapeHtml(ch.id)}" class="chapter">
        <div class="chapter-header">
          <div class="meta">CHAPTER ${ch.indexLabel} OF 10 · ${escapeHtml(ch.category.toUpperCase())} · ${escapeHtml(ch.readingTime.toUpperCase())}</div>
          <h1>${escapeHtml(ch.title)}</h1>
          <p class="summary">${escapeHtml(ch.summary)}</p>
        </div>
        <blockquote>“${escapeHtml(ch.openingQuote)}”</blockquote>
        <p class="lead">${escapeHtml(ch.leadParagraph)}</p>
        ${sectionsHtml}
        ${sevenDayHtml}
        ${checklistHtml}
        ${packageHtml}
        ${takeawaysHtml}
      </article>
    `;
  }).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(AGENCY_CONFIG.publicationTitle)} – ${escapeHtml(AGENCY_CONFIG.agencyName)}</title>
  <style>
    @page { size: A4 portrait; margin: 15mm 14mm 16mm 14mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html { scroll-behavior: smooth; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
      color: #111111;
      background: #FFFFFF;
      line-height: 1.7;
      margin: 0;
      padding: 0;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #111111;
      color: #FFFFFF;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      border-bottom: 3px solid #E50914;
    }
    .toolbar-brand { font-weight: 800; letter-spacing: -0.02em; font-size: 14px; }
    .toolbar-brand span { color: #E50914; }
    .toolbar-btn {
      background: #E50914;
      color: #FFFFFF;
      border: none;
      padding: 9px 16px;
      font-weight: 800;
      font-size: 12px;
      letter-spacing: 0.04em;
      cursor: pointer;
    }
    .page-wrap { max-width: 880px; margin: 0 auto; padding: 36px 28px 64px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; }
    .red { color: #E50914; }
    .muted { color: #666666; }
    .small { font-size: 12px; }
    .cover { padding-bottom: 32px; border-bottom: 2px solid #111111; page-break-after: always; break-after: page; }
    .brand { color: #E50914; font-weight: 800; letter-spacing: 0.16em; font-size: 12px; text-transform: uppercase; }
    .cover h1 { font-size: 46px; line-height: 1.05; letter-spacing: -0.03em; margin: 18px 0 14px; font-weight: 900; }
    .cover-sub { font-size: 20px; font-weight: 700; color: #222222; max-width: 660px; margin: 0 0 14px; line-height: 1.35; }
    .cover-desc { font-size: 14.5px; color: #555555; max-width: 640px; margin: 0 0 24px; }
    .cover-photo { border: 1px solid #111111; overflow: hidden; margin-bottom: 24px; }
    .cover-photo img { width: 100%; max-height: 380px; object-fit: cover; display: block; }
    .cover-graphic { border: 1px solid #111111; margin-bottom: 24px; overflow: hidden; }
    .cover-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; border-top: 1px solid #111111; padding-top: 16px; }
    .cover-grid strong { display: block; font-size: 14px; margin-top: 4px; }
    .toc { padding: 20px 0 32px; page-break-after: always; break-after: page; }
    .toc h2 { font-size: 30px; margin: 6px 0 18px; letter-spacing: -0.02em; }
    .toc-list { list-style: none; padding: 0; margin: 0; border-top: 2px solid #111111; border-bottom: 2px solid #111111; }
    .toc-list li { border-bottom: 1px solid #E5E5E5; padding: 12px 0; }
    .toc-list li:last-child { border-bottom: none; }
    .toc-list a { text-decoration: none; color: #111111; display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
    .toc-list a:hover strong { color: #E50914; }
    .toc-summary { display: block; font-size: 12.5px; color: #666666; margin-top: 3px; padding-left: 28px; }
    .chapter { page-break-before: always; break-before: page; padding-top: 12px; }
    .chapter-header { border-bottom: 2px solid #111111; padding-bottom: 16px; }
    .meta { font-size: 11px; font-weight: 700; color: #E50914; letter-spacing: 0.14em; }
    .chapter h1 { font-size: 32px; line-height: 1.12; letter-spacing: -0.02em; margin: 10px 0 8px; }
    .summary { font-size: 14.5px; color: #555555; margin: 0; }
    blockquote { border-top: 1px solid #E5E5E5; border-bottom: 1px solid #E5E5E5; padding: 16px 0; margin: 22px 0; font-size: 18px; font-weight: 800; line-height: 1.35; break-inside: avoid; }
    .lead { font-size: 15.5px; color: #222222; }
    .sub-section { margin-top: 24px; }
    h2 { font-size: 20px; letter-spacing: -0.015em; margin: 22px 0 10px; break-after: avoid; page-break-after: avoid; }
    h3, h4 { margin: 0 0 6px; break-after: avoid; page-break-after: avoid; }
    p { margin: 10px 0; orphans: 3; widows: 3; }
    .editorial-list { list-style: none; padding: 0; margin: 14px 0; border-top: 1px solid #E5E5E5; border-bottom: 1px solid #E5E5E5; }
    .editorial-list li { padding: 10px 0; border-bottom: 1px solid #E5E5E5; font-size: 14px; }
    .editorial-list li:last-child { border-bottom: none; }
    .callout, .checklist-box { border: 1px solid #111111; background: #F8F8F8; padding: 16px 18px; margin: 18px 0; }
    .checklist-box { border-color: #E5E5E5; }
    .checklist-box ul, .day-card ul { list-style: none; padding: 0; margin: 10px 0 0; }
    .checklist-box li, .day-card li { padding: 4px 0; font-size: 13.5px; }
    .label { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.14em; color: #E50914; margin-bottom: 6px; }
    .editorial-figure { margin: 18px 0; }
    .editorial-figure img { width: 100%; max-height: 280px; object-fit: cover; border: 1px solid #E5E5E5; display: block; }
    .editorial-figure figcaption, .fig-caption { font-size: 11.5px; color: #666666; margin-top: 8px; }
    .table-caption { font-size: 11.5px; color: #666666; margin-bottom: 6px; }
    .data-table { width: 100%; border-collapse: collapse; margin: 12px 0 18px; font-size: 12.5px; border: 1px solid #E5E5E5; }
    .data-table thead { display: table-header-group; }
    .data-table th { background: #111111; color: #FFFFFF; text-align: left; padding: 9px 10px; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.05em; }
    .data-table td { border-top: 1px solid #E5E5E5; padding: 9px 10px; vertical-align: top; }
    .data-table tbody tr:nth-child(even) { background: #FAFAFA; }
    .diagram-box { border: 1px solid #E5E5E5; background: #FFFFFF; padding: 18px; margin: 20px 0; }
    .diagram-kicker { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.14em; color: #E50914; }
    .diagram-title { font-size: 16px; font-weight: 800; margin: 4px 0 14px; padding-bottom: 10px; border-bottom: 1px solid #E5E5E5; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .three-col { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .five-col { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .six-col { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
    .panel { border: 1px solid #E5E5E5; padding: 14px; }
    .panel-muted { background: #F8F8F8; }
    .panel-dark-border { border-color: #111111; background: #FFFFFF; }
    .panel-head { display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 800; border-bottom: 1px solid #E5E5E5; padding-bottom: 8px; margin-bottom: 10px; }
    .panel-foot { display: flex; justify-content: space-between; font-size: 11.5px; border-top: 1px solid #E5E5E5; padding-top: 8px; margin-top: 10px; }
    .bar-row { margin-bottom: 8px; }
    .bar-meta { display: flex; justify-content: space-between; font-size: 11.5px; margin-bottom: 3px; }
    .bar-track { height: 8px; background: #EAEAEA; width: 100%; }
    .bar-fill { height: 100%; }
    .bar-gray { background: #777777; }
    .bar-red { background: #E50914; }
    .quad { border: 1px solid #E5E5E5; background: #F8F8F8; padding: 14px; }
    .quad-dark { background: #111111; color: #FFFFFF; border-color: #E50914; }
    .quad h4 { font-size: 14px; margin: 6px 0 4px; }
    .quad p { font-size: 12px; margin: 0; }
    .quad-dark p { color: #D4D4D4; }
    .step-card { border: 1px solid #E5E5E5; background: #F8F8F8; padding: 10px; font-size: 11.5px; }
    .step-card strong { display: block; margin: 4px 0; font-size: 12px; }
    .step-card p { font-size: 11px; margin: 0; color: #444444; line-height: 1.45; }
    .step-dark { background: #111111; color: #FFFFFF; border-color: #E50914; }
    .step-dark p { color: #D4D4D4; }
    .case-card { border: 1px solid #E5E5E5; background: #F8F8F8; padding: 12px; font-size: 11.5px; }
    .case-hot { border-color: #111111; background: #FFFFFF; }
    .case-red { border-color: #E50914; background: #FFFFFF; }
    .case-card ul { padding-left: 15px; margin: 8px 0; }
    .case-card li { margin: 4px 0; }
    .verdict { border-top: 1px solid #E5E5E5; padding-top: 8px; margin-top: 8px; font-size: 11.5px; }
    .split-bar { display: flex; height: 34px; border: 1px solid #111111; font-size: 11px; font-weight: 800; }
    .split-a { width: 70%; background: #E50914; color: #FFFFFF; display: flex; align-items: center; justify-content: center; }
    .split-b { width: 25%; background: #111111; color: #FFFFFF; display: flex; align-items: center; justify-content: center; }
    .split-c { width: 5%; background: #EAEAEA; color: #111111; display: flex; align-items: center; justify-content: center; }
    .ad-mock { padding: 12px; margin: 8px 0; font-size: 12px; }
    .ad-weak { border: 1px dashed #CCCCCC; background: #FFFFFF; color: #666666; }
    .ad-strong { background: #111111; color: #FFFFFF; }
    .ad-strong p { color: #D4D4D4; font-size: 11.5px; }
    .ad-cta { border-top: 1px solid #333333; padding-top: 6px; margin-top: 8px; font-weight: 700; font-size: 11.5px; }
    .compact-list { list-style: none; padding: 0; margin: 8px 0 0; font-size: 11.5px; }
    .compact-list li { margin: 4px 0; }
    .seven-day-wrap { margin: 18px 0; }
    .day-card { border: 1px solid #E5E5E5; background: #F8F8F8; padding: 14px; margin-bottom: 12px; }
    .day-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; border-bottom: 1px solid #E5E5E5; padding-bottom: 6px; margin-bottom: 6px; }
    .pkg { border: 2px solid #111111; margin: 24px 0; }
    .pkg-top { background: #111111; color: #FFFFFF; padding: 22px; }
    .pkg-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; margin-top: 8px; }
    .pkg-head h2 { color: #FFFFFF; margin: 0; font-size: 26px; }
    .pkg-price { font-size: 28px; font-weight: 900; }
    .pkg-price span { font-size: 13px; }
    .pkg-note { color: #CCCCCC; font-size: 12.5px; margin: 8px 0 0; }
    .pkg-body { padding: 22px; background: #FFFFFF; }
    .pkg-grid { list-style: none; padding: 0; margin: 12px 0 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .pkg-grid li { border: 1px solid #E5E5E5; background: #F8F8F8; padding: 10px 12px; font-size: 13px; }
    .pkg-cta { background: #E50914; color: #FFFFFF; text-align: center; padding: 14px; font-weight: 900; font-size: 13px; letter-spacing: 0.05em; }
    .takeaways { border-top: 2px solid #111111; padding-top: 14px; margin-top: 24px; }
    .takeaway-item { border: 1px solid #E5E5E5; background: #F8F8F8; padding: 12px; font-size: 12.5px; }
    .takeaway-item p { margin: 6px 0 0; font-weight: 600; }
    .avoid-break { break-inside: avoid; page-break-inside: avoid; }
    @media print {
      .toolbar { display: none !important; }
      .page-wrap { max-width: 100%; padding: 0; }
    }
    @media (max-width: 720px) {
      .two-col, .three-col, .five-col, .six-col, .cover-grid, .pkg-grid { grid-template-columns: 1fr; }
      .cover h1 { font-size: 32px; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="toolbar-brand">THE DIGITAL <span>GOAT</span> · OFFLINE E-BOOK EDITION</div>
    <button type="button" class="toolbar-btn" onclick="window.print()">PRINT / SAVE AS PDF</button>
  </div>
  <main class="page-wrap">
    <section class="cover">
      <div class="brand">${escapeHtml(AGENCY_CONFIG.agencyName)} · INTERACTIVE DIGITAL PUBLICATION · ${escapeHtml(AGENCY_CONFIG.targetRegion)}</div>
      <h1>THE REAL ESTATE <span class="red">BUYER BLUEPRINT</span></h1>
      <p class="cover-sub">${escapeHtml(AGENCY_CONFIG.publicationSubtitle)}</p>
      <p class="cover-desc">A practical 10-chapter acquisition and sales playbook written exclusively for real estate business owners, builders, layout promoters, and property developers across Tamil Nadu, India.</p>
      ${coverVisualHtml}
      <div class="cover-grid">
        <div><span class="mono small muted">Chapters</span><strong>10 Complete Guides</strong></div>
        <div><span class="mono small muted">Core System</span><strong>5-Question Qualifier</strong></div>
        <div><span class="mono small muted">Execution Sprint</span><strong>7-Day Action Plan</strong></div>
        <div><span class="mono small muted">Published By</span><strong class="red">${escapeHtml(AGENCY_CONFIG.agencyName)}</strong></div>
      </div>
    </section>

    <section class="toc">
      <div class="label">Table of Contents</div>
      <h2>Inside The Blueprint — All 10 Chapters</h2>
      <ol class="toc-list">
        ${CHAPTERS.map(
          (c) =>
            `<li><a href="#${escapeHtml(c.id)}"><div><span class="mono red" style="margin-right:10px;font-weight:700;">${c.indexLabel}</span><strong>${escapeHtml(c.title)}</strong><span class="toc-summary">${escapeHtml(c.summary)}</span></div><span class="mono small muted">${escapeHtml(c.readingTime)}</span></a></li>`
        ).join('')}
      </ol>
    </section>

    ${chaptersHtml}
  </main>
</body>
</html>`;
}
