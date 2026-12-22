import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Blog & City Guides',
  description:
    'Practical guides for international students and landlords navigating verified student housing in Warsaw and Poland.',
};

const ARTICLES = [
  {
    title: 'Choosing the Best Warsaw District for Your University Campus',
    category: 'Warsaw Guide',
    date: 'September 10, 2026',
    author: 'Maja Lewandowska',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Compare Mokotów, Śródmieście, Ochota, Wola, and Praga-Północ by Metro M1/M2 commute times, typical PLN/EUR rents, and proximity to UW, SGH, WUT, and Kozminski.',
    href: '/districts',
  },
  {
    title: 'Understanding Polish Rental Contracts, Deposits & Utility Bills',
    category: 'Student Advice',
    date: 'September 4, 2026',
    author: 'Jakub Kamiński',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'What czynsz administracyjny means, how electricity, heating, and fiber Wi-Fi estimates work in Warsaw, and why locked booking snapshots protect your semester budget.',
    href: '/how-it-works',
  },
  {
    title: 'How to Prepare a Multi-Unit Student Property for International Arrivals',
    category: 'For Landlords',
    date: 'August 28, 2026',
    author: 'Zofia Wróbel',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Essential bedroom equipment, clear house rules, unit-level calendar management, and how ErasmusHousing’s temporary hold prevents double-bookings.',
    href: '/landlords',
  },
  {
    title: 'Your First 7 Days in Warsaw: ZTM Transit Card, SIM & Move-In Checklist',
    category: 'Arrival Tips',
    date: 'August 19, 2026',
    author: 'Maja Lewandowska',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Step-by-step arrival checklist for exchange students landing at Chopin Airport — from 50% student transit passes to Day-1 room inspections.',
    href: '/student-housing',
  },
  {
    title: 'How ErasmusHousing Prevents Rental Scams Without Demanding Passport Scans',
    category: 'Trust & Safety',
    date: 'August 11, 2026',
    author: 'Zofia Wróbel',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Why manual listing moderation, isolated private street addresses, and GDPR-conscious document boundaries keep students and landlords safe.',
    href: '/guarantee',
  },
  {
    title: 'Semester Budgeting in Warsaw: PLN vs. EUR Cost Breakdown for 2026/27',
    category: 'Budgeting',
    date: 'August 3, 2026',
    author: 'Jakub Kamiński',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Realistic monthly budgets for private rooms, studios, and student residences across Warsaw districts, including refundable deposit norms.',
    href: '/accommodation',
  },
];

export default function BlogPage() {
  return (
    <div className="bg-[#FAF8F3] py-12 sm:py-16">
      <Container className="space-y-10">
        <div className="rounded-[26px] border border-[#D4E2F4] bg-[#EBF2FB] p-8 sm:p-11">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
              Editorial &amp; Local Guides
            </span>
            <h1 className="mt-3 font-heading text-[34px] font-bold leading-tight text-[#172B4D] sm:text-[46px]">
              ErasmusHousing Blog &amp; <span className="text-[#0A3A82]">City Guides</span>
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3B4C66]">
              Practical, locally researched guides for international students, Warsaw landlords, and
              university housing coordinators.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((post) => (
            <Card key={post.title} className="flex flex-col overflow-hidden p-0">
              <div className="relative aspect-[16/10] w-full bg-surface">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-on-surface shadow-xs">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-3 font-heading text-[18px] font-semibold leading-snug text-on-surface">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-secondary">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-outline pt-4 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <User className="h-3.5 w-3.5" />
                    {post.author}
                  </span>
                  <Link
                    href={post.href}
                    className="inline-flex items-center gap-1 font-semibold text-on-surface hover:text-primary"
                  >
                    Read guide <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
