'use client';

import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, Phone, Search, X } from 'lucide-react';
import type { Project, SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl, searchProjects } from '@/lib/validation';
import { SafeImage } from '@/components/SafeImage';

interface GallerySectionProps {
  projects: Project[];
  settings: SiteSettings;
  isLoading: boolean;
}

export function GallerySection({ projects, settings, isLoading }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'All';
  const visibleProjects = useMemo(
    () => searchProjects(projects, activeCategory, searchQuery),
    [projects, activeCategory, searchQuery]
  );

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="py-[82px] md:py-[120px] bg-[#161915] text-white">
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <p className="flex items-center gap-2.5 mb-6 text-white/55 text-xs font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
          />
          <span>Selected work</span>
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-12">
          <h2 className="bc-display max-w-[680px] text-[clamp(42px,5vw,72px)] text-balance">
            Spaces with purpose.
          </h2>
          <p className="max-w-[360px] text-white/60 leading-[1.65] md:mb-2">
            Explore recent projects that combine resilient performance, efficient delivery, and lasting design.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-9">
          {categories.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const isSelected = activeCategory === category;
                const label = category === 'All' ? 'All projects' : category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-[17px] py-[10px] rounded-full border text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-[#d8ff43] bg-[#d8ff43] text-[#111310]'
                        : 'border-white/20 text-white/65 hover:border-[#d8ff43] hover:bg-[#d8ff43] hover:text-[#111310]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative w-full md:w-[270px] shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects by title, city, or year"
              placeholder="Search city, title, year..."
              className="w-full rounded-full border border-white/20 bg-white/[0.04] pl-10 pr-9 py-2.5 text-[13px] text-white placeholder:text-white/45 focus:border-[#d8ff43] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/55 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 min-h-[460px] rounded-[24px] bg-white/5 animate-pulse" />
            <div className="lg:col-span-4 min-h-[460px] rounded-[24px] bg-white/5 animate-pulse" />
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="rounded-[24px] border border-white/15 p-12 text-center">
            <p className="text-sm text-white/65">
              {searchQuery.trim()
                ? `No projects match "${searchQuery.trim()}".`
                : 'No projects listed in this category yet.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {visibleProjects.map((project, index) => {
              const rowPairIndex = Math.floor(index / 2);
              const isFirstInPair = index % 2 === 0;
              const isWide =
                visibleProjects.length === 1
                  ? true
                  : rowPairIndex % 2 === 0
                    ? isFirstInPair
                    : !isFirstInPair;

              return (
                <article
                  key={project.id}
                  className={`${
                    visibleProjects.length === 1
                      ? 'lg:col-span-12'
                      : isWide
                        ? 'lg:col-span-8'
                        : 'lg:col-span-4'
                  } group relative min-h-[420px] md:min-h-[540px] overflow-hidden rounded-[24px] bg-[#1f231e]`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`View ${project.title}`}
                    className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff43] cursor-pointer"
                  >
                    <SafeImage
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.category} construction project`}
                      fallbackTitle={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 top-[35%] bg-gradient-to-t from-[#080a08]/90 via-[#080a08]/40 to-transparent"
                    />

                    <div className="absolute z-10 left-5 right-5 bottom-6 md:left-[30px] md:right-[30px] md:bottom-[30px]">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#d8ff43] tabular-nums">
                        {project.category} · {project.year}
                      </span>
                      <h3 className="mt-2 mb-1 font-display text-[26px] md:text-[31px] font-bold tracking-[-0.04em] leading-tight text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/70">{project.location}</p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="fixed inset-0 z-50 bg-[#080a08]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative bg-[#f4f2ec] text-[#111310] max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-[28px] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 grid w-10 h-10 place-items-center rounded-full border border-[#111310]/15 text-[#111310] hover:bg-[#111310] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#63675f] tabular-nums pr-12">
              {activeProject.category} · {activeProject.year}
            </p>
            <h3
              id="lightbox-project-title"
              className="mt-2 bc-display text-3xl sm:text-4xl text-[#111310] pr-12"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#63675f]">{activeProject.location}</p>

            <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#e5e2da]">
              <SafeImage
                src={activeProject.imageUrl}
                alt={activeProject.title}
                fallbackTitle={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#33362f]">
              {activeProject.description}
            </p>

            <div className="mt-6 pt-5 border-t border-[#111310]/14 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  `Hello ${settings.businessName}, I saw "${activeProject.title}" on your website and would like to discuss a similar project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 px-5 rounded-full bg-[#d8ff43] hover:bg-[#c4ec2c] text-[#111310] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <a
                href={buildTelUrl(settings.phoneNumber)}
                className="inline-flex min-h-[48px] items-center gap-2.5 px-5 rounded-full bg-[#111310] hover:bg-[#232721] text-white text-sm font-semibold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#d8ff43]" aria-hidden="true" />
                <span>Call {settings.phoneNumber}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
