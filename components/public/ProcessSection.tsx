'use client';

const STEPS = [
  {
    number: '01',
    title: 'Listen & align',
    description:
      'We define your goals, constraints, and measures of success before prescribing solutions.',
  },
  {
    number: '02',
    title: 'Plan with precision',
    description:
      'Our team pressure-tests budgets, schedules, logistics, and constructability to lock in a reliable path.',
  },
  {
    number: '03',
    title: 'Build transparently',
    description:
      'Live reporting, weekly updates, and hands-on leadership keep every decision visible and accountable.',
  },
  {
    number: '04',
    title: 'Deliver & support',
    description:
      'We finish strong, train your team, and remain available long after the keys are handed over.',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-[82px] md:py-[120px] bg-[#f4f2ec] text-[#111310]">
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-[100px]">
        <div className="lg:sticky lg:top-10 self-start">
          <p className="flex items-center gap-2.5 mb-6 text-[#63675f] text-xs font-semibold tracking-[0.14em] uppercase">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
            />
            <span>How we work</span>
          </p>

          <h2 className="bc-display mb-7 text-[clamp(44px,5vw,72px)] text-balance">
            One team. Zero guesswork.
          </h2>

          <p className="max-w-[420px] text-[#63675f] leading-[1.7]">
            Our process is built around early alignment, open books, and weekly momentum—so you always know what comes next.
          </p>
        </div>

        <div className="border-t border-[#111310]/14">
          {STEPS.map((step) => (
            <article
              key={step.number}
              className="grid grid-cols-[54px_1fr] sm:grid-cols-[60px_1fr] gap-4 sm:gap-5 py-8 border-b border-[#111310]/14"
            >
              <span className="grid w-[42px] h-[42px] place-items-center rounded-full bg-[#111310] text-white text-xs font-semibold tabular-nums">
                {step.number}
              </span>
              <div>
                <h3 className="font-display text-[24px] sm:text-[27px] font-bold tracking-[-0.035em] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[#63675f] leading-[1.6]">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
