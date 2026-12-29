'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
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

function BrandLogoMark() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="11" fill="#FFCC00" />
      <path
        d="M10 22.5L22 11.5L34 22.5"
        stroke="#003399"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M14.5 21.5V32.5H29.5V21.5"
        stroke="#003399"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="19.5" y="25" width="5" height="7.5" rx="1.2" fill="#286C59" />
      <circle cx="22" cy="18.2" r="1.9" fill="#003399" />
    </svg>
  );
}

function CurrencySwitcher({ dark = true }: { dark?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="group"
      aria-label="Display currency"
      className={`inline-flex h-9 items-center rounded-lg p-0.5 text-[11px] font-semibold ${
        dark
          ? 'border border-white/20 bg-white/10 text-white'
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
            className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
              active
                ? dark
                  ? 'bg-[#FFCC00] text-[#003399]'
                  : 'bg-[#003399] text-white'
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
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 text-white transition-colors hover:bg-white/20 cursor-pointer"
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
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-44 overflow-hidden rounded-xl border border-outline bg-neutral p-1.5 shadow-[0_20px_50px_rgba(23,43,77,0.2)]"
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
                className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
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
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/25 bg-white/12 pl-1.5 pr-3 text-[13px] font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FFCC00] text-[11px] font-bold text-[#172B4D]">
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
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-60 overflow-hidden rounded-xl border border-outline bg-neutral p-2 shadow-[0_20px_50px_rgba(23,43,77,0.2)]"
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
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-on-surface hover:bg-surface"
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
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-error hover:bg-red-50 cursor-pointer"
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
 * Full-Width Edge-to-Edge Left-to-Right Navigation Bar:
 * - Spans 100% viewport width cleanly (no floating box).
 * - Instant hover switching: hovering any non-dropdown link, logo, or right controls immediately closes any open submenu.
 * - Full-width clean European Blue (#003399) header with golden (#FFCC00) scroll progress hairline.
 */
export function PublicHeader({ currentUser = null }: { currentUser?: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, vb } = useLanguage();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  const navGroups: NavGroup[] = [
    {
      id: 'find-a-home',
      label: vb.navFindHome,
      href: '/accommodation',
      children: [
        { href: '/accommodation', label: vb.subBrowseTitle, desc: vb.subBrowseDesc, icon: Home },
        { href: '/accommodation/search', label: vb.subSearchTitle, desc: vb.subSearchDesc, icon: Search },
        { href: '/districts', label: vb.subDistrictsTitle, desc: vb.subDistrictsDesc, icon: Map },
      ],
    },
    {
      id: 'erasmus-community',
      label: `Erasmus ${vb.navCommunity}`,
      href: '/community',
    },
    {
      id: 'landlords',
      label: vb.navLandlords,
      href: '/landlords',
    },
    {
      id: 'help',
      label: vb.navHelp,
      href: '/help',
      children: [
        { href: '/how-it-works', label: vb.subHowTitle, desc: vb.subHowDesc, icon: Compass },
        { href: '/help', label: vb.subHelpTitle, desc: vb.subHelpDesc, icon: HelpCircle },
        { href: '/faq', label: vb.subFaqTitle, desc: vb.subFaqDesc, icon: MessageSquare },
        { href: '/about', label: vb.subAboutTitle, desc: vb.subAboutDesc, icon: Users },
        { href: '/contact', label: vb.subContactTitle, desc: vb.subContactDesc, icon: LifeBuoy },
      ],
    },
    {
      id: 'contact-support',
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
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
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
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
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
    <header
      ref={headerRef}
      onMouseLeave={() => setOpenMenuId(null)}
      className="sticky top-0 z-40 w-full bg-[#003399] text-white shadow-[0_6px_24px_rgba(0,30,90,0.18)]"
    >
      {/* Full-Width Left-to-Right Bar */}
      <div className="flex h-[72px] w-full items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        {/* Left: Custom Logo + Primary Navigation */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            href="/"
            aria-label="Home"
            onMouseEnter={() => setOpenMenuId(null)}
            className="group inline-flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            <BrandLogoMark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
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
                    onMouseEnter={() => setOpenMenuId(null)}
                    className={`relative flex h-[72px] items-center px-3.5 text-[14px] font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-[#FFCC00]' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    <span>{group.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 bottom-0 left-3.5 h-[3px] rounded-t-full bg-[#FFCC00]"
                      />
                    ) : null}
                  </Link>
                );
              }

              return (
                <div
                  key={group.id}
                  className="relative flex h-[72px] items-center"
                  onMouseEnter={() => setOpenMenuId(group.id)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenMenuId((cur) => (cur === group.id ? null : group.id))}
                    className={`relative flex h-full items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive || isOpen ? 'text-[#FFCC00]' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    {isActive || isOpen ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 bottom-0 left-3.5 h-[3px] rounded-t-full bg-[#FFCC00]"
                      />
                    ) : null}
                  </button>

                  {isOpen ? (
                    <div
                      role="menu"
                      className="absolute top-full left-0 z-50 w-80 overflow-hidden rounded-b-2xl border border-t-0 border-outline bg-neutral p-2 text-on-surface shadow-[0_24px_56px_rgba(23,43,77,0.22)]"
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
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right: Currency, Language & Auth (immediately closes any open nav submenu on hover) */}
        <div
          onMouseEnter={() => setOpenMenuId(null)}
          className="hidden items-center gap-2.5 lg:flex"
        >
          <CurrencySwitcher />
          <FlagLanguageSwitcher />
          <span aria-hidden="true" className="mx-1 h-5 w-[1px] bg-white/20" />

          {currentUser ? (
            <UserProfileMenu user={currentUser} signOutLabel={vb.navSignOut} />
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-white/95 transition-colors hover:bg-white/12 whitespace-nowrap"
              >
                {vb.navLogin}
              </Link>
              <Link
                href="/register"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#286C59] px-4.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1f5546] whitespace-nowrap"
              >
                <span>{vb.navSignUp}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <FlagLanguageSwitcher />
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Bottom European Yellow Accent & Live Scroll Progress Line */}
      <div className="h-[3px] w-full bg-[#FFCC00]/30">
        <div
          aria-hidden="true"
          style={{ transform: `scaleX(${Math.max(0.05, scrollProgress)})` }}
          className="h-full w-full origin-left bg-[#FFCC00] transition-transform duration-100"
        />
      </div>

      {/* Full-Width Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-x-0 top-[75px] bottom-0 z-50 overflow-y-auto bg-neutral px-4 py-5 text-on-surface shadow-2xl lg:hidden">
          <div className="mx-auto max-w-lg space-y-5 pb-12">
            <div className="space-y-1">
              {[
                { href: '/accommodation', label: vb.subBrowseTitle, icon: Home },
                { href: '/accommodation/search', label: vb.subSearchTitle, icon: Search },
                { href: '/districts', label: vb.subDistrictsTitle, icon: Map },
                { href: '/community', label: `Erasmus ${vb.navCommunity}`, icon: Users },
                { href: '/landlords', label: vb.navLandlords, icon: Building2 },
                { href: '/how-it-works', label: vb.subHowTitle, icon: Compass },
                { href: '/help', label: vb.subHelpTitle, icon: HelpCircle },
                { href: '/faq', label: vb.subFaqTitle, icon: MessageSquare },
                { href: '/contact', label: vb.subContactTitle, icon: LifeBuoy },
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
                      <Icon className="h-4 w-4 shrink-0 text-[#003399]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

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
