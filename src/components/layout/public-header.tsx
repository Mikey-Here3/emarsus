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
  editorialTitle?: string;
  editorialSub?: string;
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

/**
 * Sculpted Architectural Crest Logo — European Blue (#003399) + Gold (#FFCC00) + Friendly Green (#286C59)
 */
function BrandCrestLogo() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="11" fill="#003399" />
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="9.5"
        stroke="#FFCC00"
        strokeOpacity="0.45"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M10.5 22.5L22 11.8L33.5 22.5"
        stroke="#FFCC00"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M14.8 21.5V32H29.2V21.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="19.6" y="25" width="4.8" height="7" rx="1" fill="#FFCC00" />
      <circle cx="22" cy="18.2" r="1.7" fill="#FFFFFF" />
    </svg>
  );
}

function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="group"
      aria-label="Display currency"
      className="inline-flex h-9 items-center rounded-full border border-[#172B4D]/15 bg-white p-0.5 text-[11px] font-semibold tracking-wider text-[#172B4D]"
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
                ? 'bg-[#172B4D] text-white shadow-xs'
                : 'text-[#5E6C84] hover:text-[#172B4D]'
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
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#172B4D]/15 bg-white px-2.5 text-[#172B4D] transition-colors hover:border-[#003399] cursor-pointer"
      >
        <CountryFlag code={lang} className="h-3.5 w-5 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" />
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#5E6C84] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#003399]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-44 overflow-hidden rounded-2xl border border-[#172B4D]/12 bg-white p-1.5 shadow-[0_24px_56px_rgba(23,43,77,0.16)]"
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
                  active
                    ? 'bg-[#F6F4EC] text-[#003399]'
                    : 'text-[#172B4D] hover:bg-[#F6F4EC]/70'
                }`}
              >
                <span className="flex items-center gap-2">
                  <CountryFlag code={opt.code} className="h-3.5 w-5 rounded-[2px]" />
                  <span>{opt.label}</span>
                </span>
                {active ? <Check className="h-3.5 w-3.5 text-[#286C59]" /> : null}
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
        className="inline-flex h-9 items-center gap-2 rounded-full border border-[#172B4D]/15 bg-white pl-1 pr-3 text-[13px] font-medium text-[#172B4D] transition-colors hover:border-[#003399] cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#003399] text-[11px] font-bold text-[#FFCC00]">
          {getInitials(user.fullName)}
        </span>
        <span className="max-w-[96px] truncate">{firstName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#5E6C84] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-60 overflow-hidden rounded-2xl border border-[#172B4D]/12 bg-white p-2 shadow-[0_24px_56px_rgba(23,43,77,0.16)]"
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
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-on-surface hover:bg-[#F6F4EC]"
                >
                  <Icon className="h-4 w-4 text-[#003399]" aria-hidden="true" />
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
 * Full-Width Luxury Editorial Navigation Bar:
 * - Edge-to-edge luminous Warm Ivory / Alabaster architectural header with European Blue & Gold accents.
 * - Dual-voice luxury typography (DM Serif Display editorial mega-headers + precision tracked Manrope nav).
 * - Zero duplicate links: Contact Support is exclusively its own dedicated top-level navigation item.
 * - Instant hover close on every non-dropdown item, logo, and right utility cluster.
 */
export function PublicHeader({ currentUser = null }: { currentUser?: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, vb } = useLanguage();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const navGroups: NavGroup[] = [
    {
      id: 'find-a-home',
      label: vb.navFindHome,
      href: '/accommodation',
      editorialTitle: 'Find your Warsaw address.',
      editorialSub: 'Moderated rooms, studios, and shared apartments near top campuses.',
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
      editorialTitle: 'Guidance at every step.',
      editorialSub: 'Transparent policies, arrival answers, and how our booking holds work.',
      children: [
        { href: '/how-it-works', label: vb.subHowTitle, desc: vb.subHowDesc, icon: Compass },
        { href: '/help', label: vb.subHelpTitle, desc: vb.subHelpDesc, icon: HelpCircle },
        { href: '/faq', label: vb.subFaqTitle, desc: vb.subFaqDesc, icon: MessageSquare },
        { href: '/about', label: vb.subAboutTitle, desc: vb.subAboutDesc, icon: Users },
      ],
    },
    {
      id: 'contact-support',
      label: vb.subContactTitle,
      href: '/contact',
    },
  ];

  const activeOpenGroup = navGroups.find((g) => g.id === openMenuId && g.children);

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
        setScrolled(y > 12);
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
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMenuId(null)}
        className={`sticky top-0 z-40 w-full border-b border-[#172B4D]/10 bg-[#FBF9F4]/95 text-[#172B4D] backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_12px_36px_rgba(23,43,77,0.08)]' : ''
        }`}
      >
        {/* Top Razor-Thin European Blue Signature Hairline */}
        <div className="h-[3px] w-full bg-[#003399]" />

        {/* Full-Width Left-to-Right Editorial Bar */}
        <div className="flex h-[64px] w-full items-center justify-between gap-3 px-4 sm:h-[74px] sm:gap-4 sm:px-8 lg:px-12">
        {/* Far Left: Sculpted Brand Crest */}
        <Link
          href="/"
          aria-label="Home"
          onMouseEnter={() => setOpenMenuId(null)}
          className="group inline-flex shrink-0 items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003399]"
        >
          <BrandCrestLogo />
        </Link>

        {/* Center: Luxury Editorial Typography Navigation */}
        <nav aria-label="Primary" className="hidden h-full items-center gap-7 xl:gap-9 lg:flex">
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
                  className={`group relative flex h-full items-center text-[13px] font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#003399]' : 'text-[#172B4D]/80 hover:text-[#003399]'
                  }`}
                >
                  <span>{group.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#003399] transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            }

            return (
              <div
                key={group.id}
                className="relative flex h-full items-center"
                onMouseEnter={() => setOpenMenuId(group.id)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenuId((cur) => (cur === group.id ? null : group.id))}
                  className={`group relative flex h-full items-center gap-1.5 text-[13px] font-semibold tracking-[0.07em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    isActive || isOpen
                      ? 'text-[#003399]'
                      : 'text-[#172B4D]/80 hover:text-[#003399]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#003399]' : 'text-[#5E6C84]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#003399] transition-transform duration-300 origin-center ${
                      isActive || isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </nav>

        {/* Far Right: Minimalist Utility & Auth Cluster */}
        <div
          onMouseEnter={() => setOpenMenuId(null)}
          className="hidden items-center gap-2.5 lg:flex"
        >
          <CurrencySwitcher />
          <FlagLanguageSwitcher />
          <span aria-hidden="true" className="mx-1 h-5 w-[1px] bg-[#172B4D]/15" />

          {currentUser ? (
            <UserProfileMenu user={currentUser} signOutLabel={vb.navSignOut} />
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-2 text-[13px] font-semibold tracking-[0.04em] text-[#172B4D] transition-colors hover:text-[#003399] whitespace-nowrap"
              >
                {vb.navLogin}
              </Link>
              <Link
                href="/register"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#003399] px-5 text-[13px] font-semibold tracking-[0.03em] text-white shadow-[0_6px_18px_rgba(0,51,153,0.2)] transition-all hover:bg-[#286C59] whitespace-nowrap"
              >
                <span>{vb.navSignUp}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#172B4D]/20 bg-white px-3.5 text-[11px] font-bold tracking-[0.12em] text-[#172B4D] uppercase cursor-pointer"
          >
            {mobileOpen ? (
              <>
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </>
            ) : (
              <span>Menu</span>
            )}
          </button>
        </div>
      </div>

      {/* Live European Blue -> Gold Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-[#172B4D]/5">
        <div
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#003399] via-[#286C59] to-[#FFCC00] transition-transform duration-100"
        />
      </div>

      {/* Full-Width Architectural Editorial Mega-Panel — Absolutely Positioned Overlay (Zero Layout Shift) */}
      {activeOpenGroup && activeOpenGroup.children ? (
        <div
          role="menu"
          className="absolute top-full right-0 left-0 z-50 hidden w-full border-t border-[#172B4D]/10 bg-[#FBF9F4]/98 backdrop-blur-xl shadow-[0_28px_64px_rgba(23,43,77,0.16)] lg:block"
        >
          <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-8 px-12 py-8">
            {/* Editorial Serif Intro Column */}
            <div className="col-span-4 border-r border-[#172B4D]/10 pr-8">
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#286C59] uppercase">
                {activeOpenGroup.label}
              </p>
              <p className="mt-2 font-editorial text-[30px] italic leading-[1.15] text-[#172B4D]">
                {activeOpenGroup.editorialTitle}
              </p>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#5E6C84]">
                {activeOpenGroup.editorialSub}
              </p>
            </div>

            {/* Clean Architectural Destination Columns */}
            <div
              className={`col-span-8 grid gap-4 ${
                activeOpenGroup.children.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
              }`}
            >
              {activeOpenGroup.children.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setOpenMenuId(null)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#172B4D]/10 bg-white p-5 transition-all hover:border-[#003399] hover:shadow-[0_12px_28px_rgba(0,51,153,0.08)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6F4EC] text-[#003399] transition-colors group-hover:bg-[#003399] group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#5E6C84] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#003399]" />
                    </div>
                    <div className="mt-4">
                      <p className="font-heading text-[15px] font-bold text-[#172B4D] group-hover:text-[#003399]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-[#5E6C84]">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
      </header>

      {/* Full-Height Mobile Luxury Editorial Drawer — Sibling outside <header> so backdrop-blur never traps position:fixed */}
      {mobileOpen ? (
        <div className="fixed inset-x-0 top-[69px] bottom-0 z-50 overflow-y-auto bg-[#FBF9F4] px-4 py-6 text-[#172B4D] shadow-2xl sm:top-[79px] sm:px-6 lg:hidden">
          <div className="mx-auto max-w-lg space-y-6 pb-12">
            <div className="divide-y divide-[#172B4D]/10">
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
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[52px] items-center justify-between py-3 font-editorial text-[22px] transition-colors ${
                      active ? 'italic text-[#003399]' : 'text-[#172B4D] hover:text-[#003399]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#5E6C84]" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            {/* Currency & Language Controls */}
            <div className="space-y-3 rounded-2xl border border-[#172B4D]/12 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5E6C84]">
                  {vb.navCurrency}
                </span>
                <CurrencySwitcher />
              </div>

              <div className="border-t border-[#172B4D]/10 pt-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5E6C84]">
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
                            ? 'border-[#003399] bg-[#F6F4EC] text-[#003399]'
                            : 'border-[#172B4D]/12 bg-white text-[#172B4D]'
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
              <div className="space-y-2.5 border-t border-[#172B4D]/10 pt-4">
                <div className="rounded-xl bg-white px-4 py-3 border border-[#172B4D]/10">
                  <p className="truncate text-[14px] font-semibold text-on-surface">
                    {currentUser.fullName}
                  </p>
                  <p className="truncate text-[12px] text-muted">{currentUser.email}</p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href={roleMeta.homeHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#003399] text-[14px] font-semibold text-white"
                  >
                    {roleMeta.label} Portal
                  </Link>
                  <button
                    type="button"
                    onClick={handleMobileLogout}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#172B4D]/20 text-[14px] font-semibold text-error cursor-pointer"
                  >
                    {vb.navSignOut}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 border-t border-[#172B4D]/10 pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#172B4D]/20 bg-white text-[14px] font-semibold text-[#172B4D]"
                >
                  {vb.navLogin}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#003399] text-[14px] font-semibold text-white"
                >
                  {vb.navSignUp}
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
