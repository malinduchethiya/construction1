'use client';

import type { SiteSettings } from '@/lib/types';

interface IntroSectionProps {
  settings: SiteSettings;
}

const STATS = [
  { value: '280+', label: 'Projects delivered' },
  { value: '98%', label: 'On-time completion' },
  { value: '14', label: 'Industry awards' },
];

export function IntroSection({ settings }: IntroSectionProps) {
  return (
    <section id="about" className="py-[82px] md:py-[120px] bg-[#f4f2ec] text-[#111310]">
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto grid grid-cols-1 lg:grid-cols-[0.55fr_1.45fr] gap-8 lg:gap-20">
        <p className="flex items-center gap-2.5 h-fit text-[#63675f] text-xs font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
          />
          <span>Who we are</span>
        </p>

        <div>
          <h2 className="bc-display max-w-[900px] text-[clamp(38px,5.4vw,76px)] text-balance">
            {settings.aboutHeadline}{' '}
            <em className="not-italic text-[#a3a79e]">{settings.aboutDescription}</em>
          </h2>

          <div className="mt-14 md:mt-[72px] grid grid-cols-1 sm:grid-cols-3 border-t border-[#111310]/14">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-6 sm:pt-8 sm:pb-0 border-b sm:border-b-0 border-[#111310]/14 ${
                  idx < STATS.length - 1 ? 'sm:border-r sm:border-[#111310]/14' : ''
                } ${idx > 0 ? 'sm:pl-8' : ''}`}
              >
                <strong className="block font-display text-[clamp(42px,5vw,68px)] font-bold tracking-[-0.06em] leading-none tabular-nums">
                  {stat.value}
                </strong>
                <span className="mt-2 inline-block text-sm text-[#63675f]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
