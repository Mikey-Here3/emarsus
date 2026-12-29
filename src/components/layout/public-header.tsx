'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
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
  index: string;
  label: string;
  href: string;
  children?: SubMenuItem[];
  spotlight?: {
    tag: string;
    title: string;
    body: string;
    href: string;
    cta: string;
    tone: 'ivory' | 'green';
  };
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

function BrandCrestLogo() {
  return (
    <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFCC00] shadow-[0_6px_18px_rgba(255,204,0,0.3)] transition-all duration-300 group-hover:scale-105 group-hover:rotate-[-3deg]">
      <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
        {/* Outer European Compass Arc */}
        <circle
          cx="22"
          cy="22"
          r="17"
          stroke="#003399"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          opacity="0.4"
          fill="none"
        />
        {/* Architectural Roof */}
        <path
          d="M10.5 22.5L22 12L33.5 22.5"
          stroke="#003399"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* House Walls */}
        <path
          d="M14.5 21.5V32H29.5V21.5"
          stroke="#003399"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Friendly Green Doorway */}
        <rect x="19.5" y="24.8" width="5" height="7.2" rx="1.2" fill="#286C59" />
        {/* Attic Beacon Dot */}
        <circle cx="22" cy="18.5" r="1.8" fill="#003399" />
      </svg>
    </span>
  );
}

