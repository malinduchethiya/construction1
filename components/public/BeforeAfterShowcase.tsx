'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';

interface ComparisonItem {
  id: string;
  label: string;
  title: string;
  location: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  summary: string;
}

const COMPARISONS: ComparisonItem[] = [
  {
    id: 'commercial-core',
    label: 'Commercial Core',
    title: 'Structural frame to occupied headquarters',
    location: 'Austin, Texas · 14-month build',
    beforeLabel: 'Structural Steel & Concrete',
    afterLabel: 'Completed Envelope & Site',
    beforeImage: '/images/project-structural.jpg',
    afterImage: '/images/project-commercial.jpg',
    summary:
      'Drag the divider to compare our active structural steel erection phase with the finished board-formed concrete and glass facade.',
  },
  {
    id: 'interior-rebuild',
    label: 'Architectural Rebuild',
    title: 'Raw concrete structure to finished interior',
    location: 'Denver, Colorado · 7-month renovation',
    beforeLabel: 'Structural Shell Phase',
    afterLabel: 'Completed Interior Finish',
    beforeImage: '/images/project-structural.jpg',
    afterImage: '/images/project-renovation.jpg',
    summary:
      'See how exposed structural bays transition into honed concrete floors, white oak ceiling trusses, and acoustic steel glazing.',
  },
];

export function BeforeAfterShowcase() {
  const [selectedId, setSelectedId] = useState<string>(COMPARISONS[0].id);
  const [splitPercent, setSplitPercent] = useState<number>(52);

  const active = COMPARISONS.find((c) => c.id === selectedId) ?? COMPARISONS[0];

  return (
    <section
      id="progress"
      aria-labelledby="before-after-heading"
      className="py-[82px] md:py-[120px] bg-[#f4f2ec] text-[#111310]"
    >
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <p className="flex items-center gap-2.5 mb-6 text-[#63675f] text-xs font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
          />
          <span>Site transformation</span>
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2
              id="before-after-heading"
              className="bc-display max-w-[680px] text-[clamp(38px,4.6vw,64px)] text-balance"
            >
              From raw structure to handover.
            </h2>
            <p className="mt-4 max-w-[560px] text-[#63675f] leading-[1.65]">
              {active.summary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose a construction comparison"
            className="flex flex-wrap gap-2 shrink-0"
          >
            {COMPARISONS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedId(item.id);
                    setSplitPercent(52);
                  }}
                  className={`px-4 py-2.5 rounded-full border text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'border-[#111310] bg-[#111310] text-[#d8ff43]'
                      : 'border-[#111310]/20 text-[#63675f] hover:border-[#111310] hover:text-[#111310]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[600px] overflow-hidden rounded-[24px] bg-[#161915] select-none">
          {/* Completed (After) full layer */}
          <SafeImage
            src={active.afterImage}
            alt={`${active.title} — ${active.afterLabel}`}
            fallbackTitle={active.afterLabel}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Structural (Before) clipped layer */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <SafeImage
              src={active.beforeImage}
              alt={`${active.title} — ${active.beforeLabel}`}
              fallbackTitle={active.beforeLabel}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-[#111310]/80 text-white text-xs font-semibold tracking-wide">
            {active.beforeLabel}
          </span>
          <span className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-[#111310]/80 text-[#d8ff43] text-xs font-semibold tracking-wide">
            {active.afterLabel}
          </span>

          {/* Vertical divider & handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#d8ff43]"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid w-11 h-11 place-items-center rounded-full bg-[#d8ff43] text-[#111310] shadow-md">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Full-surface accessible range input for pointer, touch, and keyboard drag */}
          <input
            type="range"
            min={5}
            max={95}
            value={splitPercent}
            aria-label="Compare construction phase before and after"
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#63675f]">
          <p className="font-medium text-[#111310]">{active.title}</p>
          <p className="tabular-nums">{active.location}</p>
        </div>
      </div>
    </section>
  );
}
