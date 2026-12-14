import { CHAPTERS_PART_1, EDITORIAL_IMAGES } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import type { Chapter } from './types';

export { EDITORIAL_IMAGES };
export type * from './types';

export const CHAPTERS: Chapter[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export const SEVEN_DAY_PLAN = [
  {
    day: 1,
    dayLabel: 'Day 01',
    title: 'Audit Last 30 Days & Calculate Real Cost Per Site Visit',
    duration: '45 mins',
    objective: 'Replace Cost Per Lead illusions with real site-visit economics.',
    tasks: [
      { id: 'd1-t1', label: 'Export all leads received in the past 30 days across Meta, portals, and walk-ins.' },
      { id: 'd1-t2', label: 'Count exact physical family site visits completed and divide total ad spend by visits.' },
      { id: 'd1-t3', label: 'List the top 3 reasons buyers said no (budget, distance, approval, or financing).' }
    ]
  },
  {
    day: 2,
    dayLabel: 'Day 02',
    title: 'Assemble Your Project Buyer Fact Kit',
    duration: '45 mins',
    objective: 'Prepare instant trust assets for family WhatsApp groups.',
    tasks: [
      { id: 'd2-t1', label: 'Compile exact DTCP / CMDA / RERA approval numbers and approved bank loan list.' },
      { id: 'd2-t2', label: 'Verify accurate Google Maps pin and real driving times to 3 major landmarks.' },
      { id: 'd2-t3', label: 'Create a clean 1-page transparent price range & sample EMI sheet.' }
    ]
  },
  {
    day: 3,
    dayLabel: 'Day 03',
    title: 'Train Sales Team on the 5-Question Qualification Script',
    duration: '45 mins',
    objective: 'Turn 15-minute unfocused pitches into 3-minute diagnostic calls.',
    tasks: [
      { id: 'd3-t1', label: 'Print the 5-Question Qualification sheet and place it at every calling desk.' },
      { id: 'd3-t2', label: 'Run 3 live mock role-play calls with your telecallers covering plots, villas, or flats.' },
      { id: 'd3-t3', label: 'Enforce the 15-minute first-response rule for all working-hour inquiries.' }
    ]
  },
  {
    day: 4,
    dayLabel: 'Day 04',
    title: 'Install the A / B / C Lead Priority Sheet & WhatsApp Templates',
    duration: '45 mins',
    objective: 'Protect 70% of daily sales time for Grade A hot buyers.',
    tasks: [
      { id: 'd4-t1', label: 'Set up the Google Sheet with Budget, Timeline, Grade (A/B/C), and Next Action Date.' },
      { id: 'd4-t2', label: 'Save the 14-day Value-Led WhatsApp message templates inside WhatsApp Business Quick Replies.' },
      { id: 'd4-t3', label: 'Schedule a mandatory 5-minute evening review of daily Grade A leads.' }
    ]
  },
  {
    day: 5,
    dayLabel: 'Day 05',
    title: 'Shoot 3 Real Site Videos & Brief High-Intent Ad Posters',
    duration: '60 mins',
    objective: 'Produce authentic creatives that filter for serious regional buyers.',
    tasks: [
      { id: 'd5-t1', label: 'Record a 30-second highway-to-entrance route clip and a 45-second on-site walkthrough.' },
      { id: 'd5-t2', label: 'Shoot crisp daylight photos of roads, entrance arch, boundary stones, and surroundings.' },
      { id: 'd5-t3', label: 'Ensure every poster includes Locality Hook, Starting Price, Approval ID, and clear CTA.' }
    ]
  },
  {
    day: 6,
    dayLabel: 'Day 06',
    title: 'Launch Higher-Intent Meta Ads Campaign',
    duration: '45 mins',
    objective: 'Switch from generic boosting to structured buyer-intent lead generation.',
    tasks: [
      { id: 'd6-t1', label: 'Build a Leads campaign in Meta Ads Manager targeting commuter/residential buyer hubs.' },
      { id: 'd6-t2', label: 'Configure Higher-Intent Instant Form with Budget Bracket & Timeline questions.' },
      { id: 'd6-t3', label: 'Activate a 20% retargeting ad set showing site progress and buyer trust proof.' }
    ]
  },
  {
    day: 7,
    dayLabel: 'Day 07',
    title: 'Review First 72-Hour Lead Quality & Optimize',
    duration: '45 mins',
    objective: 'Cut junk-producing ads early and double down on Grade A winners.',
    tasks: [
      { id: 'd7-t1', label: 'Audit which ad creative delivered the highest ratio of Grade A & B leads (not cheapest CPL).' },
      { id: 'd7-t2', label: 'Pause creatives attracting out-of-budget clicks and reallocate spend to top performers.' },
      { id: 'd7-t3', label: 'Confirm weekend family site visits and verify site hospitality & legal folder readiness.' }
    ]
  }
] as const;
