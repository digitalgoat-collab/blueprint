import { Check, RotateCcw } from 'lucide-react';
import type { ChapterChecklist } from '../data/types';

interface InteractiveChecklistProps {
  checklist: ChapterChecklist;
  checkedIds: Record<string, boolean>;
  onToggle: (itemId: string) => void;
  onResetGroup: (itemIds: string[]) => void;
}

export function InteractiveChecklist({
  checklist,
  checkedIds,
  onToggle,
  onResetGroup,
}: InteractiveChecklistProps) {
  const itemIds = checklist.items.map((item) => item.id);
  const completedCount = itemIds.filter((id) => checkedIds[id]).length;
  const totalCount = checklist.items.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section
      aria-label={checklist.title}
      className="my-10 border border-[#E5E5E5] bg-[#F8F8F8] p-6 sm:p-8 print-avoid-break"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#E5E5E5] pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#E50914]">
            Interactive Checklist
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#111111]">
            {checklist.title}
          </h3>
          <p className="mt-1 text-sm text-[#555555]">{checklist.subtitle}</p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="font-mono text-xs text-[#111111] tabular-nums">
            <span className="font-semibold">{completedCount}</span>
            <span className="text-[#666666]"> / {totalCount} completed ({percent}%)</span>
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => onResetGroup(itemIds)}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
              aria-label={`Reset ${checklist.title}`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Slim editorial progress bar */}
      <div className="mt-4 h-1 w-full bg-[#E5E5E5] overflow-hidden">
        <div
          className="h-full bg-[#E50914] transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${percent / 100})` }}
        />
      </div>

      <ul className="mt-5 divide-y divide-[#E5E5E5]">
        {checklist.items.map((item) => {
          const isChecked = Boolean(checkedIds[item.id]);
          return (
            <li key={item.id} className="py-3.5 first:pt-1 last:pb-0">
              <label className="flex items-start gap-3.5 cursor-pointer group min-h-[44px] py-1">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => onToggle(item.id)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914] ${
                    isChecked
                      ? 'border-[#E50914] bg-[#E50914] text-white'
                      : 'border-[#111111] bg-white text-transparent group-hover:border-[#E50914]'
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                </button>
                <span className="flex-1">
                  <span
                    className={`block text-[15px] leading-snug font-medium transition-colors ${
                      isChecked ? 'line-through text-[#666666]' : 'text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.detail && (
                    <span className="mt-1 block text-xs leading-relaxed text-[#666666]">
                      {item.detail}
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
