'use client';

import { useEffect, useState } from 'react';
import {
  DEFAULT_FAQS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from '@/lib/defaults';
import { testConnection } from '@/lib/firebase';
import {
  subscribePublicFaqs,
  subscribePublicProjects,
  subscribePublicServices,
  subscribePublicTestimonials,
  subscribeSiteSettings,
} from '@/lib/firestore-service';
import type {
  FaqItem,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '@/lib/types';
import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { IntroSection } from './IntroSection';
import { ServicesSection } from './ServicesSection';
import { GallerySection } from './GallerySection';
import { BeforeAfterShowcase } from './BeforeAfterShowcase';
import { EstimatorSection } from './EstimatorSection';
import { ProcessSection } from './ProcessSection';
import { TestimonialsSection } from './TestimonialsSection';
import { FaqSection } from './FaqSection';
import { CtaSection } from './CtaSection';
import { SiteFooter } from './SiteFooter';
import { InquiryModal } from './InquiryModal';
import { SmoothScrollProvider } from './SmoothScrollProvider';

export function ConstructionSiteClient() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [hasLoadedProjects, setHasLoadedProjects] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState<string | undefined>(undefined);
  const [inquiryDetails, setInquiryDetails] = useState<string | undefined>(undefined);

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

    const unsubTestimonials = subscribePublicTestimonials((liveTestimonials) => {
      if (liveTestimonials.length > 0) {
        setTestimonials(liveTestimonials);
      }
    });

    const unsubFaqs = subscribePublicFaqs((liveFaqs) => {
      if (liveFaqs.length > 0) {
        setFaqs(liveFaqs);
      }
    });

    return () => {
      unsubSettings();
      unsubProjects();
      unsubServices();
      unsubTestimonials();
      unsubFaqs();
    };
  }, []);

  const openInquiry = (topic?: string, details?: string) => {
    setInquiryTopic(topic);
    setInquiryDetails(details);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f4f2ec] text-[#111310]">
      <SmoothScrollProvider />
      <SiteHeader settings={settings} onOpenInquiry={() => openInquiry()} />
      <main>
        <HeroSection settings={settings} onOpenInquiry={() => openInquiry()} />
        <IntroSection settings={settings} />
        <ServicesSection
          services={services}
          onSelectService={(title) => openInquiry(title)}
        />
        <GallerySection
          projects={projects}
          settings={settings}
          isLoading={!hasLoadedProjects && projects.length === 0}
        />
        <BeforeAfterShowcase />
        <EstimatorSection
          settings={settings}
          onRequestQuote={(projectType, summaryText) =>
            openInquiry(projectType, summaryText)
          }
        />
        <ProcessSection />
        <TestimonialsSection testimonials={testimonials} />
        <FaqSection faqs={faqs} />
        <CtaSection settings={settings} onOpenInquiry={() => openInquiry()} />
      </main>
      <SiteFooter settings={settings} />
      <InquiryModal
        key={`${inquiryTopic ?? 'default'}-${inquiryDetails ?? 'none'}`}
        open={inquiryOpen}
        initialProjectType={inquiryTopic}
        initialDetails={inquiryDetails}
        settings={settings}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
