import type { Chapter } from './types';
import { EDITORIAL_IMAGES } from './chaptersPart1';

export const CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'chapter-6',
    number: 6,
    indexLabel: '06',
    title: 'Create a Simple Lead Priority System',
    shortTitle: 'Lead Priority System',
    category: 'Sales Operations',
    readingTime: '6 min read',
    summary: 'Sort every incoming inquiry into A, B, or C priority tiers so your team spends 70% of its day closing serious buyers.',
    openingQuote:
      'When every lead in your register is marked "Follow-Up", your highest-value buyer gets buried under forty cold numbers.',
    leadParagraph:
      'Most small and mid-sized real estate offices across Tamil Nadu track leads in a physical notebook or a messy spreadsheet where every row says "Call next week". Without a structured Priority System, sales executives naturally call the easiest, most recent leads while forgetting high-intent prospects from ten days ago who are actually ready to book this weekend.',
    diagramId: 'priority-pipeline',
    diagramPlacementAfterSection: 0,
    sections: [
      {
        heading: 'The A / B / C Lead Priority Architecture',
        paragraphs: [
          'Right after completing the 5-Question Qualification Call from Chapter 5, assign every lead exactly one grade — Grade A, Grade B, or Grade C. You do not need expensive enterprise CRM software to start; even a clean Google Sheet with color-and-label status columns works immediately when your team follows it daily.'
        ],
        table: {
          caption: 'Fig 6.1 — The A / B / C Real Estate Lead Routing Matrix',
          headers: ['Priority Tier', 'Buyer Criteria (From 5 Questions)', 'Action SLA & Owner', 'Follow-Up Cadence'],
          rows: [
            [
              'Grade A · Hot Buyer',
              'Budget matches + timeline ≤ 60 days + corridor fits + open to site visit',
              'Senior Sales Manager · Respond within 10 mins · Book fixed visit slot',
              'Personalized call + WhatsApp proof every 48 hrs until visit'
            ],
            [
              'Grade B · Warm Nurture',
              'Genuine buyer + budget close, but timeline is 3–6 months or awaiting loan/family sync',
              'Sales Executive · Add to WhatsApp Broadcast & monthly update list',
              'Value-led site progress / price update every 7–10 days'
            ],
            [
              'Grade C · Cold / Unfit',
              'Budget far below minimum, wrong city, unreachable after 3 attempts, or accidental click',
              'Automated archive · Do NOT spend daily manual calling hours',
              'Zero manual calls; move to passive retargeting audience only'
            ]
          ]
        }
      },
      {
        heading: 'The 70 / 25 / 5 Daily Calling Rule',
        paragraphs: [
          'Every morning at 9:30 AM, before dialing a single new number, your sales team should allocate their calling energy strictly using the 70 / 25 / 5 rule:'
        ],
        bulletPoints: [
          {
            title: '70% of Sales Time on Grade A Leads',
            detail: 'Confirming weekend site visits, sending legal document clarifications, coordinating bank loan pre-checks, and following up after visits.'
          },
          {
            title: '25% of Sales Time on Fresh Inquiries & Grade B Leads',
            detail: 'Qualifying brand-new Meta leads within 15 minutes and checking in on warm 3-month prospects.'
          },
          {
            title: '5% of Sales Time on Cleanup & Reporting',
            detail: 'Updating lead grades, logging site-visit outcomes, and feeding quality feedback back to your marketing partner.'
          }
        ],
        callout: {
          label: 'Owner’s 5-Minute Evening Audit',
          text: 'Every evening at 6:30 PM, ask your sales head just three numbers: (1) How many new leads came in? (2) How many qualified as Grade A today? (3) How many confirmed site visits are on the calendar for this weekend?'
        }
      }
    ],
    checklist: {
      id: 'ch6-priority',
      title: 'Chapter 6 Setup Checklist: Build Your Lead Priority Sheet',
      subtitle: 'Create these essential columns in your Google Sheet or CRM today.',
      items: [
        {
          id: 'ch6-1',
          label: 'Columns added: Lead Date, Name, Phone, Source Ad, Budget Fit, Timeline, Grade (A/B/C), Next Action Date.'
        },
        {
          id: 'ch6-2',
          label: 'Every lead is graded A, B, or C immediately after the first call — zero blank rows.'
        },
        {
          id: 'ch6-3',
          label: 'Grade A prospects have a confirmed next-action date and owner name assigned.'
        },
        {
          id: 'ch6-4',
          label: 'Weekly feedback loop created so marketing knows which ad produced the most Grade A leads.'
        }
      ]
    },
    keyTakeaways: [
      'A simple A / B / C priority sheet immediately stops your team from wasting hours on dead leads.',
      'Grade A leads deserve senior attention and rapid turnaround; Grade C leads belong in passive archive.',
      'Tracking Grade A volume per ad campaign lets you scale winning ads and pause junk ads scientifically.'
    ]
  },
  {
    id: 'chapter-7',
    number: 7,
    indexLabel: '07',
    title: 'Create Ads That Attract the Right Buyers',
    shortTitle: 'High-Intent Ad Creatives',
    category: 'Creative Strategy',
    readingTime: '7 min read',
    summary: 'Design posters, reels, and ad copy that act as a magnet for qualified property buyers while filtering out window-shoppers.',
    openingQuote:
      'Great real estate ads do not try to get everyone to click. They deliberately repel the wrong audience so the right buyers lean in.',
    leadParagraph:
      'Open Instagram or Facebook in Tamil Nadu today and nine out of ten real estate ads look identical: cluttered stock graphics, loud yellow starbursts shouting "MEGA OFFER!", zero real site visuals, and hidden pricing. Serious buyers with ₹25 Lakhs to ₹1.5 Crores in hand scroll straight past those posters because they look untrustworthy. Your ad creative is the very first filter of your entire sales funnel.',
    diagramId: 'ad-anatomy-comparison',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'The 4-Part High-Intent Real Estate Ad Anatomy',
        paragraphs: [
          'Whether you are promoting DTCP residential plots, independent duplex villas, or gated apartments, every high-performing poster and video reel must contain four disciplined elements in the first three seconds:'
        ],
        bulletPoints: [
          {
            title: '1. Exact Locality & Landmark Hook',
            detail: 'Call out the real micro-market immediately: "10 Mins from Saravanampatti IT Corridor" or "On Vandalur–Kelambakkam Main Road". Location clarity attracts genuine regional buyers.'
          },
          {
            title: '2. Transparent Price & Configuration Anchor',
            detail: 'State real starting numbers clearly: "DTCP Plots from ₹22 Lakhs (1,200 Sq.Ft.)" or "3BHK Independent Villas from ₹78 Lakhs". This single line eliminates 60% of low-budget junk inquiries.'
          },
          {
            title: '3. Legal & Infrastructure Proof',
            detail: 'Show real site photography, blacktop roads, entrance arch, and clean DTCP / CMDA / RERA approval credentials plus major bank loan availability.'
          },
          {
            title: '4. Specific Next-Step Call to Action',
            detail: 'Replace vague "Learn More" wording with clear action: "Get Layout Map, Price Sheet & Location Pin on WhatsApp".'
          }
        ]
      },
      {
        heading: 'Weak Generic Ad vs. Blueprint High-Intent Ad',
        paragraphs: [
          'Study the visual anatomy comparison below to see why clean typography, authentic project details, and transparent pricing consistently outperform cluttered discount posters.'
        ]
      },
      {
        heading: 'Three Short-Form Video Scripts That Outperform Posters',
        paragraphs: [
          'In Tamil Nadu, 30-to-45-second vertical Reels shot cleanly on a smartphone with crisp audio regularly deliver 2x to 3x higher site-visit intent than static images alone. Shoot these three simple video formats on site:'
        ],
        bulletPoints: [
          {
            title: 'Video 1 — The 30-Second Route & Landmark Drive-In',
            detail: 'Start at the recognizable main highway junction, show the smooth drive right into your layout entrance arch, and end with exact price and DTCP/RERA approval.'
          },
          {
            title: 'Video 2 — The Founder / Promoter Walkthrough',
            detail: 'Stand on the layout road in clean attire and explain clearly in Tamil or Tanglish why this corridor is growing, what approvals are complete, and what plot sizes remain.'
          },
          {
            title: 'Video 3 — The Plot-to-Home Vision Reel',
            detail: 'Show actual constructed neighbouring houses, water line/EB readiness, and a simple breakdown of down payment + bank loan EMI.'
          }
        ]
      }
    ],
    keyTakeaways: [
      'Price transparency inside the ad creative is your most powerful lead-quality filter.',
      'Real site footage and promoter-led walkthrough videos earn dramatically higher trust than stock templates.',
      'Design every ad with clean hierarchy: Locality Hook → Price & Size → Approval Proof → Clear Next Step.'
    ]
  },
  {
    id: 'chapter-8',
    number: 8,
    indexLabel: '08',
    title: 'Build a Better Meta Ads Lead Generation System',
    shortTitle: 'Meta Ads System',
    category: 'Performance Marketing',
    readingTime: '8 min read',
    summary: 'Architect a repeatable Facebook and Instagram campaign structure using higher-intent forms, smart geo-targeting, and retargeting.',
    openingQuote:
      'Boosting posts from the Instagram app is donating money to Meta. Real estate growth requires a structured Ads Manager system.',
    leadParagraph:
      'Many builders tell us, "We already tried Facebook ads — we boosted a few posts and got only useless inquiries." The Boost button lacks proper audience architecture, intent filtering, form friction controls, and retargeting layers. Building a real Meta Ads Buyer Acquisition System means structuring campaigns so Meta’s algorithm learns to find families who actually visit and buy.',
    diagramId: 'meta-system-architecture',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'Four Pillars of a High-Converting Real Estate Meta Setup',
        paragraphs: [
          'A reliable monthly Meta Ads engine for Tamil Nadu property projects rests on four clean operational pillars — never over-complicated, always measurable:'
        ],
        bulletPoints: [
          {
            title: 'Pillar 1 — Clean Campaign Architecture (80% Prospecting / 20% Retargeting)',
            detail: 'Allocate 80% of your ad budget to reaching fresh qualified homebuyers and investors, and reserve 20% strictly to retarget people who watched 50%+ of your site videos, engaged with your Instagram/Facebook page, or opened your lead form without submitting.'
          },
          {
            title: 'Pillar 2 — Commuter-Hub Geo-Targeting',
            detail: 'Do not target only a 5 km circle around an empty developing layout! Target where your buyers currently live and work — IT hubs, established residential suburbs, industrial estates, and nearby Tier-1/Tier-2 business towns within a 15–35 km decision belt (plus selective NRI clusters where relevant).'
          },
          {
            title: 'Pillar 3 — Higher-Intent Meta Instant Forms',
            detail: 'Inside Meta Lead Forms, always switch Form Type from "More Volume" to "Higher Intent" (adds a review slider before submission). Add 2–3 mandatory multiple-choice qualifying questions: Budget Range, Purchase Timeline, and Preferred Configuration.'
          },
          {
            title: 'Pillar 4 — Creative Testing & Weekly Pruning',
            detail: 'Launch 3–4 distinct ad angles per campaign (Location Advantage, Price/EMI Clarity, Site Walkthrough Video, Approval/Trust Proof). Every 72–96 hours, cut ads that generate cheap Grade C leads and shift spend into ads producing Grade A site visits.'
          }
        ],
        figure: {
          src: EDITORIAL_IMAGES.blueprintDesk,
          alt: 'Architectural layout blueprint and strategy desk representing structured real estate campaign planning',
          figureNumber: 'Fig 8.1',
          caption: 'Treat your Meta Ads account like a civil engineering blueprint: measure every stage from impression to site visit, remove leaks weekly, and scale only proven creative angles.'
        }
      },
      {
        heading: 'The Complete Meta Ads Buyer Acquisition Architecture',
        paragraphs: [
          'Below is the end-to-end system connecting your creative layer, Meta Lead Form qualification, instant WhatsApp delivery, and sales priority routing:'
        ]
      },
      {
        heading: 'Daily & Weekly Optimization Discipline',
        paragraphs: [
          'A Meta Ads campaign is never "set and forget". Audience fatigue sets in rapidly in regional Tamil Nadu markets if the same single poster runs unchanged for six weeks. Refresh visual creatives every 14–21 days, monitor ad frequency (keep prospecting frequency under 3.0), and review actual Grade A lead counts with your sales head every Friday.'
        ]
      }
    ],
    checklist: {
      id: 'ch8-meta-audit',
      title: 'Chapter 8 Pre-Launch Meta Ads Audit Checklist',
      subtitle: 'Confirm every technical and strategic guardrail before turning on your ad spend.',
      items: [
        {
          id: 'ch8-1',
          label: 'Running via Meta Ads Manager (never the mobile "Boost Post" button).'
        },
        {
          id: 'ch8-2',
          label: 'Instant Form set to "Higher Intent" with Budget & Timeline qualifying questions.'
        },
        {
          id: 'ch8-3',
          label: 'Geo-targeting covers active buyer residential/work hubs, not just the raw plot pin.'
        },
        {
          id: 'ch8-4',
          label: 'Minimum 3 ad posters and 1–2 real site video reels live for angle testing.'
        },
        {
          id: 'ch8-5',
          label: 'Dedicated 20% retargeting ad set running site-progress & testimonial proof.'
        }
      ]
    },
    keyTakeaways: [
      'Switch Meta Instant Forms to Higher Intent with 2–3 qualifying questions to block accidental taps.',
      'Target where your buyers currently work and reside — not merely the empty development radius.',
      'Pair prospecting campaigns with a 20% retargeting layer so serious families see your project repeatedly before visiting.'
    ]
  },
  {
    id: 'chapter-9',
    number: 9,
    indexLabel: '09',
    title: "The Real Estate Owner's 7-Day Action Plan",
    shortTitle: '7-Day Action Plan',
    category: 'Execution Roadmap',
    readingTime: '7 min read',
    summary: 'Implement the entire Real Estate Buyer Blueprint in one focused week — spending just 45 minutes a day.',
    openingQuote:
      'Strategy sitting in a PDF sells zero plots. Execution over seven consecutive days transforms your entire quarter.',
    leadParagraph:
      'As a builder, promoter, or property developer, your calendar is already crowded with site supervision, DTCP/RERA compliance, contractor coordination, and buyer negotiations. That is why we condensed everything in this blueprint into a practical, 7-day execution sprint. Check off each day’s steps in the interactive tracker below — your progress saves automatically in your browser.',
    diagramId: 'seven-day-tracker',
    diagramPlacementAfterSection: 0,
    sections: [
      {
        heading: 'Your Interactive 7-Day Implementation Tracker',
        paragraphs: [
          'Dedicate 45 focused minutes each day with your sales lead or marketing partner. Do not skip ahead to Day 6 (running ads) before completing Days 1 through 5 — launching ads into an unprepared sales process only burns money faster.'
        ]
      },
      {
        heading: 'What Changes After Day 7',
        paragraphs: [
          'By the end of Week 1, your business will have something fewer than 10% of regional real estate developers possess: a documented Buyer Fact Sheet, real site walkthrough videos, a disciplined 5-Question phone script, a live A / B / C priority pipeline, and Higher-Intent Meta Ads engineered for quality site visits.',
          'From Week 2 onward, your only job as the business owner is a 20-minute Friday review: inspect Grade A lead count, Cost Per Site Visit, and weekend site visit feedback, then keep refining your winning ad angles.'
        ],
        callout: {
          label: 'Execution Rule',
          text: 'Done cleanly this week beats "perfect next quarter". Even implementing 80% of this 7-day sprint will immediately separate your project from noisy local competitors.'
        }
      }
    ],
    keyTakeaways: [
      'Fix your project proof kit, 5-question script, and A/B/C tracking sheet BEFORE increasing ad spend.',
      'Just 45 minutes a day for 7 days installs a repeatable real estate lead-to-site-visit system.',
      'Review Grade A leads and completed site visits every Friday to compound results month over month.'
    ]
  },
  {
    id: 'chapter-10',
    number: 10,
    indexLabel: '10',
    title: 'Introducing THE DIGITAL GOAT — GOAT STARTER PACKAGE',
    shortTitle: 'GOAT Starter Package',
    category: 'Agency Partnership',
    readingTime: '5 min read',
    summary: 'Partner with THE DIGITAL GOAT to execute your Meta Ads, buyer research, ad creatives, video edits, and daily optimization for ₹6,499/month.',
    openingQuote:
      'You build properties that stand for generations. Let specialists engineer the buyer pipeline that fills them.',
    leadParagraph:
      'Now you hold the exact blueprint used to attract, identify, and convert serious property buyers across Tamil Nadu. You have two clear paths forward: build, script, design, edit, monitor, and optimize your entire Meta Ads acquisition engine in-house — or hand the execution directly to THE DIGITAL GOAT so you stay focused on site development, approvals, and closing families on site.',
    diagramId: 'goat-starter-package',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'Why Builders Partner With THE DIGITAL GOAT',
        paragraphs: [
          'Most general digital agencies treat a real estate layout the exact same way they treat a clothing boutique or restaurant — posting pretty graphics and sending you spreadsheets of uninterested phone numbers. At THE DIGITAL GOAT, our entire workflow is built around buyer intent, regional Tamil Nadu market clarity, transparent reporting, and daily campaign discipline.',
          'We designed the GOAT STARTER PACKAGE specifically for ambitious builders, layout promoters, and property developers who want agency-grade Meta Ads execution, high-converting posters, sharp short-form video edits, and direct WhatsApp communication — without bloated ₹40,000+ monthly retainers.'
        ],
        bulletPoints: [
          {
            title: 'Real Estate Buyer-First Creative Direction',
            detail: 'Every poster and video edit is built around the 4-Part High-Intent Ad Anatomy from Chapter 7 — highlighting location landmarks, pricing clarity, and approval trust.'
          },
          {
            title: 'Daily Monitoring — Not Monthly Guesswork',
            detail: 'We check ad performance daily, pause underperforming creatives early, and optimize targeting so your ad budget goes toward serious inquiries.'
          },
          {
            title: 'Direct WhatsApp Collaboration',
            detail: 'Fast, straightforward communication with zero agency bureaucracy — share site photos or updates on WhatsApp and watch them turn into high-intent ads.'
          }
        ]
      },
      {
        heading: 'Your Complete Monthly Execution Partner',
        paragraphs: [
          'Review everything included in the GOAT STARTER PACKAGE below and book a free, zero-obligation Project Strategy Discussion to map out your next 30 days of buyer acquisition.'
        ]
      }
    ],
    keyTakeaways: [
      'Every deliverable in the GOAT Starter Package directly implements the 10-chapter Buyer Blueprint.',
      'Transparent monthly fee of ₹6,499/month (ad spend is separate, paid directly to Meta).',
      'Start with a Free Project Strategy Discussion on WhatsApp to evaluate your project’s buyer potential.'
    ]
  }
];
