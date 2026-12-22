'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  Bookmark,
  Building2,
  CalendarClock,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  Settings,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { CountryFlag } from '@/components/ui/country-flag';
import { useCurrency } from '@/modules/currency/currency-context';
import { LANGUAGES, useLanguage, type LanguageCode } from '@/modules/i18n/language-context';

export interface HeaderUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

interface SubMenuItem {
  href: string;
  label: string;
  desc: string;
}

interface NavGroup {
  id: string;
  label: string;
  href: string;
  children?: SubMenuItem[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function getRoleMeta(role: string) {
  if (role === 'STUDENT') {
    return {
      label: 'Student',
      homeHref: '/student',
      links: [
        { href: '/student', label: 'Student Dashboard', icon: LayoutDashboard },
        { href: '/student/discover', label: 'Discover Warsaw', icon: Compass },
        { href: '/student/requests', label: 'My Booking Requests', icon: CalendarClock },
        { href: '/student/saved', label: 'Saved Stays', icon: Bookmark },
        { href: '/student/profile', label: 'Student Profile', icon: User },
      ],
    };
  }
  if (role === 'LANDLORD') {
    return {
      label: 'Landlord',
      homeHref: '/landlord',
      links: [
        { href: '/landlord', label: 'Landlord Dashboard', icon: LayoutDashboard },
        { href: '/landlord/properties/new', label: 'Publish Property', icon: PlusCircle },
        { href: '/landlord/requests', label: 'Booking Requests', icon: CalendarClock },
        { href: '/landlord/properties', label: 'My Properties', icon: Building2 },
        { href: '/landlord/profile', label: 'Host Profile', icon: User },
      ],
    };
  }
  return {
    label: role === 'SUPER_ADMIN' ? 'Admin' : role.replace('_', ' '),
    homeHref: '/admin',
    links: [
      { href: '/admin', label: 'Admin Dashboard', icon: LayoutDashboard },
      { href: '/admin/moderation', label: 'Moderation Queue', icon: ClipboardCheck },
      { href: '/admin/landlords', label: 'Landlord Verification', icon: ShieldCheck },
      { href: '/admin/settings', label: 'Platform Settings', icon: Settings },
    ],
  };
}

function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="group"
      aria-label="Display currency"
      className="inline-flex h-9 items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-[11px] font-semibold text-white"
    >
      {(['EUR', 'PLN'] as const).map((c) => {
        const active = currency === c;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
              active ? 'bg-white text-[#003399]' : 'text-white/85 hover:text-white'
            }`}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}

function FlagLanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Change language"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 text-white transition-colors hover:bg-white/20 cursor-pointer"
      >
        <CountryFlag code={lang} className="h-3.5 w-5 rounded-[2px]" />
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute top-[calc(100%+8px)] right-0 z-50 w-44 overflow-hidden rounded-2xl border border-outline bg-neutral p-1.5 shadow-[0_18px_40px_rgba(23,43,77,0.18)]"
        >
          {LANGUAGES.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(opt.code as LanguageCode);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                  active ? 'bg-surface text-on-surface' : 'text-on-surface hover:bg-surface/70'
                }`}
              >
                <span className="flex items-center gap-2">
                  <CountryFlag code={opt.code} className="h-3.5 w-5 rounded-[2px]" />
                  <span>{opt.label}</span>
                </span>
                {active ? <Check className="h-3.5 w-3.5 text-primary" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function UserProfileMenu({ user }: { user: HeaderUser }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const roleMeta = getRoleMeta(user.role);
  const firstName = user.fullName.split(' ')[0] ?? user.fullName;

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch('/api/v1/auth/logout', { method: 'POST' });
    } finally {
      setOpen(false);
      router.push('/');
      router.refresh();
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-white/25 bg-white/12 pl-1 pr-3 text-[13px] font-medium text-white hover:bg-white/20 cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFCC00] text-[11px] font-bold text-[#172B4D]">
          {getInitials(user.fullName)}
        </span>
        <span className="max-w-[100px] truncate">{firstName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+8px)] right-0 z-50 w-60 overflow-hidden rounded-2xl border border-outline bg-neutral p-2 shadow-[0_20px_50px_rgba(23,43,77,0.18)]"
        >
          <div className="border-b border-outline px-3 py-2">
            <p className="truncate text-[13px] font-semibold text-on-surface">{user.fullName}</p>
            <p className="truncate text-[11px] text-muted">{user.email}</p>
          </div>
          <div className="py-1">
            {roleMeta.links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-on-surface hover:bg-surface"
                >
                  <Icon className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="border-t border-outline pt-1">
            <button
              type="button"
              role="menuitem"
              disabled={signingOut}
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-error hover:bg-red-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{signingOut ? 'Signing out…' : 'Sign out'}</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * European Blue (#003399) Brand Header Strip with subtle European Yellow (#FFCC00) rule,
 * strictly separate from the Hero image per ErasmusHousing Developer Visual Brief (Page 2 & 3).
 */
export function PublicHeader({ currentUser = null }: { currentUser?: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const navGroups: NavGroup[] = [
    {
      id: 'find-a-home',
      label: 'Find a Home',
      href: '/accommodation',
      children: [
        { href: '/accommodation', label: 'Browse Accommodation', desc: 'Rooms, studios & shared flats in Warsaw' },
        { href: '/accommodation/search', label: 'Search with Filters', desc: 'Filter by district, budget & stay length' },
        { href: '/districts', label: 'Warsaw Districts Guide', desc: 'Compare campuses & metro connections' },
        { href: '/landlords', label: 'For Landlords', desc: 'List your student property on ErasmusHousing' },
      ],
    },
    {
      id: 'community',
      label: 'Community',
      href: '/community',
    },
    {
      id: 'help',
      label: 'Help',
      href: '/help',
      children: [
        { href: '/how-it-works', label: 'How ErasmusHousing Works', desc: 'Step-by-step discovery and booking' },
        { href: '/help', label: 'Help Center', desc: 'Student and landlord guidance' },
        { href: '/faq', label: 'FAQ', desc: 'Answers on pricing, deposits & holds' },
        { href: '/about', label: 'About ErasmusHousing', desc: 'Our mission and Warsaw operations' },
        { href: '/contact', label: 'Contact Support', desc: 'Reach our support team' },
      ],
    },
  ];

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenuId(null);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const roleMeta = currentUser ? getRoleMeta(currentUser.role) : null;

  async function handleMobileLogout() {
    await fetch('/api/v1/auth/logout', { method: 'POST' });
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b-[3px] border-[#FFCC00] bg-[#003399] text-white shadow-sm">
      <div className="mx-auto flex h-[70px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Left Brand Wordmark */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFCC00] font-heading text-[15px] font-bold text-[#003399]">
            EH
          </span>
          <span className="font-heading text-[18px] font-bold tracking-[0.04em] text-white sm:text-[20px]">
            ERASMUS HOUSING
          </span>
        </Link>

        {/* Primary Navigation: Find a Home · Community · Help */}
        <nav
          ref={navRef}
          aria-label="Primary"
          onMouseLeave={() => setOpenMenuId(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {navGroups.map((group) => {
            const isOpen = openMenuId === group.id;
            const isActive =
              pathname === group.href ||
              (group.children?.some(
                (c) => pathname === c.href || pathname?.startsWith(`${c.href}/`),
              ) ??
                false);

            if (!group.children) {
              return (
                <Link
                  key={group.id}
                  href={group.href}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'bg-white/18 text-white'
                      : 'text-white/90 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {group.label}
                </Link>
              );
            }

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenMenuId(group.id)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenuId((cur) => (cur === group.id ? null : group.id))}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                    isActive || isOpen
                      ? 'bg-white/18 text-white'
                      : 'text-white/90 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen ? (
                  <div className="absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-2">
                    <div
                      role="menu"
                      className="overflow-hidden rounded-2xl border border-outline bg-neutral p-2 text-on-surface shadow-[0_20px_50px_rgba(23,43,77,0.18)]"
                    >
                      {group.children.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className="group flex items-start justify-between gap-2 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-surface"
                        >
                          <div>
                            <p className="text-[13px] font-semibold text-on-surface group-hover:text-[#003399]">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-snug text-muted">{item.desc}</p>
                          </div>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Right Controls: Currency + Language + Auth / Profile */}
        <div className="hidden items-center gap-2 lg:flex">
          <CurrencySwitcher />
          <FlagLanguageSwitcher />

          {currentUser ? (
            <UserProfileMenu user={currentUser} />
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-white/95 hover:bg-white/12"
              >
                {t.navLogin}
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#286C59] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#1f5546]"
              >
                <span>{t.navSignUp}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <CurrencySwitcher />
          <FlagLanguageSwitcher />
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/15 bg-neutral px-4 py-5 text-on-surface shadow-xl lg:hidden">
          <div className="mx-auto max-w-[1280px] space-y-4">
            <div className="grid gap-1.5">
              <Link
                href="/accommodation"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-on-surface hover:bg-surface"
              >
                Find a Home
              </Link>
              <Link
                href="/community"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-on-surface hover:bg-surface"
              >
                Student Community
              </Link>
              <Link
                href="/how-it-works"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-on-surface hover:bg-surface"
              >
                How It Works
              </Link>
              <Link
                href="/landlords"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-on-surface hover:bg-surface"
              >
                For Landlords
              </Link>
              <Link
                href="/help"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-on-surface hover:bg-surface"
              >
                Help &amp; FAQ
              </Link>
            </div>

            {currentUser && roleMeta ? (
              <div className="grid grid-cols-2 gap-2 border-t border-outline pt-4">
                <Link
                  href={roleMeta.homeHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-primary text-[13px] font-semibold text-white"
                >
                  {roleMeta.label} Portal
                </Link>
                <button
                  type="button"
                  onClick={handleMobileLogout}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-outline text-[13px] font-semibold text-on-surface cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 border-t border-outline pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-outline text-[13px] font-semibold text-on-surface"
                >
                  {t.navLogin}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-primary text-[13px] font-semibold text-white"
                >
                  {t.navSignUp}
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
