'use client';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { DEFAULT_PROJECTS, DEFAULT_SERVICES, DEFAULT_SITE_SETTINGS } from './defaults';
import type {
  Project,
  ProjectCategory,
  ProjectFormInput,
  ServiceFormInput,
  ServiceItem,
  SiteSettings,
  SiteSettingsFormInput,
} from './types';
import {
  sortByOrder,
  validateProject,
  validateService,
  validateSiteSettings,
} from './validation';

const SITE_SETTINGS_PATH = 'siteSettings/main';
const PROJECTS_COLLECTION = 'projects';
const SERVICES_COLLECTION = 'services';

function mapSiteSettings(data: Record<string, unknown>): SiteSettings {
  return {
    businessName: String(data.businessName ?? DEFAULT_SITE_SETTINGS.businessName),
    ownerName: String(data.ownerName ?? DEFAULT_SITE_SETTINGS.ownerName),
    heroHeadline: String(data.heroHeadline ?? DEFAULT_SITE_SETTINGS.heroHeadline),
    heroSubheadline: String(data.heroSubheadline ?? DEFAULT_SITE_SETTINGS.heroSubheadline),
    heroImageUrl: String(data.heroImageUrl ?? DEFAULT_SITE_SETTINGS.heroImageUrl),
    aboutHeadline: String(data.aboutHeadline ?? DEFAULT_SITE_SETTINGS.aboutHeadline),
    aboutDescription: String(data.aboutDescription ?? DEFAULT_SITE_SETTINGS.aboutDescription),
    phoneNumber: String(data.phoneNumber ?? DEFAULT_SITE_SETTINGS.phoneNumber),
    whatsappNumber: String(data.whatsappNumber ?? DEFAULT_SITE_SETTINGS.whatsappNumber),
    whatsappDefaultMessage: String(
      data.whatsappDefaultMessage ?? DEFAULT_SITE_SETTINGS.whatsappDefaultMessage
    ),
    email: String(data.email ?? ''),
    address: String(data.address ?? DEFAULT_SITE_SETTINGS.address),
    workingHours: String(data.workingHours ?? DEFAULT_SITE_SETTINGS.workingHours),
    serviceArea: String(data.serviceArea ?? DEFAULT_SITE_SETTINGS.serviceArea),
  };
}

function mapProject(id: string, data: Record<string, unknown>): Project {
  return {
    id,
    title: String(data.title ?? ''),
    category: (data.category as ProjectCategory) ?? 'Residential',
    location: String(data.location ?? ''),
    year: String(data.year ?? '2026'),
    description: String(data.description ?? ''),
    imageUrl: String(data.imageUrl ?? '/images/hero-construction.jpg'),
    published: Boolean(data.published),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
  };
}

function mapService(id: string, data: Record<string, unknown>): ServiceItem {
  return {
    id,
    title: String(data.title ?? ''),
    description: String(data.description ?? ''),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
    active: Boolean(data.active),
  };
}

export function subscribeSiteSettings(
  onData: (settings: SiteSettings | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'siteSettings', 'main'),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData(mapSiteSettings(snap.data()));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, SITE_SETTINGS_PATH);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribePublicProjects(
  onData: (projects: Project[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, PROJECTS_COLLECTION), where('published', '==', true));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => mapProject(d.id, d.data()));
      onData(sortByOrder(items));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, PROJECTS_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribePublicServices(
  onData: (services: ServiceItem[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, SERVICES_COLLECTION), where('active', '==', true));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => mapService(d.id, d.data()));
      onData(sortByOrder(items));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, SERVICES_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeAdminProjects(
  onData: (projects: Project[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, PROJECTS_COLLECTION),
    (snapshot) => {
      const items = snapshot.docs.map((d) => mapProject(d.id, d.data()));
      onData(sortByOrder(items));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, PROJECTS_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function subscribeAdminServices(
  onData: (services: ServiceItem[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, SERVICES_COLLECTION),
    (snapshot) => {
      const items = snapshot.docs.map((d) => mapService(d.id, d.data()));
      onData(sortByOrder(items));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, SERVICES_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function saveSiteSettings(input: SiteSettingsFormInput): Promise<void> {
  const result = validateSiteSettings(input);
  if (!result.ok || !result.sanitized) {
    throw new Error(Object.values(result.errors)[0] ?? 'Invalid site settings.');
  }

  try {
    await setDoc(doc(db, 'siteSettings', 'main'), {
      ...result.sanitized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, SITE_SETTINGS_PATH);
  }
}

export async function createProject(input: ProjectFormInput): Promise<string> {
  const result = validateProject(input);
  if (!result.ok || !result.sanitized) {
    throw new Error(Object.values(result.errors)[0] ?? 'Invalid project details.');
  }

  try {
    const ref = await addDoc(collection(db, PROJECTS_COLLECTION), {
      ...result.sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, PROJECTS_COLLECTION);
  }
}

export async function updateProject(id: string, input: ProjectFormInput): Promise<void> {
  const result = validateProject(input);
  if (!result.ok || !result.sanitized) {
    throw new Error(Object.values(result.errors)[0] ?? 'Invalid project details.');
  }

  const path = `${PROJECTS_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, PROJECTS_COLLECTION, id), {
      ...result.sanitized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProject(id: string): Promise<void> {
  const path = `${PROJECTS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createService(input: ServiceFormInput): Promise<string> {
  const result = validateService(input);
  if (!result.ok || !result.sanitized) {
    throw new Error(Object.values(result.errors)[0] ?? 'Invalid service details.');
  }

  try {
    const ref = await addDoc(collection(db, SERVICES_COLLECTION), {
      ...result.sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, SERVICES_COLLECTION);
  }
}

export async function updateService(id: string, input: ServiceFormInput): Promise<void> {
  const result = validateService(input);
  if (!result.ok || !result.sanitized) {
    throw new Error(Object.values(result.errors)[0] ?? 'Invalid service details.');
  }

  const path = `${SERVICES_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, SERVICES_COLLECTION, id), {
      ...result.sanitized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteService(id: string): Promise<void> {
  const path = `${SERVICES_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, SERVICES_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultSiteContent(): Promise<void> {
  try {
    const batch = writeBatch(db);

    batch.set(doc(db, 'siteSettings', 'main'), {
      ...DEFAULT_SITE_SETTINGS,
      updatedAt: serverTimestamp(),
    });

    for (const project of DEFAULT_PROJECTS) {
      batch.set(doc(db, PROJECTS_COLLECTION, project.id), {
        title: project.title,
        category: project.category,
        location: project.location,
        year: project.year,
        description: project.description,
        imageUrl: project.imageUrl,
        published: project.published,
        sortOrder: project.sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const service of DEFAULT_SERVICES) {
      batch.set(doc(db, SERVICES_COLLECTION, service.id), {
        title: service.title,
        description: service.description,
        sortOrder: service.sortOrder,
        active: service.active,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}
