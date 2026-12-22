'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ExternalLink, LogOut, Menu, X } from 'lucide-react';
import { ErasmusLogoMark } from '@/components/motion/ux-interactions';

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
    <div className="flex h-full flex-col justify-between bg-neutral">
      <div>
        {/* Unified Deep European Blue Brand Strip */}
        <div className="flex items-center justify-between border-b-2 border-[#FFCC00] bg-[#0A3A82] px-5 py-4 text-white">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <ErasmusLogoMark className="h-7 w-7 shrink-0 text-white" />
            <span className="flex flex-col font-heading text-[12px] font-bold leading-[1.05] tracking-[0.06em] text-white">
              <span>ERASMUS</span>
              <span>HOUSING</span>
            </span>
          </Link>
          <span className="rounded-full bg-[#FFCC00] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#172B4D]">
            {roleLabel}
          </span>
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
                className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#0A3A82] text-white shadow-xs'
                    : 'text-secondary hover:bg-[#FAF8F3] hover:text-[#172B4D]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active ? 'bg-[#FFCC00] text-[#172B4D]' : 'bg-[#EAF0F8] text-[#0A3A82]'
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

      <div className="space-y-3 border-t border-outline p-4">
        <div className="rounded-xl border border-outline bg-[#FAF8F3] px-3.5 py-2.5">
          <p className="truncate text-[13px] font-semibold text-[#172B4D]">{userName}</p>
          <p className="truncate text-[11px] text-muted">{userEmail}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Link
            href="/"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-medium text-[#0A3A82] hover:bg-[#EAF0F8]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Public Marketplace
          </Link>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-error hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAF8F3]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[264px] shrink-0 border-r border-outline bg-neutral lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline bg-neutral/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open portal menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-outline text-[#172B4D] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <p className="font-heading text-[15px] font-bold text-[#172B4D]">{portalName}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FFCC00] px-3.5 text-[12px] font-bold text-[#172B4D] transition-colors hover:bg-[#ffd633]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Visit Public Website</span>
            </Link>
            <span className="hidden text-[12px] text-secondary md:inline">
              Signed in as <strong className="text-[#172B4D]">{userName}</strong>
            </span>
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 sm:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex bg-[#172B4D]/45 lg:hidden">
          <div className="relative h-full w-72 bg-neutral shadow-2xl">
            <button
              type="button"
              aria-label="Close portal menu"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3.5 right-3 z-10 rounded-full bg-white/15 p-1.5 text-white hover:bg-white/25 cursor-pointer"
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
