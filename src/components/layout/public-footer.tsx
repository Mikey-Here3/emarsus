import Link from 'next/link';
import { CountryFlag } from '@/components/ui/country-flag';
import { Container } from '@/components/ui/card';
import { LANGUAGES } from '@/modules/i18n/languages';

const FOOTER_COLUMNS = [
  {
    title: 'Find a Home',
    links: [
      { href: '/accommodation', label: 'Browse Accommodation' },
      { href: '/accommodation/search', label: 'Search with Filters' },
      { href: '/districts', label: 'Warsaw Districts Guide' },
      { href: '/student-housing', label: 'Student Housing' },
    ],
  },
  {
    title: 'Community',
    links: [
      { href: '/community', label: 'Student Community' },
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/blog', label: 'City Guides' },
      { href: '/about', label: 'About ErasmusHousing' },
    ],
  },
  {
    title: 'Landlords',
    links: [
      { href: '/landlords', label: 'List Your Property' },
      { href: '/resources', label: 'Resource Center' },
      { href: '/institutions', label: 'Universities' },
      { href: '/register?role=landlord', label: 'Landlord Sign Up' },
    ],
  },
  {
    title: 'Help & Policies',
    links: [
      { href: '/help', label: 'Help Center' },
      { href: '/faq', label: 'FAQ' },
      { href: '/contact', label: 'Contact Support' },
      { href: '/legal/terms', label: 'Terms & Conditions' },
      { href: '/legal/privacy', label: 'Privacy Policy' },
    ],
  },
];

export function PublicFooter() {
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
            <p className="mt-3 text-[13px] leading-relaxed text-secondary">
              Student accommodation discovery and student community for international students in
              Warsaw and Poland. Live the Erasmus dream.
            </p>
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
            <div className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Available languages">
              {LANGUAGES.map((l) => (
                <span
                  key={l.code}
                  title={l.label}
                  className="inline-flex items-center justify-center rounded border border-outline bg-canvas p-1"
                >
                  <CountryFlag code={l.code} className="h-3 w-4.5 rounded-[2px]" />
                </span>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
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
          <p>© {new Date().getFullYear()} ErasmusHousing.org. All rights reserved.</p>
          <p>Independent student accommodation platform — not affiliated with Erasmus+ or ESN.</p>
        </div>
      </Container>
    </footer>
  );
}
