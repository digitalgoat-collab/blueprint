import type { Chapter } from './types';

export const EDITORIAL_IMAGES = {
  coverFacade: '/src/assets/images/cover_architecture_facade_1797266916242.jpg',
  gatedCommunity: '/src/assets/images/editorial_gated_community_1797266918621.jpg',
  blueprintDesk: '/src/assets/images/editorial_blueprint_desk_1797266917184.jpg',
} as const;

export const CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'chapter-1',
    number: 1,
    indexLabel: '01',
    title: 'The Biggest Problem in Real Estate Lead Generation',
    shortTitle: 'The Lead Generation Trap',
    category: 'Diagnosis',
    readingTime: '6 min read',
    summary: 'Why chasing cheap ₹40 leads burns sales morale, wastes ad budgets, and leaves site visits empty across Tamil Nadu.',
    openingQuote:
      'A hundred phone numbers that never pick up are more expensive than twelve families who arrive at your site on Sunday morning.',
    leadParagraph:
      'Across Chennai, Coimbatore, Madurai, Trichy, Salem, and Hosur, most real estate promoters and builders judge digital marketing by one misleading metric: Cost Per Lead. An agency celebrates when a Facebook campaign produces 400 inquiries at ₹45 each, yet thirty days later the promoter is frustrated because not a single plot or villa was booked. The core problem in real estate marketing is rarely a shortage of leads — it is a system engineered to collect cheap clicks instead of verified property buyers.',
    diagramId: 'lead-trap-comparison',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'The Cheap Lead Illusion',
        paragraphs: [
          'When a Meta Ads campaign is optimized purely for maximum form volume with vague headlines like "DTCP Plots Near Highway — Register Now", Meta’s algorithm does exactly what you asked: it hunts for users who tap forms rapidly out of mild curiosity. Many of these users never read the location, assume the price is half of reality, or forget they submitted the form ten minutes later.',
          'Your sales executive then spends six hours a day dialing disconnected numbers, listening to "I clicked by mistake", or arguing with people who want a ₹6 Lakh plot inside a ₹35 Lakh gated layout. By the third week, your calling team stops believing in online leads altogether, and genuine buyers who actually filled the form get slow, robotic follow-ups because the team is exhausted.'
        ],
        callout: {
          label: 'Real Cost Formula',
          text: 'Never measure marketing success by Cost Per Lead alone. Track Cost Per Qualified Conversation, Cost Per Completed Site Visit, and Cost Per Booking.'
        }
      },
      {
        heading: 'Two Builders, Same ₹50,000 Ad Budget',
        paragraphs: [
          'Consider two residential layout promoters launching DTCP-approved plots priced between ₹18 Lakhs and ₹28 Lakhs along a fast-growing Tamil Nadu corridor. Both invest ₹50,000 in Meta Ads in the same month, yet their commercial outcomes are completely opposite because one buys raw volume while the other filters for buyer readiness.'
        ],
        table: {
          caption: 'Fig 1.1 — Monthly Performance Comparison on Identical ₹50,000 Ad Spend',
          headers: ['Metric', 'Builder A (Cheap Lead Model)', 'Builder B (Buyer Blueprint Model)'],
          rows: [
            ['Monthly Ad Spend', '₹50,000', '₹50,000'],
            ['Cost Per Lead (CPL)', '₹50', '₹250'],
            ['Total Leads Generated', '1,000 raw inquiries', '200 pre-qualified inquiries'],
            ['Reachable & Relevant Buyers', '40 leads (4%)', '96 leads (48%)'],
            ['Completed Family Site Visits', '3 visits', '18 visits'],
            ['Cost Per Site Visit', '₹16,667', '₹2,778'],
            ['Plots Booked in 30 Days', '0 – 1 booking', '4 – 5 bookings']
          ]
        }
      },
      {
        heading: 'Three Hidden Leaks Destroying Your ROI',
        paragraphs: [
          'Even when builders have a solid location, clean patta, and competitive pricing, three invisible operational leaks drain revenue before a buyer ever sees the project arch:'
        ],
        bulletPoints: [
          {
            title: 'Zero Price & Location Transparency in Ads',
            detail: 'Hiding starting prices or exact landmarks increases clicks from out-of-budget browsers while forcing serious buyers to feel suspicious.'
          },
          {
            title: 'Instant Lead Decay After Form Submission',
            detail: 'A buyer who fills an inquiry form at 8:15 PM while talking to their spouse expects project details immediately. Calling them 18 hours later drops answer rates by more than half.'
          },
          {
            title: 'Treating Every Inquiry Identically',
            detail: 'Without a qualification and priority filter, telecallers spend equal energy chasing casual browsers and ready-to-buy families with pre-approved home loans.'
          }
        ]
      }
    ],
    checklist: {
      id: 'ch1-audit',
      title: 'Chapter 1 Self-Audit: Diagnose Your Current Lead Pipeline',
      subtitle: 'Check every symptom currently happening in your real estate sales office.',
      items: [
        {
          id: 'ch1-1',
          label: 'We know our exact Cost Per Site Visit from last month’s digital ads.',
          detail: 'Divide total ad spend by physical buyer families who visited the site.'
        },
        {
          id: 'ch1-2',
          label: 'Our ads clearly display the starting price bracket and nearest landmark.',
          detail: 'Filters out-of-budget clicks before you pay for them.'
        },
        {
          id: 'ch1-3',
          label: 'Every new inquiry receives a structured WhatsApp project brief within 5 minutes.',
          detail: 'Prevents the buyer from forgetting which layout they enquired about.'
        },
        {
          id: 'ch1-4',
          label: 'We track why non-buyers did not proceed (budget, distance, timeline, approval).'
        }
      ]
    },
    keyTakeaways: [
      'Low Cost Per Lead is a vanity metric if your sales team is calling unqualified browsers.',
      'Higher-intent leads cost more per form submission but dramatically reduce your Cost Per Site Visit.',
      'Real estate growth requires aligning ad filtering, rapid WhatsApp clarity, and disciplined qualification.'
    ]
  },
  {
    id: 'chapter-2',
    number: 2,
    indexLabel: '02',
    title: "Understand Your Buyer's Psychology",
    shortTitle: "Buyer's Psychology",
    category: 'Buyer Intelligence',
    readingTime: '7 min read',
    summary: 'Decode the fears, family dynamics, and legal trust triggers that drive property decisions across Tamil Nadu.',
    openingQuote:
      'Nobody buys a plot or villa because of an ad discount. They buy when their fear of making a costly mistake becomes smaller than their confidence in your project.',
    leadParagraph:
      'Buying real estate in Tamil Nadu is rarely an impulse purchase made by one individual. For most families, a plot, apartment, or independent villa represents five to fifteen years of savings, bank EMI commitment, and social pride. When builders market property using generic promotional slogans, they miss the real psychological conversation happening inside the buyer’s home.',
    diagramId: 'buyer-psychology-matrix',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'The Four Core Buyer Archetypes in Tamil Nadu',
        paragraphs: [
          'Every layout or residential project attracts distinct buyer segments. Writing one generic ad for everyone dilutes your message. Instead, identify which of these four buyer profiles makes up 80% of your actual registrations:'
        ],
        bulletPoints: [
          {
            title: '1. The First-Time Salaried Family Buyer',
            detail: 'Typically IT professionals, bank staff, teachers, or private-sector managers aged 28–42. Driven by school proximity, commute clarity, bank loan eligibility (SBI/HDFC/LIC), and zero legal ambiguity.'
          },
          {
            title: '2. The Local Business Owner & Upgrader',
            detail: 'Traders, textile/manufacturing owners, and medical or legal professionals upgrading from an older neighbourhood to a secure gated community. They value road width, groundwater quality, Vaastu orientation, and neighbourhood prestige.'
          },
          {
            title: '3. The Appreciation & Land-Banking Investor',
            detail: 'Buyers investing ₹10L–₹45L in growth corridors like OMR, Oragadam, Sriperumbudur, Saravanampatti, Hosur, or Madurai Ring Road. They scrutinize entry price per sq.ft., upcoming infrastructure, and 3-to-5-year resale liquidity.'
          },
          {
            title: '4. The NRI & Outstation Tamil Family',
            detail: 'Working in the Gulf, Singapore, Europe, or the US, buying for parents or retirement. Their #1 fear is remote documentation fraud; they require crystal-clear video walkthroughs, RERA numbers, and parent document transparency.'
          }
        ]
      },
      {
        heading: 'The Five Silent Fears That Block Site Visits',
        paragraphs: [
          'Before a serious buyer gives you their Sunday morning, five silent questions run through their mind. If your ads, landing page, and WhatsApp follow-up do not answer these proactively, the buyer simply stops responding — not because they lack money, but because uncertainty feels unsafe.',
          'Notice how rarely buyers ask these questions openly on the first phone call. Culturally, many Tamil Nadu buyers stay polite on the call ("I will check with family and tell you") while quietly rejecting projects that feel vague on approvals or hidden charges.'
        ],
        figure: {
          src: EDITORIAL_IMAGES.gatedCommunity,
          alt: 'Newly developed gated residential villa avenue in Tamil Nadu at golden hour',
          figureNumber: 'Fig 2.1',
          caption: 'Visible on-ground infrastructure — blacktop roads, avenue lighting, clear boundary markings, and lived-in neighbourhood warmth — lowers psychological risk far faster than 3D renders alone.'
        },
        table: {
          caption: 'Fig 2.2 — Buyer Fears vs. Trust Proof You Must Publish',
          headers: ['Silent Buyer Fear', 'What Causes Doubt', 'Trust Proof That Resolves It'],
          rows: [
            ['Legal & Title Risk', 'Vague "Approved Plots" claims without numbers', 'Display exact DTCP / CMDA & RERA approval numbers openly'],
            ['Hidden Extra Costs', 'Only showing base sq.ft. rate with surprise registration extras', 'Share clear all-inclusive estimate sheet (plot + guideline + corpus)'],
            ['Over-Promised Location', '"10 mins from IT Park" that is actually 40 mins in traffic', 'Share real Google Maps pin & verified landmark distances'],
            ['Slow Development', 'Empty barren land with promises of future clubhouse', 'Show actual on-site drone video of roads, EB poles, and drainage'],
            ['Family Disagreement', 'One spouse likes it, parents have Vaastu or water concerns', 'Send a shareable 60-second family summary video on WhatsApp']
          ]
        }
      },
      {
        heading: 'Selling to the Real Decision Committee',
        paragraphs: [
          'In South Indian real estate, the person who submits the Facebook lead form is often the researcher — not the sole signatory. The father checks the legal title and groundwater; the spouse evaluates schools, ventilation, and kitchen layout; a trusted relative or bank manager validates the per-sq.ft. rate.',
          'Smart builders design their WhatsApp brochure and short project videos so the enquirer can forward them cleanly into their family WhatsApp group. When your material answers the family’s questions without needing a salesperson in the room, your site visit show-up rate doubles.'
        ]
      }
    ],
    checklist: {
      id: 'ch2-psychology',
      title: 'Chapter 2 Trust Asset Check',
      subtitle: 'Verify that your marketing kit resolves buyer doubts before the first site visit.',
      items: [
        {
          id: 'ch2-1',
          label: 'DTCP / CMDA / RERA approval numbers are visible in our brochure and ads.'
        },
        {
          id: 'ch2-2',
          label: 'We have a 60-second real on-site video (not just 3D renders) ready for WhatsApp.'
        },
        {
          id: 'ch2-3',
          label: 'Our exact Google Maps site location pin and 3 nearby landmarks are documented.'
        },
        {
          id: 'ch2-4',
          label: 'We clearly list approved banks (SBI, HDFC, ICICI, LIC HFL) for loan confidence.'
        }
      ]
    },
    keyTakeaways: [
      'Property buyers move forward when perceived risk drops — not when pressured with fake urgency.',
      'Every ad and WhatsApp asset should be built to survive scrutiny inside a family WhatsApp group.',
      'Real site footage, exact approval IDs, and honest travel distances outperform flashy graphic claims.'
    ]
  },
  {
    id: 'chapter-3',
    number: 3,
    indexLabel: '03',
    title: "Understand Your Buyer's Journey",
    shortTitle: "Buyer's Journey",
    category: 'Conversion Architecture',
    readingTime: '6 min read',
    summary: 'Map the five distinct stages a Tamil Nadu property buyer moves through from first Instagram scroll to deed registration.',
    openingQuote:
      'Asking a Stage-1 scroller to pay a token advance on the first call is like proposing marriage before introducing yourself.',
    leadParagraph:
      'Most real estate friction happens because marketing and sales operate out of sync with where the buyer actually is. A homeowner scrolling Instagram after dinner is in Stage 1 (Curiosity), yet the next morning a telecaller speaks to them as if they are in Stage 4 (Ready to Book Today). Understanding the complete 5-stage buyer journey lets you match the right message to the right moment.',
    diagramId: 'buyer-journey-interactive',
    diagramPlacementAfterSection: 0,
    sections: [
      {
        heading: 'The Five Stages From Scroll to Registration',
        paragraphs: [
          'Property purchases follow a predictable 30-to-120-day psychological arc. Even "fast" buyers who book within two weeks still pass mentally through all five stages below — they simply complete them faster because they started researching months earlier. Click any stage in the interactive diagram below to inspect buyer mindset, common deal-killers, and your exact next move.'
        ]
      },
      {
        heading: 'Why 80% of Sales Are Lost Between Stage 2 and Stage 4',
        paragraphs: [
          'Look closely at what happens right after a buyer submits a lead form (end of Stage 2). They are actively comparing three to five projects in the same corridor. Builder A sends a 14MB blurry PDF brochure and calls four times asking "When will you visit?". Builder B sends a crisp 1-page fact sheet, a 45-second real site walkthrough video, the exact Google Maps pin, and invites the buyer to a structured 20-minute weekend visit.',
          'Builder B wins the visit not because their land is dramatically cheaper, but because they guided the buyer effortlessly from Stage 2 (Discovery) through Stage 3 (Trust Verification) into Stage 4 (Physical Site Visit).'
        ],
        callout: {
          label: 'The Golden Journey Rule',
          text: 'Your ad does not sell the property — your ad sells the inquiry. Your WhatsApp brief sells the phone conversation. Your phone conversation sells the site visit. Your site visit sells the booking.'
        }
      },
      {
        heading: 'Designing a Frictionless Site Visit Experience (Stage 4)',
        paragraphs: [
          'When a family finally commits their Saturday or Sunday to travel 15–30 kilometres to inspect your project, every detail reinforces or breaks trust:'
        ],
        bulletPoints: [
          {
            title: 'Pre-Visit Confirmation (Evening Before)',
            detail: 'Send a concise WhatsApp reminder with the exact pin, site contact name, and parking/shade confirmation.'
          },
          {
            title: 'Structured 25-Minute On-Site Walkthrough',
            detail: 'Start at the entrance arch and approach road, walk the specific plot/unit matching their budget, verify Vaastu/facing, and end at the documentation table.'
          },
          {
            title: 'Transparent Legal & Pricing Folder',
            detail: 'Keep a neat printed file of DTCP/CMDA/RERA approvals, FMB sketch, layout copy, and a written cost sheet ready on site so buyers never feel rushed or misled.'
          }
        ]
      }
    ],
    keyTakeaways: [
      'Each marketing step has only one job: advance the buyer cleanly to the very next stage.',
      'Most lost bookings occur in Stage 3 (Trust Evaluation) due to poor WhatsApp follow-up assets.',
      'A calm, well-prepared physical site visit converts twice as many families as high-pressure closing scripts.'
    ]
  },
  {
    id: 'chapter-4',
    number: 4,
    indexLabel: '04',
    title: 'Stop Calling Every Lead Again and Again',
    shortTitle: 'Stop Blind Cold-Calling',
    category: 'Follow-Up System',
    readingTime: '6 min read',
    summary: 'Replace annoying daily reminder calls with a respectful, value-led WhatsApp and call cadence that earns callbacks.',
    openingQuote:
      'When your only follow-up message is "Sir, any update?", you train serious buyers to save your number as spam.',
    leadParagraph:
      'Walk into almost any real estate sales floor at 11:00 AM and you will hear the exact same script repeated fifty times: "Hello sir, you enquired about our plots last week, have you decided?" After two such calls, even an interested buyer stops answering. Repetitive chasing lowers your brand status from trusted property developer to desperate telemarketer.',
    diagramId: 'followup-cadence',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'Why Relentless Calling Backfires With Quality Buyers',
        paragraphs: [
          'Affluent and salaried buyers are busy during working hours. They attend meetings, drive in traffic, manage businesses, and discuss major financial commitments only on evenings or weekends. Calling a buyer five times in three days without offering new information creates psychological resistance.',
          'Instead of chasing for an update, shift to Value-Led Follow-Up: every single touchpoint must deliver one useful piece of clarity that helps the buyer move closer to a confident decision.'
        ]
      },
      {
        heading: 'The 14-Day Value-Led Follow-Up Blueprint',
        paragraphs: [
          'Use this disciplined, respectful schedule for every qualified prospect who has not yet visited the site. Notice how each touchpoint gives genuine value — never begging for a visit:'
        ],
        table: {
          caption: 'Fig 4.1 — Non-Pushy 14-Day WhatsApp & Call Rhythm',
          headers: ['Timing', 'Channel', 'Purpose & Value Shared'],
          rows: [
            ['Within 5 Mins', 'WhatsApp', 'Project Fact Card: starting price, sizes, DTCP/RERA ID, exact Google Maps pin'],
            ['Within 15 Mins', 'Phone Call', 'Warm 3-minute 5-Question Qualification Call (never a 15-minute monologue)'],
            ['Day 2 (Evening)', 'WhatsApp', '45-second real site video showing approach road, compound wall, and surroundings'],
            ['Day 4', 'Phone Call', 'Brief check-in: "Did you get a chance to check the location pin with family?"'],
            ['Day 6', 'WhatsApp', 'Transparent Cost & EMI Sheet (e.g., 20% down payment + monthly EMI sample)'],
            ['Day 9', 'WhatsApp', 'Social Proof: Photo of recent plot registration or construction progress update'],
            ['Day 12', 'Phone Call', 'Weekend site visit slot invitation (Saturday 10 AM or Sunday 4 PM option)'],
            ['Day 14', 'WhatsApp', 'Respectful Close-Loop message keeping the door open without pressure']
          ]
        }
      },
      {
        heading: 'WhatsApp Messages That Actually Get Replies',
        paragraphs: [
          'Long paragraphs with 25 emojis look like forwarded spam and go unread. Keep every WhatsApp follow-up concise, clean, and structured around one specific question:'
        ],
        script: {
          label: 'High-Response Day 14 Message Template',
          context: 'Send when a warm buyer went quiet after initial interest — preserves authority and sparks honest replies.',
          lines: [
            {
              speaker: 'Sales Advisor',
              text: 'Hello [Buyer Name], this is [Your Name] from [Project Name]. I don’t want to crowd your phone with calls. Are you still shortlisting properties around [Locality] for the next 2–3 months, or have you paused your search for now? Just reply 1 (Still exploring) or 2 (Paused for later) so I update my notes accordingly.'
            }
          ]
        }
      }
    ],
    checklist: {
      id: 'ch4-followup',
      title: 'Chapter 4 Action Checklist: Upgrade Your Follow-Up Habit',
      subtitle: 'Equip your sales team with these four assets before launching your next campaign.',
      items: [
        {
          id: 'ch4-1',
          label: 'Prepare a 1-image Project Fact Card (price, approval ID, landmarks, sizes).'
        },
        {
          id: 'ch4-2',
          label: 'Record one 45-second smartphone walkthrough video of the actual site.'
        },
        {
          id: 'ch4-3',
          label: 'Create a simple Sample Bank Loan & EMI table for your 2 most popular units.'
        },
        {
          id: 'ch4-4',
          label: 'Enforce the "No Empty Check-In Calls" rule — every follow-up shares 1 new insight.'
        }
      ]
    },
    keyTakeaways: [
      'Persistence without value irritates buyers; structured value builds developer authority.',
      'Combine short WhatsApp proof assets with well-timed phone calls rather than dialing blindly every morning.',
      'A polite 1-or-2 option WhatsApp message revives quiet prospects better than five unanswered calls.'
    ]
  },
  {
    id: 'chapter-5',
    number: 5,
    indexLabel: '05',
    title: 'The 5-Question Buyer Qualification Framework',
    shortTitle: '5-Question Framework',
    category: 'Lead Qualification',
    readingTime: '8 min read',
    summary: 'Identify serious, budget-ready property buyers in under three minutes using five conversational diagnostic questions.',
    openingQuote:
      'Qualification is not an interrogation. It is a doctor’s diagnosis that saves both the buyer and your sales team from wasting weeks on the wrong property.',
    leadParagraph:
      'The fastest way to transform your conversion rate without increasing your ad spend by a single rupee is to fix your first three minutes on the phone. Most sales reps jump straight into reciting amenities — blacktop road, EB connection, park, children’s play area — before knowing whether the caller wants a ₹15 Lakh plot or a ₹90 Lakh villa. The 5-Question Buyer Qualification Framework gives your team instant clarity.',
    diagramId: 'qualification-examples',
    diagramPlacementAfterSection: 1,
    sections: [
      {
        heading: 'The Five Diagnostic Questions (Ask in Exact Order)',
        paragraphs: [
          'Train every telecaller and sales executive to ask these five natural, respectful questions on the very first call. Keep the tone consultative — like an advisor helping a family shortlist the right option:'
        ],
        bulletPoints: [
          {
            title: 'Question 1 — Purpose: "Are you looking to build/move in for your family, or is this mainly for investment?"',
            detail: 'End-users care deeply about schools, water, bus/highway access, and livable neighbourhoods. Investors care about entry rate per sq.ft., corridor catalysts, and appreciation.'
          },
          {
            title: 'Question 2 — Location & Configuration Fit: "Which specific areas are you comparing, and what plot size or BHK fits your family?"',
            detail: 'Confirms immediately whether your project corridor and inventory (e.g., 1,200 sq.ft. plot or 3BHK villa) actually match their requirement.'
          },
          {
            title: 'Question 3 — Timeline: "If you find the right approved property, are you planning to finalize within the next 30–60 days, or later this year?"',
            detail: 'Separates immediate site-visit priorities from long-term nurture leads without making the buyer feel pressured.'
          },
          {
            title: 'Question 4 — Budget & Funding Clarity: "Our options here range from ₹[Min] to ₹[Max]. Does that align with your planned budget, and are you looking at self-funding or a bank loan?"',
            detail: 'Anchoring your price range first makes budget confirmation polite and comfortable. Knowing cash vs. loan readiness reveals real buying capacity.'
          },
          {
            title: 'Question 5 — Decision Authority: "Apart from yourself, who else from your family will want to see the site before finalizing?"',
            detail: 'Ensures you schedule the site visit when the spouse or parents can attend — preventing endless "I liked it, now I must bring my father next month" delays.'
          }
        ]
      },
      {
        heading: 'Real Tamil Nadu Qualification Examples & Live Qualifier',
        paragraphs: [
          'Below are three real-world buyer profiles encountered daily by Tamil Nadu builders, followed by an interactive 5-Question Qualifier you and your calling team can test right now to practice instant lead grading.'
        ]
      },
      {
        heading: 'How to Open the Call Smoothly (20-Second Opener)',
        paragraphs: [
          'A sharp, courteous opening earns permission to ask all five questions effortlessly:'
        ],
        script: {
          label: 'Recommended First-Call Opener',
          context: 'Use within 15 minutes of receiving a Meta Lead Form or WhatsApp inquiry.',
          lines: [
            {
              speaker: 'Advisor',
              text: 'Vanakkam [Name], this is [Your Name] calling from [Builder/Project Name] regarding the DTCP plots near [Landmark] that you enquired about just now. Is this a good two minutes to speak?'
            },
            {
              speaker: 'Buyer',
              text: 'Yes, tell me the price and exact location.'
            },
            {
              speaker: 'Advisor',
              text: 'Certainly — our approved plots start at ₹[Price] for [Size] sq.ft., located [X] km from [Landmark], and I’ve just sent the pin on WhatsApp. So I share only the exact plot options relevant to you, may I ask if you’re looking for own construction or investment?'
            }
          ]
        }
      }
    ],
    keyTakeaways: [
      'Always answer the buyer’s basic price/location question briefly first, then transition smoothly into the 5 questions.',
      'Purpose, Location Fit, Timeline, Budget Clarity, and Family Decision Makers tell you everything you need in 3 minutes.',
      'Never book a site visit with a solo decision researcher if the real decision-maker can join on the weekend.'
    ]
  }
];
