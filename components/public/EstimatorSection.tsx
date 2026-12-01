'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  calculateBuildEstimate,
  formatCurrencyCompact,
  formatEstimateSummary,
} from '@/lib/estimator';
import {
  PROJECT_CATEGORIES,
  type AreaUnit,
  type FinishTier,
  type ProjectCategory,
  type SiteReadiness,
  type SiteSettings,
} from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/validation';

interface EstimatorSectionProps {
  settings: SiteSettings;
  onRequestQuote: (projectType: ProjectCategory, summaryText: string) => void;
}

const FINISH_TIERS: Array<{ value: FinishTier; note: string }> = [
  { value: 'Standard', note: 'Durable commercial-grade spec' },
  { value: 'Architectural', note: 'Exposed concrete, steel & custom millwork' },
  { value: 'Premium', note: 'Bespoke stone, acoustic glass & high-spec MEP' },
];

const SITE_OPTIONS: SiteReadiness[] = [
  'Cleared Site',
  'Needs Site Prep',
  'Full Design + Permits',
];

export function EstimatorSection({
  settings,
  onRequestQuote,
}: EstimatorSectionProps) {
  const [projectType, setProjectType] = useState<ProjectCategory>('Commercial');
  const [unit, setUnit] = useState<AreaUnit>('sqft');
  const [area, setArea] = useState<number>(6000);
  const [finishTier, setFinishTier] = useState<FinishTier>('Architectural');
  const [siteReadiness, setSiteReadiness] = useState<SiteReadiness>('Cleared Site');

  const sliderMin = unit === 'sqft' ? 500 : 50;
  const sliderMax = unit === 'sqft' ? 40000 : 4000;
  const sliderStep = unit === 'sqft' ? 250 : 25;

  const handleUnitChange = (nextUnit: AreaUnit) => {
    if (nextUnit === unit) return;
    const converted =
      nextUnit === 'sqm' ? Math.round(area / 10.7639) : Math.round(area * 10.7639);
    setUnit(nextUnit);
    setArea(Math.max(nextUnit === 'sqm' ? 50 : 500, converted));
  };

  const estimate = useMemo(
    () =>
      calculateBuildEstimate({
        projectType,
        area,
        unit,
        finishTier,
        siteReadiness,
      }),
    [projectType, area, unit, finishTier, siteReadiness]
  );

  const summaryText = useMemo(
    () =>
      formatEstimateSummary(
        { projectType, area, unit, finishTier, siteReadiness },
        estimate
      ),
    [projectType, area, unit, finishTier, siteReadiness, estimate]
  );

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, ${summaryText}`
  );
  const telHref = buildTelUrl(settings.phoneNumber);

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="py-[82px] md:py-[120px] bg-[#161915] text-white"
    >
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <p className="flex items-center gap-2.5 mb-6 text-white/55 text-xs font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
          />
          <span>Cost & timeline estimator</span>
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2
            id="estimator-heading"
            className="bc-display max-w-[640px] text-[clamp(38px,4.8vw,68px)] text-balance"
          >
            Plan your budget before breaking ground.
          </h2>
          <p className="max-w-[380px] text-white/60 leading-[1.65] md:mb-1.5">
            Adjust scope, size, and finish level to get a working construction range and schedule, then send it straight to our estimator.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-8 rounded-[24px] border border-white/12 bg-[#1c201b] p-6 sm:p-8">
            {/* Project Type */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60 mb-3">
                1. Project type
              </p>
              <div className="flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((category) => {
                  const selected = projectType === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setProjectType(category)}
                      className={`px-4 py-2.5 rounded-full border text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'border-[#d8ff43] bg-[#d8ff43] text-[#111310]'
                          : 'border-white/18 text-white/75 hover:border-white/50 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Input & Slider */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <label
                  htmlFor="estimator-area-input"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60"
                >
                  2. Approximate build area
                </label>

                <div className="inline-flex rounded-full border border-white/18 p-0.5">
                  {(['sqft', 'sqm'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      aria-pressed={unit === u}
                      onClick={() => handleUnitChange(u)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        unit === u
                          ? 'bg-[#d8ff43] text-[#111310]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {u === 'sqft' ? 'sq ft' : 'm²'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <input
                  id="estimator-area-slider"
                  type="range"
                  min={sliderMin}
                  max={sliderMax}
                  step={sliderStep}
                  value={Math.min(sliderMax, Math.max(sliderMin, area))}
                  aria-label="Build area slider"
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="flex-1 accent-[#d8ff43] cursor-pointer"
                />
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    id="estimator-area-input"
                    type="number"
                    min={unit === 'sqft' ? 250 : 25}
                    max={unit === 'sqft' ? 250000 : 23000}
                    value={area}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setArea(Number.isFinite(next) && next > 0 ? next : 0);
                    }}
                    className="w-28 rounded-[10px] border border-white/20 bg-[#111310] px-3 py-2 text-right text-sm font-semibold text-white tabular-nums focus:border-[#d8ff43] focus:outline-none"
                  />
                  <span className="text-xs text-white/60 w-9">
                    {unit === 'sqft' ? 'sq ft' : 'm²'}
                  </span>
                </div>
              </div>
            </div>

            {/* Finish Tier */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60 mb-3">
                3. Specification & finish tier
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {FINISH_TIERS.map((tier) => {
                  const selected = finishTier === tier.value;
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFinishTier(tier.value)}
                      className={`text-left rounded-[14px] border p-4 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#d8ff43] bg-[#d8ff43]/10 text-white'
                          : 'border-white/14 bg-[#161915] text-white/75 hover:border-white/35'
                      }`}
                    >
                      <p className="font-display text-sm font-bold text-white">
                        {tier.value}
                      </p>
                      <p className="mt-1 text-xs text-white/55 leading-snug">
                        {tier.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Site Readiness */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60 mb-3">
                4. Site & permit readiness
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE_OPTIONS.map((option) => {
                  const selected = siteReadiness === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSiteReadiness(option)}
                      className={`px-4 py-2.5 rounded-full border text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'border-[#d8ff43] bg-[#d8ff43] text-[#111310]'
                          : 'border-white/18 text-white/75 hover:border-white/50 hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#f4f2ec] text-[#111310] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#63675f]">
              Estimated build range
            </p>
            <p
              data-testid="estimator-cost-range"
              className="mt-2 bc-display text-[clamp(32px,3.6vw,48px)] text-[#111310] tabular-nums"
            >
              {formatCurrencyCompact(estimate.lowTotal)} –{' '}
              {formatCurrencyCompact(estimate.highTotal)}
            </p>

            <div className="mt-4 pb-5 border-b border-[#111310]/14 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-[#63675f]">Estimated duration</span>
              <span
                data-testid="estimator-timeline"
                className="font-display font-bold text-[#111310] tabular-nums"
              >
                {estimate.minMonths} – {estimate.maxMonths} months
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#63675f]">
                Phase allocation
              </p>
              {estimate.phases.map((phase) => (
                <div
                  key={phase.label}
                  className="flex items-baseline justify-between gap-4 py-2 border-b border-[#111310]/10 last:border-b-0 text-xs sm:text-[13px]"
                >
                  <span className="text-[#33362f]">{phase.label}</span>
                  <span className="font-semibold text-[#111310] tabular-nums whitespace-nowrap">
                    {formatCurrencyCompact(phase.lowCost)} –{' '}
                    {formatCurrencyCompact(phase.highCost)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#111310]/14 flex flex-col gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="estimator-whatsapp-link"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 px-5 rounded-full bg-[#d8ff43] hover:bg-[#c4ec2c] text-[#111310] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send estimate on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onRequestQuote(projectType, summaryText)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 px-5 rounded-full bg-[#111310] hover:bg-[#232721] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request itemized site quote</span>
                <ArrowRight className="w-4 h-4 text-[#d8ff43]" aria-hidden="true" />
              </button>

              <a
                href={telHref}
                className="mt-1 inline-flex items-center justify-center gap-2 py-1.5 text-xs font-semibold text-[#63675f] hover:text-[#111310] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Or call {settings.phoneNumber} directly</span>
              </a>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[#63675f]">
              Planning range only. Final fixed or GMP pricing follows site inspection, soils review, and structural drawings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
