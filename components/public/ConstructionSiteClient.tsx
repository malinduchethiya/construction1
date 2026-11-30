'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_PROJECTS, DEFAULT_SERVICES, DEFAULT_SITE_SETTINGS } from '@/lib/defaults';
import { testConnection } from '@/lib/firebase';
import {
  subscribePublicProjects,
  subscribePublicServices,
  subscribeSiteSettings,
} from '@/lib/firestore-service';
import type { Project, ServiceItem, SiteSettings } from '@/lib/types';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { GallerySection } from './GallerySection';
import { ServicesSection } from './ServicesSection';
import { ContactSection } from './ContactSection';
import { SiteFooter } from './SiteFooter';

export function ConstructionSiteClient() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [hasLoadedProjects, setHasLoadedProjects] = useState(false);

  useEffect(() => {
    void testConnection();

    const unsubSettings = subscribeSiteSettings((liveSettings) => {
      if (liveSettings) {
        setSettings(liveSettings);
      }
    });

    const unsubProjects = subscribePublicProjects(
      (liveProjects) => {
        setHasLoadedProjects(true);
        if (liveProjects.length > 0) {
          setProjects(liveProjects);
        }
      },
      () => {
        setHasLoadedProjects(true);
      }
    );

    const unsubServices = subscribePublicServices((liveServices) => {
      if (liveServices.length > 0) {
        setServices(liveServices);
      }
    });

    return () => {
      unsubSettings();
      unsubProjects();
      unsubServices();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <HeroSection settings={settings} />
        <GallerySection
          projects={projects}
          settings={settings}
          isLoading={!hasLoadedProjects && projects.length === 0}
        />
        <ServicesSection services={services} />
        <ContactSection settings={settings} />
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
