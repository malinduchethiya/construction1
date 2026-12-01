'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { FaqItem } from '@/lib/types';

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  if (faqs.length === 0) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-[82px] md:py-[120px] bg-[#f4f2ec] text-[#111310]"
    >
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-[100px]">
        <div className="lg:sticky lg:top-10 self-start">
          <p className="flex items-center gap-2.5 mb-6 text-[#63675f] text-xs font-semibold tracking-[0.14em] uppercase">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
            />
            <span>Common questions</span>
          </p>

          <h2
            id="faq-heading"
            className="bc-display mb-6 text-[clamp(38px,4.8vw,64px)] text-balance"
          >
            Straight answers before you build.
          </h2>

          <p className="max-w-[400px] text-[#63675f] leading-[1.7]">
            Clear details on permitting, pricing models, milestone payments, and structural warranties.
          </p>
        </div>

        <div className="border-t border-[#111310]/14">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div key={faq.id} className="border-b border-[#111310]/14">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="font-display text-lg sm:text-[21px] font-bold tracking-[-0.025em] text-[#111310] group-hover:opacity-75 transition-opacity">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid w-9 h-9 shrink-0 place-items-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[#111310] bg-[#111310] text-[#d8ff43]'
                        : 'border-[#111310]/20 text-[#111310]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div id={panelId} className="pb-6 pr-12">
                    <p className="text-[15px] leading-[1.7] text-[#52564e]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
