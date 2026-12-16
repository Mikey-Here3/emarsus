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
import { Button } from '@/components/ui/button';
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
  children: SubMenuItem[];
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
        { href: '/student/discover', label: 'Deep Search Warsaw', icon: Compass },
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

function CurrencySwitcher({ overHero }: { overHero: boolean }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="group"
      aria-label="Display currency"
      className={`inline-flex h-10 items-center rounded-full p-1 text-[11px] font-semibold ${
        overHero
          ? 'border border-white/25 bg-white/10 text-white backdrop-blur-md'
          : 'border border-outline bg-neutral text-secondary'
      }`}
    >
      {(['PLN', 'EUR'] as const).map((c) => {
        const active = currency === c;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
              active
                ? overHero
                  ? 'bg-white text-obsidian'
                  : 'bg-obsidian text-white'
                : overHero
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

function FlagLanguageSwitcher({ overHero }: { overHero: boolean }) {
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
        className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3 transition-all cursor-pointer ${
          overHero
            ? 'text-white hover:bg-white/15'
            : 'border border-outline bg-neutral text-on-surface hover:border-on-surface'
        }`}
      >
        <CountryFlag code={lang} className="h-4 w-6 rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.16)]" />
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-48 overflow-hidden rounded-[18px] border border-outline bg-neutral p-1.5 shadow-[0_18px_45px_rgba(11,15,20,0.16)]"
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
                className={`flex w-full items-center justify-between gap-3 rounded-[12px] px-3 py-2.5 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                  active ? 'bg-surface text-on-surface' : 'text-on-surface hover:bg-surface/70'
                }`}
              >
                <span className="flex items-center gap-2.5">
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

function UserProfileMenu({ user, overHero }: { user: HeaderUser; overHero: boolean }) {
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
        className={`inline-flex h-10 items-center gap-2.5 rounded-full pl-1.5 pr-3.5 text-[13px] font-medium transition-all cursor-pointer ${
          overHero
            ? 'border border-white/25 bg-white/12 text-white backdrop-blur-md hover:bg-white/20'
            : 'border border-outline bg-neutral text-on-surface hover:border-obsidian/40'
        }`}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-obsidian text-[11px] font-semibold text-white">
          {getInitials(user.fullName)}
        </span>
        <span className="max-w-[110px] truncate">{firstName}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            overHero ? 'bg-white/20 text-white' : 'bg-info text-obsidian'
          }`}
        >
          {roleMeta.label}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+10px)] right-0 z-50 w-64 overflow-hidden rounded-[20px] border border-outline bg-neutral p-2 shadow-[0_20px_50px_rgba(11,15,20,0.16)]"
        >
          <div className="border-b border-outline px-3 py-2.5">
            <p className="truncate text-[13px] font-semibold text-on-surface">{user.fullName}</p>
            <p className="truncate text-[11px] text-muted">{user.email}</p>
          </div>

          <div className="py-1.5">
            {roleMeta.links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-[12px] px-3 py-2.5 text-[13px] font-medium text-on-surface transition-colors hover:bg-surface"
                >
                  <Icon className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="border-t border-outline pt-1.5">
            <button
              type="button"
              role="menuitem"
              disabled={signingOut}
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2.5 text-left text-[13px] font-medium text-error transition-colors hover:bg-red-50 cursor-pointer"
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

export function PublicHeader({ currentUser = null }: { currentUser?: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const navGroups: NavGroup[] = [
    {
      id: 'explore',
      label: t.navExplore,
      children: [
        { href: '/accommodation', label: 'Explore Warsaw Stays', desc: 'Verified rooms, studios & apartments' },
        { href: '/accommodation/search', label: 'Deep Search & Filters', desc: 'Filter by district, bills, amenities & stay' },
        { href: '/districts', label: 'Warsaw Districts Guide', desc: 'Compare Metro M1/M2 & campus commutes' },
        { href: '/student-housing', label: 'Student Housing', desc: 'Built for Erasmus+ & exchange students' },
      ],
    },
    {
      id: 'how',
      label: t.navHowItWorks,
      children: [
        { href: '/how-it-works', label: 'How Booking Works', desc: 'Free requests, 48h holds & confirmation' },
        { href: '/guarantee', label: 'Kwartier Guarantee', desc: 'Zero scams & protected move-in standards' },
        { href: '/blog', label: 'Blog & City Guides', desc: 'Contracts, bills & Warsaw arrival tips' },
      ],
    },
    {
      id: 'landlords',
      label: t.navLandlords,
      children: [
        { href: '/landlords', label: 'Publish Your Property', desc: 'Reach verified international students' },
        { href: '/resources', label: 'Landlord Resource Center', desc: 'Unit setup, pricing & calendar guides' },
        { href: '/partners', label: 'Partner Program & Rewards', desc: 'Collaborate with Kwartier in Poland' },
        { href: '/institutions', label: 'Universities & Institutions', desc: 'Official campus housing partnerships' },
      ],
    },
    {
      id: 'help',
      label: t.navHelp,
      children: [
        { href: '/help', label: 'Help Center', desc: 'Student, landlord & booking guidance' },
        { href: '/faq', label: 'Frequently Asked Questions', desc: 'Clear answers on holds, bills & rules' },
        { href: '/about', label: 'About Kwartier', desc: 'Our Warsaw-first European mission' },
        { href: '/contact', label: 'Contact Support', desc: 'Speak directly with our Warsaw team' },
        { href: '/careers', label: 'Join Us / Careers', desc: 'Build the future of student housing' },
      ],
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const isOverHero = pathname === '/' && !scrolled;
  const roleMeta = currentUser ? getRoleMeta(currentUser.role) : null;

  async function handleMobileLogout() {
    await fetch('/api/v1/auth/logout', { method: 'POST' });
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-3 sm:px-8 transition-all duration-300">
      <div
        className={`mx-auto grid max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-4 transition-all duration-300 ${
          scrolled
            ? 'h-[72px] rounded-[20px] border border-outline/90 bg-neutral/92 px-6 shadow-[0_12px_36px_rgba(11,15,20,0.07)] backdrop-blur-xl sm:px-8'
            : 'h-[82px] border border-transparent bg-transparent px-2 sm:px-4'
        }`}
      >
        {/* Left Brand */}
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-12 ${
              isOverHero ? 'text-white' : 'bg-obsidian text-neutral'
            }`}
          >
            <Compass
              className={`h-5 w-5 ${isOverHero ? 'text-[#F7D7A8]' : 'text-primary'}`}
              aria-hidden="true"
            />
          </span>
          <span
            className={`font-heading text-[24px] font-semibold tracking-tight transition-colors ${
              isOverHero ? 'text-white' : 'text-on-surface'
            }`}
          >
            kwartier<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Center Navigation with Reliable Click/Hover Sub-Menus */}
        <nav
          ref={navRef}
          aria-label="Primary"
          onMouseLeave={() => setOpenMenuId(null)}
          className="hidden items-center justify-center gap-1 lg:flex"
        >
          {navGroups.map((group) => {
            const isOpen = openMenuId === group.id;
            const isActive =
              pathname !== '/' &&
              group.children.some(
                (c) => pathname === c.href || pathname?.startsWith(`${c.href}/`),
              );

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
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors cursor-pointer ${
                    isOverHero
                      ? 'text-white/95 hover:bg-white/15 hover:text-white'
                      : isActive || isOpen
                        ? 'bg-surface text-on-surface'
                        : 'text-on-surface hover:bg-surface/70'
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
                      className="overflow-hidden rounded-[22px] border border-outline bg-neutral p-2 shadow-[0_22px_54px_rgba(11,15,20,0.16)]"
                    >
                      {group.children.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className="group flex items-start justify-between gap-2 rounded-[14px] px-3.5 py-2.5 transition-colors hover:bg-surface"
                        >
                          <div>
                            <p className="text-[13px] font-semibold text-on-surface group-hover:text-primary">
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

        {/* Right Controls: Currency + Flag Language Switcher + Profile or Auth */}
        <div className="hidden items-center justify-end gap-2 lg:flex">
          <CurrencySwitcher overHero={isOverHero} />
          <FlagLanguageSwitcher overHero={isOverHero} />

          {currentUser ? (
            <UserProfileMenu user={currentUser} overHero={isOverHero} />
          ) : (
            <>
              <Link
                href="/login"
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                  isOverHero ? 'text-white hover:bg-white/12' : 'text-on-surface hover:bg-surface'
                }`}
              >
                {t.navLogin}
              </Link>

              <Link href="/register">
                <Button
                  size="md"
                  variant="primary"
                  className={`h-10 rounded-full px-5 text-[14px] ${
                    isOverHero ? 'bg-white text-obsidian hover:bg-white/90' : ''
                  }`}
                >
                  <span>{t.navSignUp}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="col-start-3 flex items-center justify-end gap-2 lg:hidden">
          <CurrencySwitcher overHero={isOverHero} />
          <FlagLanguageSwitcher overHero={isOverHero} />

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full cursor-pointer ${
              isOverHero
                ? 'text-white hover:bg-white/15'
                : 'border border-outline bg-neutral text-on-surface'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="mx-auto mt-3 max-h-[80vh] max-w-[1440px] overflow-y-auto rounded-[22px] border border-outline bg-neutral/98 p-5 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="space-y-4">
            {navGroups.map((group) => (
              <div key={group.id}>
                <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
                  {group.label}
                </p>
                <div className="mt-1 grid gap-1 sm:grid-cols-2">
                  {group.children.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-[14px] font-medium text-on-surface hover:bg-surface"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {currentUser && roleMeta ? (
            <div className="mt-4 space-y-2 border-t border-outline pt-4">
              <div className="flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-on-surface">{currentUser.fullName}</p>
                  <p className="truncate text-[12px] text-muted">{currentUser.email}</p>
                </div>
                <span className="rounded-full bg-info px-2.5 py-0.5 text-[11px] font-semibold text-obsidian">
                  {roleMeta.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link href={roleMeta.homeHref} onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" className="w-full rounded-full">
                    {roleMeta.label} Portal
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  onClick={handleMobileLogout}
                  className="w-full rounded-full"
                >
                  Sign out
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-outline pt-4">
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" className="w-full rounded-full">
                  {t.navLogin}
                </Button>
              </Link>
              <Link href="/register" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" className="w-full rounded-full">
                  {t.navSignUp}
                </Button>
              </Link>
            </div>
          )}
        </div>
      ) : null}
    </header>
  );
}
