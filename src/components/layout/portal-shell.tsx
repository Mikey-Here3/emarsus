'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, ExternalLink, LogOut, Menu, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export interface PortalNavItem {
  href: string;
  label: string;
  badge?: string;
}

interface PortalShellProps {
  portalName: string;
  roleLabel: string;
  userName: string;
  userEmail: string;
  navItems: readonly PortalNavItem[];
  children: ReactNode;
}

export function PortalShell({
  portalName,
  roleLabel,
  userName,
  userEmail,
  navItems,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch('/api/v1/auth/logout', { method: 'POST' });
    } finally {
      router.push('/login');
      router.refresh();
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-outline px-5 py-5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-obsidian text-white">
              <Compass className="h-4 w-4 text-primary" />
            </span>
            <span className="font-heading text-[20px] font-semibold text-on-surface">
              kwartier<span className="text-primary">.</span>
            </span>
          </Link>
          <Badge variant="info">{roleLabel}</Badge>
        </div>

        <nav aria-label={portalName} className="space-y-1 p-3">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href.split('/').length > 2 && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-obsidian text-white'
                    : 'text-secondary hover:bg-canvas hover:text-on-surface'
                }`}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      active ? 'bg-primary text-white' : 'bg-info text-obsidian'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-outline p-4 space-y-3">
        <div className="rounded-xl bg-canvas px-3.5 py-2.5">
          <p className="truncate text-[13px] font-semibold text-on-surface">{userName}</p>
          <p className="truncate text-[11px] text-muted">{userEmail}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[12px] font-medium text-secondary hover:bg-canvas hover:text-on-surface"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Public Marketplace
          </Link>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-left text-[12px] font-medium text-error hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[264px] shrink-0 border-r border-outline bg-neutral lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline bg-neutral/92 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open portal menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-outline text-on-surface lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <p className="text-[14px] font-semibold text-on-surface">{portalName}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-canvas px-3.5 py-1.5 text-[12px] font-semibold text-on-surface transition-colors hover:border-obsidian hover:bg-obsidian hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Visit Public Website</span>
            </Link>
            <span className="hidden text-[12px] text-secondary md:inline">
              Signed in as <strong className="text-on-surface">{userName}</strong>
            </span>
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 sm:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex bg-obsidian/45 lg:hidden">
          <div className="relative h-full w-72 bg-neutral shadow-2xl">
            <button
              type="button"
              aria-label="Close portal menu"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-secondary hover:bg-surface"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </div>
          <div className="flex-1" onClick={() => setMobileOpen(false)} />
        </div>
      ) : null}
    </div>
  );
}
