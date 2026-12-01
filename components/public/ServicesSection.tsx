'use client';

import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '@/lib/types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ services, onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="pt-[30px] md:pt-[50px] pb-[82px] md:pb-[120px] bg-[#f4f2ec] text-[#111310]">
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-12">
          <h2 className="bc-display max-w-[680px] text-[clamp(42px,5vw,72px)] text-balance">
            Expertise at every stage.
          </h2>
          <p className="max-w-[360px] text-[#63675f] leading-[1.65] md:mb-2">
            From first sketch to final handover, our integrated team keeps your build moving with fewer surprises.
          </p>
        </div>

        <div className="border-t border-[#111310]/14">
          {services.length === 0 ? (
            <p className="py-10 text-sm text-[#63675f]">No services configured yet.</p>
          ) : (
            services.map((service, index) => (
              <article
                key={service.id}
                className="group border-b border-[#111310]/14 transition-all duration-200 hover:bg-white hover:px-4 md:hover:px-[22px]"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  aria-label={`Inquire about ${service.title}`}
                  className="w-full text-left py-7 md:py-8 grid grid-cols-[44px_1fr_44px] md:grid-cols-[80px_1fr_1fr_50px] items-center gap-3 md:gap-8 cursor-pointer"
                >
                  <span className="text-[13px] text-[#959990] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="font-display text-[clamp(22px,3vw,38px)] font-bold tracking-[-0.04em] leading-tight text-[#111310]">
                    {service.title}
                  </h3>

                  <p className="hidden md:block max-w-[410px] text-[#63675f] leading-[1.55] text-[15px]">
                    {service.description}
                  </p>

                  <span className="grid w-11 h-11 md:w-12 md:h-12 place-items-center rounded-full border border-[#111310]/14 text-[#111310] transition-all duration-200 group-hover:bg-[#d8ff43] group-hover:border-[#d8ff43] group-hover:-rotate-[35deg]">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
