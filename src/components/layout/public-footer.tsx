'use client';

import Link from 'next/link';
import { CountryFlag } from '@/components/ui/country-flag';
import { Container } from '@/components/ui/card';
import { useLanguage, type LanguageCode } from '@/modules/i18n/language-context';
import { LANGUAGES } from '@/modules/i18n/languages';

export function PublicFooter() {
  const { lang, setLang, vb } = useLanguage();

  const columns = [
    {
      title: vb.footerColFind,
      links: [
        { href: '/accommodation', label: vb.subBrowseTitle },
        { href: '/accommodation/search', label: vb.subSearchTitle },
        { href: '/districts', label: vb.subDistrictsTitle },
        { href: '/student-housing', label: 'Student Housing' },
      ],
    },
    {
      title: vb.footerColCommunity,
      links: [
        { href: '/community', label: vb.navCommunity },
        { href: '/how-it-works', label: vb.subHowTitle },
        { href: '/blog', label: 'City Guides' },
        { href: '/about', label: vb.subAboutTitle },
      ],
    },
    {
      title: vb.footerColLandlords,
      links: [
        { href: '/landlords', label: vb.navLandlords },
        { href: '/resources', label: 'Resource Center' },
        { href: '/institutions', label: 'Universities' },
        { href: '/register?role=landlord', label: vb.navSignUp },
      ],
    },
    {
      title: vb.footerColHelp,
      links: [
        { href: '/help', label: vb.subHelpTitle },
        { href: '/faq', label: vb.subFaqTitle },
        { href: '/contact', label: vb.subContactTitle },
        { href: '/legal/terms', label: 'Terms & Conditions' },
        { href: '/legal/privacy', label: 'Privacy Policy' },
      ],
    },
  ];

  return (
    <footer className="border-t border-outline bg-neutral text-on-surface pb-20 sm:pb-12">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#003399] font-heading text-[14px] font-bold text-[#FFCC00]">
                EH
              </span>
              <span className="font-heading text-[17px] font-bold tracking-[0.03em] text-[#003399]">
                ERASMUS HOUSING
              </span>
            </Link>
            <p className="mt-3 text-[13px] leading-relaxed text-secondary">{vb.footerDesc}</p>
            <div className="mt-4 space-y-1 text-[12px] text-secondary">
              <p>Warsaw, Poland</p>
              <p>
                <a
                  href="mailto:support@erasmushousing.org"
                  className="text-[#003399] hover:underline"
                >
                  support@erasmushousing.org
                </a>
              </p>
            </div>
            {/* Interactive 7-Language Flag Switcher in Footer */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5" aria-label={vb.navLanguage}>
              {LANGUAGES.map((l) => {
                const active = l.code === lang;
                return (
                  <button
                    key={l.code}
                    type="button"
                    title={l.label}
                    aria-label={l.label}
                    aria-pressed={active}
                    onClick={() => setLang(l.code as LanguageCode)}
                    className={`inline-flex items-center justify-center rounded-md border p-1.5 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#003399] bg-[#EAF0F8]'
                        : 'border-outline bg-canvas hover:border-[#003399]/50'
                    }`}
                  >
                    <CountryFlag code={l.code} className="h-3.5 w-5 rounded-[2px]" />
                  </button>
                );
              })}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-[13px] font-semibold uppercase tracking-[0.06em] text-on-surface">
                {col.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] text-secondary">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-[#003399]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-6 text-[12px] text-muted">
          <p>
            © {new Date().getFullYear()} ErasmusHousing.org. {vb.footerRights}
          </p>
          <p>{vb.footerDisclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
