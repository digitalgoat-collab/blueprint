import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  Download,
  List,
  Menu,
  X,
} from 'lucide-react';
import { AGENCY_CONFIG } from './config/agencyConfig';
import { CHAPTERS, EDITORIAL_IMAGES } from './data/chapters';
import { ChapterContentRenderer } from './components/ChapterContentRenderer';
import { GoatStarterPackageSection } from './components/GoatStarterPackageSection';
import { WhatsAppBookingModal } from './components/WhatsAppBookingModal';
import { PdfExportModal } from './components/PdfExportModal';
import { PrintFullBookView } from './components/PrintFullBookView';

type ActiveView = 'home' | 'reader';

const STORAGE_CHECKS_KEY = 'tdg_blueprint_checklist_v1';
const STORAGE_READ_KEY = 'tdg_blueprint_read_chapters_v1';
const STORAGE_LAST_CHAPTER_KEY = 'tdg_blueprint_last_chapter_v1';

function loadStoredRecord(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [view, setView] = useState<ActiveView>('home');
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (typeof window === 'undefined') return CHAPTERS[0].id;
    const saved = window.localStorage.getItem(STORAGE_LAST_CHAPTER_KEY);
    return CHAPTERS.some((c) => c.id === saved) ? (saved as string) : CHAPTERS[0].id;
  });

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() =>
    loadStoredRecord(STORAGE_CHECKS_KEY)
  );
  const [readChapters, setReadChapters] = useState<Record<string, boolean>>(() =>
    loadStoredRecord(STORAGE_READ_KEY)
  );

  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [coverImgError, setCoverImgError] = useState(false);

  // Persist interactive checklist states
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CHECKS_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore quota errors
    }
  }, [checkedIds]);

  // Persist completed chapters
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_READ_KEY, JSON.stringify(readChapters));
    } catch {
      // Ignore quota errors
    }
  }, [readChapters]);

  // Persist active chapter bookmark
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LAST_CHAPTER_KEY, activeChapterId);
    } catch {
      // Ignore quota errors
    }
  }, [activeChapterId]);

  // Reading progress bar tracking scroll depth cleanly
  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollPercent(0);
        return;
      }
      const ratio = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
      setScrollPercent(ratio);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [view, activeChapterId]);

  const activeChapterIndex = useMemo(
    () => Math.max(0, CHAPTERS.findIndex((c) => c.id === activeChapterId)),
    [activeChapterId]
  );

  const activeChapter = CHAPTERS[activeChapterIndex];
  const prevChapter = activeChapterIndex > 0 ? CHAPTERS[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex < CHAPTERS.length - 1 ? CHAPTERS[activeChapterIndex + 1] : null;

  const completedChapterCount = CHAPTERS.filter((c) => readChapters[c.id]).length;

  const openChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setView('reader');
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHomeSection = (sectionId?: string) => {
    setView('home');
    setMobileDrawerOpen(false);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleToggleChecklist = (itemId: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const handleResetChecklistGroup = (itemIds: string[]) => {
    setCheckedIds((prev) => {
      const next = { ...prev };
      itemIds.forEach((id) => {
        delete next[id];
      });
      return next;
    });
  };

  const handleMarkChapterRead = (chapterId: string) => {
    setReadChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  // Compute progress bar percentage:
  // In reader mode, combine chapter progress + intra-chapter scroll smoothly
  const progressBarValue =
    view === 'reader'
      ? Math.min(
          100,
          Math.round(((activeChapterIndex + scrollPercent / 100) / CHAPTERS.length) * 100)
        )
      : scrollPercent;

  return (
    <>
      <div className="no-print min-h-screen bg-white text-[#111111] flex flex-col">
        {/* Sticky Top Bar — Strict 3-zone contract, compact height (56px) within 15% mobile cap */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#E5E5E5]">
          <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            {/* Zone 1: Single clean text element Brand Wordmark */}
            <button
              type="button"
              onClick={() => goHomeSection()}
              className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
            >
              THE DIGITAL <span className="text-[#E50914]">GOAT</span>
            </button>

            {/* Zone 2: 4 clean single-line navigation links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#555555]"
            >
              <button
                type="button"
                onClick={() => goHomeSection()}
                className={`hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'home' ? 'text-[#111111] font-semibold' : ''
                }`}
              >
                Cover
              </button>
              <button
                type="button"
                onClick={() => goHomeSection('table-of-contents')}
                className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contents
              </button>
              <button
                type="button"
                onClick={() => openChapter(activeChapterId)}
                className={`hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'reader' ? 'text-[#E50914] font-semibold' : ''
                }`}
              >
                Read Chapters
              </button>
              <button
                type="button"
                onClick={() => openChapter('chapter-10')}
                className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Starter Package
              </button>
            </nav>

            {/* Zone 3: 1 primary action on desktop, clean Menu trigger on mobile */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setPdfModalOpen(true)}
                className="hidden md:inline-flex items-center gap-2 bg-[#111111] px-4 py-2 text-xs font-display font-bold tracking-wide text-white hover:bg-[#E50914] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open chapters and navigation menu"
                className="md:hidden inline-flex items-center justify-center gap-1.5 border border-[#111111] px-3 py-2 text-xs font-display font-bold text-[#111111] min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Menu className="h-4 w-4" />
                <span>Chapters</span>
              </button>
            </div>
          </div>

          {/* Reading Progress Bar */}
          <div
            className="h-[3px] w-full bg-[#F0F0F0]"
            role="progressbar"
            aria-label="Reading progress"
            aria-valuenow={progressBarValue}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-[#E50914] transition-transform duration-150 origin-left"
              style={{ transform: `scaleX(${progressBarValue / 100})` }}
            />
          </div>
        </header>

        {/* Main Content Switcher with Smooth Page Transitions */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {view === 'home' ? (
              <motion.div
                key="home-view"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* 1. PREMIUM EDITORIAL COVER PAGE */}
                <section className="border-b border-[#E5E5E5] bg-white">
                  <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
                      {/* Left Editorial Cover Typography */}
                      <div className="lg:col-span-7 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#666666]">
                            <span className="font-semibold text-[#E50914]">
                              {AGENCY_CONFIG.agencyName}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Interactive Digital Publication</span>
                            <span aria-hidden="true">·</span>
                            <span>{AGENCY_CONFIG.targetRegion}</span>
                          </div>

                          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-[-0.03em] leading-[1.03] text-[#111111]">
                            THE REAL ESTATE{' '}
                            <span className="text-[#E50914]">BUYER BLUEPRINT</span>
                          </h1>

                          <p className="mt-6 font-display text-xl sm:text-2xl font-bold leading-snug text-[#222222] max-w-2xl">
                            {AGENCY_CONFIG.publicationSubtitle}
                          </p>

                          <p className="mt-5 text-base leading-[1.75] text-[#555555] max-w-[58ch]">
                            A practical 10-chapter acquisition and sales playbook written exclusively for real estate business owners, builders, layout promoters, and property developers across Tamil Nadu. Stop paying for low-intent inquiries and install a repeatable system that converts serious families into confirmed site visits.
                          </p>
                        </div>

                        {/* Dominant Cover CTA + Quiet Secondary Actions */}
                        <div className="mt-10 pt-8 border-t border-[#E5E5E5]">
                          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                            <button
                              type="button"
                              onClick={() => openChapter('chapter-1')}
                              className="inline-flex items-center justify-center gap-2.5 bg-[#E50914] px-8 py-4 text-sm font-display font-extrabold tracking-wide text-white hover:bg-[#C20710] transition-colors min-h-[54px] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                            >
                              <BookOpen className="h-4 w-4" />
                              <span>START READING</span>
                              <ArrowRight className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => goHomeSection('table-of-contents')}
                              className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#111111] hover:text-[#E50914] transition-colors py-3 whitespace-nowrap cursor-pointer"
                            >
                              <span>Explore All 10 Chapters</span>
                              <ChevronRight className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setPdfModalOpen(true)}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#555555] hover:text-[#111111] transition-colors py-3 whitespace-nowrap cursor-pointer"
                            >
                              <Download className="h-4 w-4" />
                              <span>Download PDF</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Right Architectural Monograph Cover Visual */}
                      <div className="lg:col-span-5 flex flex-col">
                        <div className="relative flex-1 min-h-[340px] lg:min-h-full overflow-hidden border border-[#111111] bg-[#111111]">
                          {!coverImgError ? (
                            <img
                              src={EDITORIAL_IMAGES.coverFacade}
                              alt="Contemporary luxury residential villa architecture in South India"
                              referrerPolicy="no-referrer"
                              onError={() => setCoverImgError(true)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-[#111111] p-8 text-center text-white">
                              <Building2 className="h-10 w-10 text-[#E50914]" />
                              <p className="mt-4 font-display text-2xl font-extrabold">
                                THE REAL ESTATE BUYER BLUEPRINT
                              </p>
                              <p className="mt-2 font-mono text-xs text-neutral-400">
                                {AGENCY_CONFIG.agencyName}
                              </p>
                            </div>
                          )}
                          {/* Measured contrast scrim at base for publication plate caption */}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6 text-white">
                            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E50914]">
                              Tamil Nadu Real Estate Edition
                            </p>
                            <p className="mt-1 font-display text-sm font-bold text-white">
                              Plots · Independent Villas · Gated Communities · Apartments
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Full-Width Editorial Publication Metadata Strip */}
                    <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#111111] pt-6 sm:grid-cols-4">
                      <div>
                        <p className="font-mono text-xs text-[#666666]">Chapters</p>
                        <p className="mt-1 font-display text-lg font-extrabold text-[#111111] tabular-nums">
                          10 Complete Guides
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#666666]">Core System</p>
                        <p className="mt-1 font-display text-lg font-extrabold text-[#111111]">
                          5-Question Qualifier
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#666666]">Execution Sprint</p>
                        <p className="mt-1 font-display text-lg font-extrabold text-[#111111] tabular-nums">
                          7-Day Action Plan
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#666666]">Your Progress</p>
                        <p className="mt-1 font-display text-lg font-extrabold text-[#E50914] tabular-nums">
                          {completedChapterCount} / 10 Read
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. CLICKABLE TABLE OF CONTENTS (ALL 10 CHAPTERS) */}
                <section
                  id="table-of-contents"
                  aria-label="Table of Contents"
                  className="bg-[#FAFAFA] border-b border-[#E5E5E5] py-16 sm:py-20"
                >
                  <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#111111] pb-6">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                          Table of Contents
                        </p>
                        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111]">
                          Inside The Blueprint
                        </h2>
                      </div>
                      <p className="text-sm text-[#555555] max-w-md">
                        Click any chapter below to open the interactive reader complete with buyer journey diagrams, qualification scripts, and checklists.
                      </p>
                    </div>

                    <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {CHAPTERS.map((chapter) => {
                        const isDone = Boolean(readChapters[chapter.id]);
                        return (
                          <li key={chapter.id}>
                            <button
                              type="button"
                              onClick={() => openChapter(chapter.id)}
                              className="group w-full h-full flex flex-col justify-between border border-[#E5E5E5] bg-white p-6 text-left hover:border-[#111111] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-3 font-mono text-xs">
                                  <span className="font-bold text-[#E50914] tabular-nums">
                                    CHAPTER {chapter.indexLabel}
                                  </span>
                                  <span className="text-[#666666]">
                                    {chapter.category} · {chapter.readingTime}
                                    {isDone ? ' · Completed' : ''}
                                  </span>
                                </div>

                                <h3 className="mt-3 font-display text-lg sm:text-xl font-extrabold leading-snug text-[#111111] group-hover:text-[#E50914] transition-colors">
                                  {chapter.title}
                                </h3>

                                <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                                  {chapter.summary}
                                </p>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-[#F0F0F0] pt-3.5">
                                <span className="font-mono text-xs font-semibold text-[#111111] group-hover:text-[#E50914] transition-colors">
                                  Read Chapter {chapter.indexLabel}
                                </span>
                                <ArrowRight className="h-4 w-4 text-[#111111] group-hover:translate-x-1 group-hover:text-[#E50914] transition-transform" />
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </section>

                {/* 3. FINAL CONVERSION SECTION — GOAT STARTER PACKAGE */}
                <section className="bg-white py-12 sm:py-16">
                  <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
                    <GoatStarterPackageSection
                      onBookStrategyClick={() => setWhatsAppModalOpen(true)}
                    />
                  </div>
                </section>
              </motion.div>
            ) : (
              /* INTERACTIVE 10-CHAPTER E-BOOK READER VIEW */
              <motion.div
                key={`reader-${activeChapter.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
              >
                {/* Compact Reader Breadcrumb & Mobile Chapter Switcher */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4 lg:hidden">
                  <div className="font-mono text-xs text-[#555555] tabular-nums">
                    Chapter {activeChapter.indexLabel} / 10 · {activeChapter.shortTitle}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(true)}
                    className="inline-flex items-center gap-1.5 border border-[#111111] px-3 py-2 text-xs font-display font-bold text-[#111111] min-h-[40px] cursor-pointer"
                  >
                    <List className="h-3.5 w-3.5" />
                    <span>All Chapters</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Sticky Desktop Left Chapter Navigation Rail */}
                  <aside
                    aria-label="Chapter Navigation"
                    className="hidden lg:block lg:col-span-4 xl:col-span-3"
                  >
                    <div className="sticky top-20 border border-[#E5E5E5] bg-[#FAFAFA] p-5">
                      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3.5">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-widest text-[#E50914] font-semibold">
                            Blueprint Index
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#666666] tabular-nums">
                            {completedChapterCount} of 10 completed
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => goHomeSection()}
                          className="text-xs font-medium text-[#555555] hover:text-[#111111] transition-colors cursor-pointer"
                        >
                          Cover
                        </button>
                      </div>

                      <nav className="mt-3 space-y-1">
                        {CHAPTERS.map((ch) => {
                          const isCurrent = ch.id === activeChapter.id;
                          const isDone = Boolean(readChapters[ch.id]);
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => openChapter(ch.id)}
                              className={`w-full flex items-start justify-between gap-2.5 px-3 py-2.5 text-left text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914] ${
                                isCurrent
                                  ? 'bg-[#111111] text-white font-semibold'
                                  : 'text-[#333333] hover:bg-[#EFEFEF] hover:text-[#111111]'
                              }`}
                            >
                              <span className="flex items-start gap-2.5">
                                <span
                                  className={`font-mono tabular-nums shrink-0 ${
                                    isCurrent ? 'text-[#E50914] font-bold' : 'text-[#666666]'
                                  }`}
                                >
                                  {ch.indexLabel}
                                </span>
                                <span className="leading-snug">{ch.shortTitle}</span>
                              </span>
                              {isDone && (
                                <Check
                                  className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                    isCurrent ? 'text-[#E50914]' : 'text-[#111111]'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </nav>

                      <div className="mt-5 border-t border-[#E5E5E5] pt-4 space-y-2.5">
                        <button
                          type="button"
                          onClick={() => setPdfModalOpen(true)}
                          className="w-full inline-flex items-center justify-center gap-2 border border-[#111111] bg-white px-3.5 py-2.5 text-xs font-display font-bold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download Full PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setWhatsAppModalOpen(true)}
                          className="w-full inline-flex items-center justify-center gap-1.5 bg-[#E50914] px-3.5 py-2.5 text-xs font-display font-bold text-white hover:bg-[#C20710] transition-colors cursor-pointer"
                        >
                          <span>Book Strategy Call</span>
                        </button>
                      </div>
                    </div>
                  </aside>

                  {/* Main Editorial Reading Column */}
                  <div className="lg:col-span-8 xl:col-span-9">
                    <ChapterContentRenderer
                      chapter={activeChapter}
                      prevChapter={prevChapter}
                      nextChapter={nextChapter}
                      isRead={Boolean(readChapters[activeChapter.id])}
                      checkedIds={checkedIds}
                      onToggleChecklist={handleToggleChecklist}
                      onResetChecklistGroup={handleResetChecklistGroup}
                      onMarkChapterRead={handleMarkChapterRead}
                      onNavigateChapter={openChapter}
                      onBookStrategyClick={() => setWhatsAppModalOpen(true)}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Agency Footer */}
        <footer className="border-t border-[#E5E5E5] bg-[#FAFAFA] py-10">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-base font-extrabold tracking-tight text-[#111111]">
                THE DIGITAL <span className="text-[#E50914]">GOAT</span>
              </p>
              <p className="mt-1 text-xs text-[#666666]">
                {AGENCY_CONFIG.publicationTitle} · Built for Real Estate Builders, Promoters & Developers in {AGENCY_CONFIG.targetRegion}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#555555]">
              <button
                type="button"
                onClick={() => goHomeSection()}
                className="hover:text-[#111111] cursor-pointer"
              >
                Cover
              </button>
              <button
                type="button"
                onClick={() => goHomeSection('table-of-contents')}
                className="hover:text-[#111111] cursor-pointer"
              >
                Table of Contents
              </button>
              <button
                type="button"
                onClick={() => openChapter('chapter-10')}
                className="hover:text-[#111111] cursor-pointer"
              >
                GOAT Starter Package
              </button>
              <button
                type="button"
                onClick={() => setPdfModalOpen(true)}
                className="hover:text-[#111111] cursor-pointer"
              >
                Download PDF
              </button>
              <button
                type="button"
                onClick={() => setWhatsAppModalOpen(true)}
                className="font-semibold text-[#E50914] hover:underline cursor-pointer"
              >
                Book Strategy Discussion
              </button>
            </div>
          </div>
        </footer>

        {/* Mobile Chapter & Navigation Slide-Over Drawer */}
        <AnimatePresence>
          {mobileDrawerOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 z-50 bg-black/55 md:hidden"
              onClick={(e) => {
                if (e.target === e.currentTarget) setMobileDrawerOpen(false);
              }}
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-white shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-4">
                  <span className="font-display text-sm font-extrabold text-[#111111]">
                    THE DIGITAL <span className="text-[#E50914]">GOAT</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Close chapters menu"
                    className="p-2 text-[#111111]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3 mb-3">
                    <button
                      type="button"
                      onClick={() => goHomeSection()}
                      className="text-xs font-display font-bold text-[#111111]"
                    >
                      Cover Page
                    </button>
                    <button
                      type="button"
                      onClick={() => goHomeSection('table-of-contents')}
                      className="text-xs font-display font-bold text-[#555555]"
                    >
                      Table of Contents
                    </button>
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#E50914] font-semibold mb-2">
                    10 Chapters · {completedChapterCount}/10 Read
                  </p>

                  <ul className="space-y-1">
                    {CHAPTERS.map((ch) => {
                      const isCurrent = view === 'reader' && ch.id === activeChapter.id;
                      const isDone = Boolean(readChapters[ch.id]);
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => openChapter(ch.id)}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-3 text-left text-sm min-h-[44px] ${
                              isCurrent
                                ? 'bg-[#111111] text-white font-semibold'
                                : 'text-[#222222] hover:bg-[#F5F5F5]'
                            }`}
                          >
                            <span className="flex items-baseline gap-2.5">
                              <span
                                className={`font-mono text-xs tabular-nums ${
                                  isCurrent ? 'text-[#E50914] font-bold' : 'text-[#666666]'
                                }`}
                              >
                                {ch.indexLabel}
                              </span>
                              <span>{ch.shortTitle}</span>
                            </span>
                            {isDone && (
                              <Check
                                className={`h-4 w-4 shrink-0 ${
                                  isCurrent ? 'text-[#E50914]' : 'text-[#111111]'
                                }`}
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-[#E5E5E5] p-5 space-y-2.5 bg-[#FAFAFA]">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setPdfModalOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#111111] bg-white px-4 py-3 text-xs font-display font-bold text-[#111111] min-h-[44px]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download as PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setWhatsAppModalOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center bg-[#E50914] px-4 py-3 text-xs font-display font-extrabold text-white min-h-[44px]"
                  >
                    BOOK STRATEGY DISCUSSION
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals */}
        <WhatsAppBookingModal
          isOpen={whatsAppModalOpen}
          onClose={() => setWhatsAppModalOpen(false)}
        />
        <PdfExportModal
          isOpen={pdfModalOpen}
          onClose={() => setPdfModalOpen(false)}
        />
      </div>

      {/* Complete 10-Chapter Print-to-PDF Layout (visible exclusively in print/PDF output) */}
      <PrintFullBookView />
    </>
  );
}
