'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  sendEmailVerification,
  signOut,
  type User,
} from 'firebase/auth';
import { Database, ExternalLink, LogOut } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '@/lib/defaults';
import { auth } from '@/lib/firebase';
import {
  seedDefaultSiteContent,
  subscribeAdminProjects,
  subscribeAdminServices,
  subscribeSiteSettings,
} from '@/lib/firestore-service';
import type { Project, ServiceItem, SiteSettings } from '@/lib/types';
import { SiteSettingsForm } from './SiteSettingsForm';
import { ProjectsManager } from './ProjectsManager';
import { ServicesManager } from './ServicesManager';

interface AdminDashboardProps {
  user: User;
}

type AdminTab = 'projects' | 'settings' | 'services';

export function AdminDashboard({ user }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [hasStoredSettings, setHasStoredSettings] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isSeeding, setIsSeeding] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsubSettings = subscribeSiteSettings(
      (live) => {
        if (live) {
          setSettings(live);
          setHasStoredSettings(true);
        } else {
          setHasStoredSettings(false);
        }
      },
      () => {
        setErrorMsg('Unable to read site settings from Firestore.');
      }
    );

    const unsubProjects = subscribeAdminProjects(
      (liveProjects) => {
        setProjects(liveProjects);
      },
      () => {
        setErrorMsg(
          'Firestore denied admin list access. Ensure you are signed in with the verified admin account.'
        );
      }
    );

    const unsubServices = subscribeAdminServices(
      (liveServices) => {
        setServices(liveServices);
      },
      () => {
        setErrorMsg(
          'Firestore denied service list access. Ensure you are signed in with the verified admin account.'
        );
      }
    );

    return () => {
      unsubSettings();
      unsubProjects();
      unsubServices();
    };
  }, [user.uid]);

  const handleSeed = async () => {
    setIsSeeding(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      await seedDefaultSiteContent();
      setNotice('Starter site settings, gallery projects, and services saved to Firestore.');
    } catch {
      setErrorMsg(
        'Could not initialize Firestore content. Verify that your account email is verified and authorized.'
      );
    } finally {
      setIsSeeding(false);
    }
  };

  const handleSendVerification = async () => {
    setErrorMsg(null);
    try {
      await sendEmailVerification(user);
      setNotice('Verification email sent. Check your inbox, verify, then sign back in.');
    } catch {
      setErrorMsg('Could not send verification email right now. Please try again shortly.');
    }
  };

  const isEmptyFirestore = !hasStoredSettings && projects.length === 0 && services.length === 0;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="font-display text-base font-semibold tracking-tight text-zinc-950 truncate">
              Admin Panel
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-zinc-200 text-zinc-800 hover:bg-zinc-50 whitespace-nowrap"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => void signOut(auth)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-950 text-white hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-5">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-zinc-950">
              {settings.businessName}
            </h1>
            <p className="mt-1 text-xs text-zinc-500">
              Signed in as {user.email}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Admin sections"
            className="flex items-center gap-1 bg-white border border-zinc-200 p-1"
          >
            {(
              [
                ['projects', 'Gallery Projects'],
                ['settings', 'Site & Contact'],
                ['services', 'Services'],
              ] as const
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={activeTab === tabId}
                onClick={() => setActiveTab(tabId)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tabId
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {!user.emailVerified && (
          <div className="bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-amber-900">
              Your email address is not verified yet. Firestore security rules require a verified admin email to save changes.
            </p>
            <button
              type="button"
              onClick={handleSendVerification}
              className="px-3 py-1.5 text-xs font-medium bg-amber-900 text-white hover:bg-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Send Verification Email
            </button>
          </div>
        )}

        {isEmptyFirestore && (
          <div className="bg-white border border-zinc-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-zinc-950">
                Initialize Firestore with starter content
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                Populate your database with the default contact details, 5 gallery projects, and 4 services so you can edit or delete them right away.
              </p>
            </div>
            <button
              type="button"
              disabled={isSeeding}
              onClick={handleSeed}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-zinc-950 text-white hover:bg-zinc-800 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSeeding ? 'Initializing...' : 'Load Starter Content'}</span>
            </button>
          </div>
        )}

        {notice && (
          <p role="status" className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2.5">
            {notice}
          </p>
        )}

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5">
            {errorMsg}
          </p>
        )}

        {activeTab === 'projects' && <ProjectsManager projects={projects} />}
        {activeTab === 'settings' && (
          <SiteSettingsForm
            key={hasStoredSettings ? 'live-settings' : 'default-settings'}
            initialSettings={settings}
          />
        )}
        {activeTab === 'services' && <ServicesManager services={services} />}
      </main>
    </div>
  );
}
