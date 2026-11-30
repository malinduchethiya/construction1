'use client';

import type { ServiceItem } from '@/lib/types';

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-zinc-200 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
              Services
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Practical construction scopes delivered under direct site management.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {services.length === 0 ? (
              <p className="py-8 text-sm text-zinc-500">No services listed yet.</p>
            ) : (
              services.map((service, index) => (
                <div
                  key={service.id}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 text-xs font-medium text-zinc-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-base font-semibold text-zinc-950">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
