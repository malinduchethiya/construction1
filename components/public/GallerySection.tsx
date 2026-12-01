'use client';

import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import type { Project, SiteSettings } from '@/lib/types';
import { buildTelUrl, buildWhatsAppUrl, filterProjectsByCategory } from '@/lib/validation';
import { SafeImage } from '@/components/SafeImage';

interface GallerySectionProps {
  projects: Project[];
  settings: SiteSettings;
  isLoading: boolean;
}

export function GallerySection({ projects, settings, isLoading }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'All';
  const visibleProjects = useMemo(
    () => filterProjectsByCategory(projects, activeCategory),
    [projects, activeCategory]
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
    <section id="projects" className="border-b border-zinc-200 bg-zinc-50/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.015em] text-zinc-950">
              Project Gallery
            </h2>
            <p className="mt-2 text-sm text-zinc-600 max-w-lg">
              Completed residential, commercial, structural, and renovation works. Select any project to inspect details.
            </p>
          </div>

          {categories.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter gallery by project category"
              className="flex flex-wrap items-center gap-1 border border-zinc-200 bg-white p-1"
            >
              {categories.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((slot) => (
              <div key={slot} className="space-y-3">
                <div className="aspect-[4/3] bg-zinc-200/70 animate-pulse" />
                <div className="h-4 w-2/3 bg-zinc-200/70 animate-pulse" />
                <div className="h-3 w-1/2 bg-zinc-200/60 animate-pulse" />
              </div>
            ))}
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="mt-10 border border-zinc-200 bg-white p-10 text-center">
            <p className="text-sm text-zinc-600">No projects listed in this category yet.</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {visibleProjects.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View ${project.title}`}
                  className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full bg-zinc-100 border border-zinc-200 overflow-hidden">
                    <SafeImage
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.category} construction project in ${project.location}`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-3.5">
                    <h3 className="font-display text-base font-semibold text-zinc-950 group-hover:underline underline-offset-4">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500 tabular-nums">
                      {project.category}
                      <span className="mx-1.5 text-zinc-300" aria-hidden="true">
                        ·
                      </span>
                      {project.location}
                      <span className="mx-1.5 text-zinc-300" aria-hidden="true">
                        ·
                      </span>
                      {project.year}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="fixed inset-0 z-50 bg-zinc-950/75 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200">
              <div>
                <h3
                  id="lightbox-project-title"
                  className="font-display text-lg font-semibold text-zinc-950"
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                  {activeProject.category}
                  <span className="mx-1.5 text-zinc-300" aria-hidden="true">
                    ·
                  </span>
                  {activeProject.location}
                  <span className="mx-1.5 text-zinc-300" aria-hidden="true">
                    ·
                  </span>
                  {activeProject.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 border border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-zinc-100 border-b border-zinc-200">
              <SafeImage
                src={activeProject.imageUrl}
                alt={activeProject.title}
                fallbackTitle={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-sm sm:text-base leading-relaxed text-zinc-700">
                {activeProject.description}
              </p>

              <div className="mt-6 pt-5 border-t border-zinc-200 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    `Hello, I saw "${activeProject.title}" on your site and would like to inquire about a similar project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask About Similar Build</span>
                </a>
                <a
                  href={buildTelUrl(settings.phoneNumber)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {settings.phoneNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
