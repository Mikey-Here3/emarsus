import type { ReactNode } from 'react';
import { PersistentShortcuts } from '@/components/layout/persistent-shortcuts';
import { PublicFooter } from '@/components/layout/public-footer';
import { PublicHeader, type HeaderUser } from '@/components/layout/public-header';
import { getCurrentSessionUser } from '@/lib/security/session';

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const sessionUser = await getCurrentSessionUser();
  const currentUser: HeaderUser | null = sessionUser
    ? {
        id: sessionUser.id,
        fullName: sessionUser.fullName,
        email: sessionUser.email,
        role: sessionUser.role,
      }
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3]">
      <PublicHeader currentUser={currentUser} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter />
      <PersistentShortcuts />
    </div>
  );
}
