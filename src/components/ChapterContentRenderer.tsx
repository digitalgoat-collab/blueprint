import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Building2 } from 'lucide-react';
import type { Chapter, ChapterDiagramId } from '../data/types';
import { InteractiveChecklist } from './InteractiveChecklist';
import {
  BuyerPsychologyMatrixDiagram,
  FollowUpCadenceDiagram,
  InteractiveBuyerJourneyDiagram,
  LeadTrapComparisonDiagram,
} from './diagrams/EarlyChapterDiagrams';
import {
  AdAnatomyComparisonDiagram,
  MetaSystemArchitectureDiagram,
  PriorityPipelineDiagram,
  QualificationExamplesAndSimulator,
  SevenDayInteractiveTracker,
} from './diagrams/LaterChapterDiagrams';
import { GoatStarterPackageSection } from './GoatStarterPackageSection';

interface ChapterContentRendererProps {
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  isRead: boolean;
  checkedIds: Record<string, boolean>;
  onToggleChecklist: (id: string) => void;
  onResetChecklistGroup: (ids: string[]) => void;
  onMarkChapterRead: (chapterId: string) => void;
  onNavigateChapter: (chapterId: string) => void;
  onBookStrategyClick: () => void;
}

function EditorialFigureCard({
  src,
  alt,
  figureNumber,
  caption,
}: {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="my-8 print-avoid-break">
      <div className="overflow-hidden border border-[#E5E5E5] bg-[#F5F5F5] aspect-[16/9]">
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F4F4] p-6 text-center">
            <Building2 className="h-8 w-8 text-[#999999]" />
            <p className="mt-2 font-display text-sm font-bold text-[#111111]">{figureNumber}</p>
            <p className="mt-1 max-w-md text-xs text-[#666666]">{alt}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-2 text-xs text-[#666666] leading-relaxed">
        <span className="font-mono font-semibold text-[#111111]">{figureNumber}</span>
        <span aria-hidden="true">·</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

export function ChapterContentRenderer({
  chapter,
  prevChapter,
  nextChapter,
  isRead,
  checkedIds,
  onToggleChecklist,
  onResetChecklistGroup,
  onMarkChapterRead,
  onNavigateChapter,
  onBookStrategyClick,
}: ChapterContentRendererProps) {
  const renderDiagram = (diagramId: ChapterDiagramId) => {
    switch (diagramId) {
      case 'lead-trap-comparison':
        return <LeadTrapComparisonDiagram />;
      case 'buyer-psychology-matrix':
        return <BuyerPsychologyMatrixDiagram />;
      case 'buyer-journey-interactive':
        return <InteractiveBuyerJourneyDiagram />;
      case 'followup-cadence':
        return <FollowUpCadenceDiagram />;
      case 'qualification-examples':
        return <QualificationExamplesAndSimulator />;
      case 'priority-pipeline':
        return <PriorityPipelineDiagram />;
      case 'ad-anatomy-comparison':
        return <AdAnatomyComparisonDiagram />;
      case 'meta-system-architecture':
        return <MetaSystemArchitectureDiagram />;
      case 'seven-day-tracker':
        return (
          <SevenDayInteractiveTracker
            checkedIds={checkedIds}
            onToggle={onToggleChecklist}
            onResetGroup={onResetChecklistGroup}
          />
        );
      case 'goat-starter-package':
        return (
          <GoatStarterPackageSection onBookStrategyClick={onBookStrategyClick} compact />
        );
      default:
        return null;
    }
  };

  return (
    <article className="mx-auto max-w-[820px]">
      {/* Chapter Editorial Header */}
      <header className="border-b border-[#111111] pb-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#666666]">
          <span className="font-semibold text-[#E50914] tabular-nums">
            CHAPTER {chapter.indexLabel} OF 10
          </span>
          <span aria-hidden="true">·</span>
          <span>{chapter.category}</span>
          <span aria-hidden="true">·</span>
          <span>{chapter.readingTime}</span>
          {isRead && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#111111]">
                <Check className="h-3.5 w-3.5 text-[#E50914]" />
                Read
              </span>
            </>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.12] text-[#111111]">
          {chapter.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#555555] max-w-[65ch]">
          {chapter.summary}
        </p>
      </header>

      {/* Editorial Pull Quote (top & bottom hairline rules, no thick left bar) */}
      <blockquote className="my-9 border-y border-[#E5E5E5] py-6">
        <p className="font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#111111]">
          “{chapter.openingQuote}”
        </p>
      </blockquote>

      {/* Lead Opening Paragraph with Subtle Editorial Drop Cap */}
      <p className="max-w-[68ch] text-[16px] sm:text-[17px] leading-[1.82] text-[#222222] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-extrabold first-letter:leading-none first-letter:text-[#E50914]">
        {chapter.leadParagraph}
      </p>

      {/* Structured Sections */}
      <div className="mt-10 space-y-12">
        {chapter.sections.map((section, idx) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#111111]">
              {section.heading}
            </h2>

            <div className="mt-4 space-y-4 max-w-[68ch]">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[15.5px] sm:text-[16px] leading-[1.8] text-[#2B2B2B]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured Editorial Bullet Points */}
            {section.bulletPoints && section.bulletPoints.length > 0 && (
              <ul className="mt-6 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
                {section.bulletPoints.map((point) => (
                  <li key={point.title} className="py-4">
                    <h3 className="font-display text-base font-bold text-[#111111]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#444444] max-w-[65ch]">
                      {point.detail}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            {/* Editorial Callout Box (all-around hairline border, subtle neutral surface) */}
            {section.callout && (
              <aside className="mt-7 border border-[#111111] bg-[#F8F8F8] p-5 sm:p-6 print-avoid-break">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E50914]">
                  {section.callout.label}
                </p>
                <p className="mt-2 font-display text-base sm:text-lg font-bold leading-snug text-[#111111]">
                  {section.callout.text}
                </p>
              </aside>
            )}

            {/* Editorial Figure Image */}
            {section.figure && (
              <EditorialFigureCard
                src={section.figure.src}
                alt={section.figure.alt}
                figureNumber={section.figure.figureNumber}
                caption={section.figure.caption}
              />
            )}

            {/* Tabular Comparison / Reference Table */}
            {section.table && (
              <div className="mt-7 print-avoid-break">
                {section.table.caption && (
                  <p className="mb-2.5 font-mono text-xs text-[#666666]">
                    {section.table.caption}
                  </p>
                )}
                <div className="overflow-x-auto border border-[#E5E5E5]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#111111] bg-[#111111] text-white">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3.5 font-display text-xs font-bold uppercase tracking-wider"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E5] bg-white">
                      {section.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-white'}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 align-top leading-relaxed tabular-nums ${
                                cIdx === 0
                                  ? 'font-semibold text-[#111111]'
                                  : 'text-[#333333]'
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
              </div>
            )}

            {/* Conversation Script Block */}
            {section.script && (
              <div className="mt-7 border border-[#E5E5E5] bg-[#F8F8F8] p-5 sm:p-6 print-avoid-break">
                <div className="border-b border-[#E5E5E5] pb-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E50914]">
                    {section.script.label}
                  </p>
                  <p className="mt-1 text-xs text-[#666666]">{section.script.context}</p>
                </div>
                <div className="mt-4 space-y-3.5">
                  {section.script.lines.map((line, lIdx) => (
                    <div key={lIdx} className="text-sm leading-relaxed">
                      <span className="font-mono text-xs font-semibold uppercase text-[#111111] mr-2">
                        {line.speaker}:
                      </span>
                      <span className="text-[#222222]">“{line.text}”</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Embedded Chapter Diagram positioned cleanly inside the narrative */}
            {idx === chapter.diagramPlacementAfterSection && renderDiagram(chapter.diagramId)}
          </section>
        ))}
      </div>

      {/* Interactive Chapter Checklist (when chapter includes one) */}
      {chapter.checklist && (
        <InteractiveChecklist
          checklist={chapter.checklist}
          checkedIds={checkedIds}
          onToggle={onToggleChecklist}
          onResetGroup={onResetChecklistGroup}
        />
      )}

      {/* Chapter Key Takeaways Summary */}
      <section
        aria-label={`Chapter ${chapter.number} Key Takeaways`}
        className="mt-12 border-t-2 border-[#111111] pt-7 print-avoid-break"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E50914]">
            Chapter {chapter.indexLabel} · Key Takeaways
          </p>
          <button
            type="button"
            onClick={() => onMarkChapterRead(chapter.id)}
            className={`no-print inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914] ${
              isRead
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#111111] bg-white text-[#111111] hover:bg-[#F5F5F5]'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            {isRead ? 'Marked as Completed' : 'Mark Chapter Complete'}
          </button>
        </div>

        <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {chapter.keyTakeaways.map((takeaway, idx) => (
            <li
              key={idx}
              className="border border-[#E5E5E5] bg-[#F8F8F8] p-4 flex flex-col justify-between"
            >
              <span className="font-mono text-xs font-bold text-[#E50914] tabular-nums">
                0{idx + 1}
              </span>
              <p className="mt-2 text-sm leading-relaxed font-medium text-[#111111]">
                {takeaway}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Previous & Next Chapter Navigation */}
      <nav
        aria-label="Chapter Pagination"
        className="no-print mt-12 border-t border-[#E5E5E5] pt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {prevChapter ? (
          <button
            type="button"
            onClick={() => onNavigateChapter(prevChapter.id)}
            className="group flex flex-col items-start justify-between border border-[#E5E5E5] bg-white p-5 text-left hover:border-[#111111] transition-colors min-h-[88px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#666666] group-hover:text-[#E50914] transition-colors">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous · Chapter {prevChapter.indexLabel}
            </span>
            <span className="mt-2 font-display text-sm sm:text-base font-bold text-[#111111]">
              {prevChapter.shortTitle}
            </span>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextChapter ? (
          <button
            type="button"
            onClick={() => {
              onMarkChapterRead(chapter.id);
              onNavigateChapter(nextChapter.id);
            }}
            className="group flex flex-col items-end justify-between border border-[#111111] bg-[#111111] p-5 text-right text-white hover:bg-[#E50914] hover:border-[#E50914] transition-colors min-h-[88px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-300 group-hover:text-white transition-colors">
              Next · Chapter {nextChapter.indexLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-2 font-display text-sm sm:text-base font-bold text-white">
              {nextChapter.shortTitle}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onBookStrategyClick}
            className="group flex flex-col items-end justify-between border border-[#E50914] bg-[#E50914] p-5 text-right text-white hover:bg-[#C20710] transition-colors min-h-[88px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/90">
              Final Step · GOAT Starter Package
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-2 font-display text-sm sm:text-base font-bold text-white">
              Book Free Strategy Discussion
            </span>
          </button>
        )}
      </nav>
    </article>
  );
}