function CurrencySwitcher({ dark = true }: { dark?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="group"
      aria-label="Display currency"
      className={`inline-flex h-9 items-center rounded-full p-0.5 text-[11px] font-semibold ${
        dark
          ? 'border border-white/18 bg-white/[0.08] text-white'
          : 'border border-outline bg-canvas text-secondary'
      }`}
    >
      {(['EUR', 'PLN'] as const).map((c) => {
        const active = currency === c;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
              active
                ? dark
                  ? 'bg-[#FFCC00] text-[#003399] shadow-xs'
                  : 'bg-[#003399] text-white shadow-xs'
                : dark
                  ? 'text-white/80 hover:text-white'
                  : 'text-secondary hover:text-on-surface'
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
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.08] px-2.5 text-white transition-colors hover:bg-white/18 cursor-pointer"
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
          className="absolute top-[calc(100%+12px)] right-0 z-50 w-44 overflow-hidden rounded-2xl border border-outline bg-neutral p-1.5 shadow-[0_24px_56px_rgba(23,43,77,0.22)]"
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

function UserProfileMenu({ user, signOutLabel }: { user: HeaderUser; signOutLabel: string }) {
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
        <span className="max-w-[96px] truncate">{firstName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+12px)] right-0 z-50 w-60 overflow-hidden rounded-2xl border border-outline bg-neutral p-2 shadow-[0_24px_56px_rgba(23,43,77,0.22)]"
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
              <span>{signingOut ? '…' : signOutLabel}</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Redesigned Floating European Architectural Dock Navigation Bar:
 * - Sculpted floating European Blue (#003399) command dock with specular edge & live #FFCC00 progress hairline.
 * - Custom SVG Crest Logo on the left (zero text clutter).
 * - Editorial numbered center navigation (`01`–`05`) with 2-column Bento Mega-Dropdowns.
 * - Clean mobile bar & full-height editorial drawer with 46px+ tap targets.
 */
export function PublicHeader({ currentUser = null }: { currentUser?: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, vb } = useLanguage();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const navGroups: NavGroup[] = [
    {
      id: 'find-a-home',
      index: '01',
      label: vb.navFindHome,
      href: '/accommodation',
      children: [
        { href: '/accommodation', label: vb.subBrowseTitle, desc: vb.subBrowseDesc, icon: Home },
        { href: '/accommodation/search', label: vb.subSearchTitle, desc: vb.subSearchDesc, icon: Search },
        { href: '/districts', label: vb.subDistrictsTitle, desc: vb.subDistrictsDesc, icon: Map },
      ],
      spotlight: {
        tag: 'WARSAW GUIDE',
        title: 'Compare campuses & Metro M1/M2',
        body: 'Explore Mokotów, Śródmieście, Wola, and Ochota by commute time and student budget.',
        href: '/districts',
        cta: 'Open districts guide',
        tone: 'ivory',
      },
    },
    {
      id: 'erasmus-community',
      index: '02',
      label: `Erasmus ${vb.navCommunity}`,
      href: '/community',
    },
    {
      id: 'landlords',
      index: '03',
      label: vb.navLandlords,
      href: '/landlords',
    },
    {
      id: 'help',
      index: '04',
      label: vb.navHelp,
      href: '/help',
      children: [
        { href: '/how-it-works', label: vb.subHowTitle, desc: vb.subHowDesc, icon: Compass },
        { href: '/help', label: vb.subHelpTitle, desc: vb.subHelpDesc, icon: HelpCircle },
        { href: '/faq', label: vb.subFaqTitle, desc: vb.subFaqDesc, icon: MessageSquare },
        { href: '/about', label: vb.subAboutTitle, desc: vb.subAboutDesc, icon: Users },
        { href: '/contact', label: vb.subContactTitle, desc: vb.subContactDesc, icon: LifeBuoy },
      ],
      spotlight: {
        tag: 'SUPPORT TEAM',
        title: 'Personal guidance in your language',
        body: 'Questions about move-in dates, deposits, or listings? Talk directly to our team.',
        href: '/contact',
        cta: 'Contact Support',
        tone: 'green',
      },
    },
    {
      id: 'contact-support',
      index: '05',
      label: vb.subContactTitle,
      href: '/contact',
    },
  ];

  useEffect(() => {
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        setScrolled(y > 20);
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
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setMobileOpen(false);
      }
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
    <header className="sticky top-0 z-40 w-full bg-[#F6F4EC]/85 px-3 pt-2.5 pb-2.5 backdrop-blur-md sm:px-6">
      <div
        className={`relative mx-auto max-w-[1320px] rounded-[22px] border border-[#003399]/15 bg-[#003399] text-white transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_18px_46px_rgba(0,30,90,0.28)]'
            : 'shadow-[0_10px_28px_rgba(0,30,90,0.16)]'
        }`}
      >
        <div className="flex h-[66px] items-center justify-between gap-3 px-3.5 sm:h-[72px] sm:px-5">
          {/* Left: Sculpted Custom SVG Brand Crest */}
          <Link
            href="/"
            aria-label="Home"
            className="group inline-flex shrink-0 items-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            <BrandCrestLogo />
          </Link>

          {/* Center: Numbered European Command Rail (Desktop) */}
          <nav
            ref={navRef}
            aria-label="Primary"
            onMouseLeave={() => setOpenMenuId(null)}
            className="hidden items-center gap-1 rounded-full border border-white/14 bg-[#00287A]/70 p-1 lg:flex"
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
                    className={`group inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-[#003399] shadow-xs'
                        : 'text-white/90 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'text-[#286C59]' : 'text-[#FFCC00]/80'
                      }`}
                    >
                      {group.index}
                    </span>
                    <span>{group.label}</span>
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                      isActive || isOpen
                        ? 'bg-white text-[#003399] shadow-xs'
                        : 'text-white/90 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive || isOpen ? 'text-[#286C59]' : 'text-[#FFCC00]/80'
                      }`}
                    >
                      {group.index}
                    </span>
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* 2-Column Bento Mega-Dropdown */}
                  {isOpen ? (
                    <div className="absolute top-full left-1/2 z-50 w-[520px] -translate-x-1/2 pt-3.5">
                      <div
                        role="menu"
                        className="grid grid-cols-12 gap-2 overflow-hidden rounded-[24px] border border-outline bg-neutral p-2.5 text-on-surface shadow-[0_28px_70px_rgba(23,43,77,0.24)]"
                      >
                        <div className="col-span-7 space-y-1">
                          {group.children.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                onClick={() => setOpenMenuId(null)}
                                className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-surface"
                              >
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF0F8] text-[#003399] transition-colors group-hover:bg-[#003399] group-hover:text-white">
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

                        {group.spotlight ? (
                          <Link
                            href={group.spotlight.href}
                            onClick={() => setOpenMenuId(null)}
                            className={`col-span-5 flex flex-col justify-between rounded-2xl p-4 transition-transform hover:scale-[1.01] ${
                              group.spotlight.tone === 'green'
                                ? 'bg-[#286C59] text-white'
                                : 'border border-outline bg-[#F6F4EC] text-[#172B4D]'
                            }`}
                          >
                            <div>
                              <span
                                className={`font-mono text-[10px] font-semibold tracking-widest uppercase ${
                                  group.spotlight.tone === 'green'
                                    ? 'text-[#FFCC00]'
                                    : 'text-[#003399]'
                                }`}
                              >
                                {group.spotlight.tag}
                              </span>
                              <p className="mt-2 font-heading text-[15px] font-bold leading-snug">
                                {group.spotlight.title}
                              </p>
                              <p
                                className={`mt-1.5 text-[12px] leading-relaxed ${
                                  group.spotlight.tone === 'green'
                                    ? 'text-white/85'
                                    : 'text-secondary'
                                }`}
                              >
                                {group.spotlight.body}
                              </p>
                            </div>
                            <span
                              className={`mt-4 inline-flex items-center gap-1 text-[12px] font-semibold ${
                                group.spotlight.tone === 'green'
                                  ? 'text-[#FFCC00]'
                                  : 'text-[#003399]'
                              }`}
                            >
                              <span>{group.spotlight.cta}</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* Right: Utility Cluster (Desktop) */}
          <div className="hidden items-center gap-2 lg:flex">
            <CurrencySwitcher />
            <FlagLanguageSwitcher />

            {currentUser ? (
              <UserProfileMenu user={currentUser} signOutLabel={vb.navSignOut} />
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full px-3 py-2 text-[13px] font-medium text-white/95 transition-colors hover:bg-white/12 whitespace-nowrap"
                >
                  {vb.navLogin}
                </Link>
                <Link
                  href="/register"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#286C59] px-4 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(40,108,89,0.35)] transition-all hover:bg-[#1f5546] whitespace-nowrap"
                >
                  <span>{vb.navSignUp}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Controls — Zero Crowding */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <FlagLanguageSwitcher />
            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 text-[12px] font-semibold text-white cursor-pointer"
            >
              {mobileOpen ? (
                <>
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <span className="flex flex-col gap-1" aria-hidden="true">
                    <span className="h-[1.8px] w-4 rounded-full bg-[#FFCC00]" />
                    <span className="h-[1.8px] w-3 rounded-full bg-white" />
                  </span>
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Integrated Golden Scroll-Progress Hairline Along Bottom of Dock */}
        <div className="mx-5 h-[2.5px] overflow-hidden rounded-full bg-white/12">
          <div
            aria-hidden="true"
            style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }}
            className="h-full w-full origin-left bg-[#FFCC00] transition-transform duration-100"
          />
        </div>
      </div>

      {/* Full-Height Mobile Editorial Sheet Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-x-0 top-[86px] bottom-0 z-50 overflow-y-auto bg-neutral px-4 py-5 text-on-surface shadow-2xl sm:top-[92px] lg:hidden">
          <div className="mx-auto max-w-lg space-y-5 pb-12">
            <div className="space-y-1">
              {[
                { num: '01', href: '/accommodation', label: vb.subBrowseTitle, icon: Home },
                { num: '02', href: '/accommodation/search', label: vb.subSearchTitle, icon: Search },
                { num: '03', href: '/districts', label: vb.subDistrictsTitle, icon: Map },
                { num: '04', href: '/community', label: `Erasmus ${vb.navCommunity}`, icon: Users },
                { num: '05', href: '/landlords', label: vb.navLandlords, icon: Building2 },
                { num: '06', href: '/how-it-works', label: vb.subHowTitle, icon: Compass },
                { num: '07', href: '/help', label: vb.subHelpTitle, icon: HelpCircle },
                { num: '08', href: '/faq', label: vb.subFaqTitle, icon: MessageSquare },
                { num: '09', href: '/contact', label: vb.subContactTitle, icon: LifeBuoy },
              ].map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#EAF0F8] text-[#003399]'
                        : 'text-on-surface hover:bg-surface'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#286C59]">{item.num}</span>
                      <Icon className="h-4 w-4 shrink-0 text-[#003399]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            {/* Currency & Language Controls */}
            <div className="space-y-3 rounded-2xl border border-outline bg-canvas/80 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-muted">
                  {vb.navCurrency}
                </span>
                <CurrencySwitcher dark={false} />
              </div>

              <div className="border-t border-outline pt-3">
                <span className="block text-[12px] font-semibold uppercase tracking-wider text-muted">
                  {vb.navLanguage}
                </span>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {LANGUAGES.map((opt) => {
                    const active = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setLang(opt.code as LanguageCode)}
                        className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-2.5 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#003399] bg-[#EAF0F8] text-[#003399]'
                            : 'border-outline bg-white text-on-surface'
                        }`}
                      >
                        <CountryFlag code={opt.code} className="h-3.5 w-5 shrink-0 rounded-[2px]" />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Auth / Profile Actions */}
            {currentUser && roleMeta ? (
              <div className="space-y-2.5 border-t border-outline pt-4">
                <div className="rounded-xl bg-surface px-4 py-3">
                  <p className="truncate text-[14px] font-semibold text-on-surface">
                    {currentUser.fullName}
                  </p>
                  <p className="truncate text-[12px] text-muted">{currentUser.email}</p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href={roleMeta.homeHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-primary text-[14px] font-semibold text-white"
                  >
                    {roleMeta.label} Portal
                  </Link>
                  <button
                    type="button"
                    onClick={handleMobileLogout}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-outline text-[14px] font-semibold text-error cursor-pointer"
                  >
                    {vb.navSignOut}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 border-t border-outline pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-outline bg-white text-[14px] font-semibold text-on-surface"
                >
                  {vb.navLogin}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#286C59] text-[14px] font-semibold text-white"
                >
                  {vb.navSignUp}
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
