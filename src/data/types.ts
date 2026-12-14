export type ChapterDiagramId =
  | 'lead-trap-comparison'
  | 'buyer-psychology-matrix'
  | 'buyer-journey-interactive'
  | 'followup-cadence'
  | 'qualification-examples'
  | 'priority-pipeline'
  | 'ad-anatomy-comparison'
  | 'meta-system-architecture'
  | 'seven-day-tracker'
  | 'goat-starter-package';

export interface TableColumnData {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface EditorialFigure {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
}

export interface ScriptBlock {
  label: string;
  context: string;
  lines: { speaker: string; text: string }[];
}

export interface ChapterSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: { title: string; detail: string }[];
  callout?: {
    label: string;
    text: string;
  };
  table?: TableColumnData;
  script?: ScriptBlock;
  figure?: EditorialFigure;
}

export interface ChapterChecklist {
  id: string;
  title: string;
  subtitle: string;
  items: {
    id: string;
    label: string;
    detail?: string;
  }[];
}

export interface Chapter {
  id: string;
  number: number;
  indexLabel: string;
  title: string;
  shortTitle: string;
  category: string;
  readingTime: string;
  summary: string;
  openingQuote: string;
  leadParagraph: string;
  sections: ChapterSection[];
  diagramId: ChapterDiagramId;
  diagramPlacementAfterSection: number;
  checklist?: ChapterChecklist;
  keyTakeaways: string[];
}
