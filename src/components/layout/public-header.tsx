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
  HelpCircle,
  Home,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Map,
  Menu,
  MessageSquare,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  User,
  Users,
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
  icon: typeof Home;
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
      className="inline-flex h-9 items-center rounded-full border border-white/20 bg-white/10 p-0.5 text-[11px] font-semibold text-white"
    >
      {(['EUR', 'PLN'] as const).map((c) => {
        const active = currency === c;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
              active ? 'bg-white text-[#003399] shadow-xs' : 'text-white/80 hover:text-white'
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
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 text-white transition-colors hover:bg-white/20 cursor-pointer"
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
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-44 overflow-hidden rounded-2xl border border-outline bg-neutral p-1.5 shadow-[0_20px_50px_rgba(23,43,77,0.18)]"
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
        className="inline-flex h-9 items-center gap-2 rounded-full border border-white/25 bg-white/12 pl-1 pr-3 text-[13px] font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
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
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-60 overflow-hidden rounded-2xl border border-outline bg-neutral p-2 shadow-[0_20px_50px_rgba(23,43,77,0.18)]"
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
 * Impactful European Blue (#003399) Navigation Bar with integrated scroll-progress accent bar,
 * clean icon-backed dropdown menus, and zero hydration traps.
 */
export function PublicHeader({ currentUser = null }: { currentUser?: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const navGroups: NavGroup[] = [
    {
      id: 'find-a-home',
      label: 'Find a Home',
      href: '/accommodation',
      children: [
        {
          href: '/accommodation',
          label: 'Browse Accommodation',
          desc: 'Rooms, studios & shared flats in Warsaw',
          icon: Home,
        },
        {
          href: '/accommodation/search',
          label: 'Search with Filters',
          desc: 'Filter by district, budget & stay length',
          icon: Search,
        },
        {
          href: '/districts',
          label: 'Warsaw Districts Guide',
          desc: 'Compare campuses & metro corridors',
          icon: Map,
        },
      ],
    },
    {
      id: 'community',
      label: 'Community',
      href: '/community',
    },
    {
      id: 'landlords',
      label: 'For Landlords',
      href: '/landlords',
    },
    {
      id: 'help',
      label: 'Help',
      href: '/help',
      children: [
        {
          href: '/how-it-works',
          label: 'How ErasmusHousing Works',
          desc: 'Step-by-step discovery and booking',
          icon: Compass,
        },
        {
          href: '/help',
          label: 'Help Center',
          desc: 'Student and landlord guidance',
          icon: HelpCircle,
        },
        {
          href: '/faq',
          label: 'FAQ',
          desc: 'Answers on pricing, deposits & holds',
          icon: MessageSquare,
        },
        {
          href: '/about',
          label: 'About ErasmusHousing',
          desc: 'Our mission and Warsaw operations',
          icon: Users,
        },
        {
          href: '/contact',
          label: 'Contact Support',
          desc: 'Speak directly with our team',
          icon: LifeBuoy,
        },
      ],
    },
  ];

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        setScrolled(y > 16);
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(Math.min(1, Math.max(0, y / max)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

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
    <header
      className={`sticky top-0 z-40 w-full bg-[#003399] text-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_12px_32px_rgba(0,30,90,0.22)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Left Brand Lockup */}
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFCC00] font-heading text-[15px] font-extrabold tracking-tight text-[#003399] shadow-xs transition-transform duration-200 group-hover:scale-105">
            EH
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[17px] font-bold tracking-[0.05em] text-white sm:text-[18px]">
              ERASMUS HOUSING
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium tracking-[0.12em] text-white/70 uppercase sm:block">
              Warsaw · Student Living &amp; Community
            </span>
          </span>
        </Link>

        {/* Center Primary Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary"
          onMouseLeave={() => setOpenMenuId(null)}
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 lg:flex"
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
                  className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-[#003399] shadow-xs'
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
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                    isActive || isOpen
                      ? 'bg-white text-[#003399] shadow-xs'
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
                  <div className="absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-3">
                    <div
                      role="menu"
                      className="overflow-hidden rounded-2xl border border-outline bg-neutral p-2 text-on-surface shadow-[0_24px_60px_rgba(23,43,77,0.2)]"
                    >
                      {group.children.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setOpenMenuId(null)}
                            className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF0F8] text-[#003399] transition-colors group-hover:bg-[#003399] group-hover:text-white">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[13px] font-semibold text-on-surface group-hover:text-[#003399]">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-[11px] leading-snug text-muted">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <CurrencySwitcher />
          <FlagLanguageSwitcher />

          {currentUser ? (
            <UserProfileMenu user={currentUser} />
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-white/95 transition-colors hover:bg-white/12"
              >
                {t.navLogin}
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#286C59] px-4 text-[13px] font-semibold text-white shadow-xs transition-all hover:bg-[#1f5546] hover:shadow-md"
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

      {/* Bottom European Yellow Rule + Live Scroll Progress Rail */}
      <div className="relative h-[3px] w-full bg-[#FFCC00]/35">
        <div
          aria-hidden="true"
          style={{ transform: `scaleX(${Math.max(0.08, scrollProgress)})` }}
          className="h-full w-full origin-left bg-[#FFCC00] transition-transform duration-100"
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/15 bg-neutral px-4 py-5 text-on-surface shadow-xl lg:hidden">
          <div className="mx-auto max-w-[1280px] space-y-4">
            <div className="grid gap-1.5">
              {[
                { href: '/accommodation', label: 'Find a Home' },
                { href: '/community', label: 'Student Community' },
                { href: '/landlords', label: 'For Landlords' },
                { href: '/how-it-works', label: 'How It Works' },
                { href: '/help', label: 'Help & FAQ' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-on-surface hover:bg-surface"
                >
                  {item.label}
                </Link>
              ))}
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
