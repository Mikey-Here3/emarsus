import Link from 'next/link';
import { ArrowUpRight, Compass } from 'lucide-react';
import { T } from '@/components/i18n/t';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/card';
import { CountryFlag } from '@/components/ui/country-flag';
import { LANGUAGES } from '@/modules/i18n/languages';
import type { TranslationKey } from '@/modules/i18n/dictionary';

const COLUMNS: { titleKey: TranslationKey; links: { href: string; label: string }[] }[] = [
  {
    titleKey: 'footerColCompany',
    links: [
      { href: '/about', label: 'About Us & Company Details' },
      { href: '/blog', label: 'Blog & City Guides' },
      { href: '/institutions', label: 'Institutions & Universities' },
      { href: '/careers', label: 'Join Us / Work With Us' },
      { href: '/sitemap-page', label: 'Site Map' },
    ],
  },
  {
    titleKey: 'footerColStudents',
    links: [
      { href: '/student-housing', label: 'Student Housing' },
      { href: '/districts', label: 'Warsaw Districts Guide' },
      { href: '/accommodation', label: 'Explore Poland' },
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/guarantee', label: 'Kwartier Guarantee' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
  {
    titleKey: 'footerColLandlords',
    links: [
      { href: '/landlords', label: 'Publish Your Property' },
      { href: '/resources', label: 'Resource Center' },
      { href: '/partners', label: 'Become a Partner & Rewards' },
      { href: '/register?role=landlord', label: 'Landlord Sign Up' },
    ],
  },
  {
    titleKey: 'footerColSupport',
    links: [
      { href: '/help', label: 'Support Center' },
      { href: '/contact', label: 'Contact Support' },
      { href: '/legal/terms', label: 'Terms & Conditions' },
      { href: '/legal/privacy', label: 'Privacy Policy' },
      { href: '/legal/cookies', label: 'Cookie Policy' },
      { href: '/legal/cancellation', label: 'Cancellation Policy' },
    ],
  },
];

/**
 * Extraordinary Light-Theme Architectural Footer (live translated across all 7 languages).
 */
export function PublicFooter() {
  return (
    <footer className="border-t border-outline bg-neutral text-on-surface">
      {/* Top Editorial Callout Band */}
      <div className="border-b border-outline bg-canvas/80 py-12">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-[26px] font-semibold tracking-tight text-on-surface sm:text-[32px]">
              <T k="footerCtaTitle" />
              <span className="ml-1.5 font-editorial font-normal italic text-primary">
                <T k="polandWord" />
              </span>
              ?
            </h2>
            <p className="mt-1.5 text-[14px] text-secondary">
              <T k="footerCtaSub" />
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/accommodation">
              <Button size="md" variant="primary" className="light-sweep rounded-full px-6">
                <span>
                  <T k="footerExploreCta" />
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/register?role=landlord">
              <Button size="md" variant="secondary" className="rounded-full bg-neutral px-6">
                <T k="footerPublishCta" />
              </Button>
            </Link>
          </div>
        </Container>
      </div>

      {/* Main Light Footer Grid */}
      <Container className="py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 text-on-surface">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-obsidian text-neutral">
                <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
              </span>
              <span className="font-heading text-[22px] font-semibold text-on-surface">
                kwartier<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="mt-4 text-[13px] leading-relaxed text-secondary">
              <T k="footerDesc" />
            </p>
            <div className="mt-4 space-y-1 text-[12px] text-secondary">
              <p>ul. Mokotowska 49, 00-542 Warszawa</p>
              <p>
                <a href="mailto:hello@kwartier.eu" className="hover:text-primary underline">
                  hello@kwartier.eu
                </a>
              </p>
              <p>+48 22 390 14 20</p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Supported languages">
              {LANGUAGES.map((l) => (
                <span
                  key={l.code}
                  title={l.label}
                  className="inline-flex items-center justify-center rounded-md border border-outline bg-canvas p-1"
                >
                  <CountryFlag code={l.code} className="h-3 w-4.5 rounded-[2px]" />
                </span>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.titleKey}>
              <h3 className="text-[13px] font-semibold text-on-surface">
                <T k={col.titleKey} />
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-secondary transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-outline pt-6 text-[12px] text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kwartier Sp. z o.o. · Warsaw, Poland.</p>
          <p>PLN &amp; EUR · Verified Landlords · Kwartier Guarantee</p>
        </div>
      </Container>
    </footer>
  );
}
