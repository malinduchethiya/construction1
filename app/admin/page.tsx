import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { AdminPageClient } from '@/components/admin/AdminPageClient';

export const metadata: Metadata = {
  title: 'Admin Panel · Kestrel Construction',
  description: 'Manage construction gallery projects, services, and WhatsApp/phone contact settings.',
};

export default function AdminPage() {
  return (
    <ErrorBoundary>
      <AdminPageClient />
    </ErrorBoundary>
  );
}
