import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, GraduationCap, MapPin, TrainFront } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, Container } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Warsaw Student Districts Guide',
  description:
    'Compare Warsaw neighborhoods — Śródmieście, Mokotów, Wola, Ochota, Praga-Północ, and Żoliborz — by metro access, nearby universities, and typical student rent.',
};

const DISTRICTS = [
  {
    name: 'Śródmieście',
    tagline: 'Walkable historic center & UW Main Campus',
    metro: 'M1 Centrum, Świętokrzyska · M2 Nowy Świat-Uniwersytet',
    universities: 'University of Warsaw, Warsaw University of Technology',
    rentRange: '2,400 – 3,600 PLN / mo',
    vibe: ['Walkable', 'Cafés & Culture', 'Direct M1 + M2'],
    summary:
      'Ideal if you want to walk to lectures at UW or Politechnika and stay right in the cultural heart of Warsaw. Expect slightly higher rent with unbeatable transit convenience.',
  },
  {
    name: 'Mokotów',
    tagline: 'Green parks, SGH campus & calm residential streets',
    metro: 'M1 Pole Mokotowskie, Racławicka, Wierzbno',
    universities: 'SGH Warsaw School of Economics, Politechnika (10 min)',
    rentRange: '2,150 – 3,300 PLN / mo',
    vibe: ['Green Parks', 'Student Favorite', 'Metro M1'],
    summary:
      'Warsaw’s most popular student district. Bordered by Pole Mokotowskie park with direct M1 metro access north to Centrum and quiet tree-lined apartment blocks.',
  },
  {
    name: 'Wola',
    tagline: 'Modern skyline apartments & fast Metro M2 access',
    metro: 'M2 Rondo Daszyńskiego, Płocka, Młynów',
    universities: 'UW Main Campus (12 min M2), Lazarski / Business Hub',
    rentRange: '2,100 – 3,200 PLN / mo',
    vibe: ['Modern Buildings', 'Fast Fiber', 'Metro M2'],
    summary:
      'Packed with contemporary apartment buildings, coworking cafés, and direct M2 metro rides into central Warsaw in under 12 minutes.',
  },
  {
    name: 'Ochota',
    tagline: 'Academic enclave for science & medical students',
    metro: 'Trams 1, 7, 9, 15, 35 · Bus 175 to Airport & Center',
    universities: 'Medical University of Warsaw (WUM), UW Ochota Campus',
    rentRange: '1,950 – 2,900 PLN / mo',
    vibe: ['Quiet Study', 'Great Value', 'Parks'],
    summary:
      'Home to Warsaw’s science faculties and Medical University. Calm, leafy, and consistently more affordable than Śródmieście while staying 12 minutes from the center.',
  },
  {
    name: 'Praga-Północ',
    tagline: 'Creative riverside vibe & best student value',
    metro: 'M2 Dworzec Wileński · Trams 18 & 20',
    universities: 'Kozminski University, UW Main Campus (10 min M2)',
    rentRange: '1,900 – 2,800 PLN / mo',
    vibe: ['Creative Hub', 'Best Value', 'M2 Across River'],
    summary:
      'Right across the Vistula river with historic courtyards, independent galleries, and one of the fastest M2 metro connections to University of Warsaw.',
  },
  {
    name: 'Żoliborz',
    tagline: 'Leafy, architectural & peaceful residential living',
    metro: 'M1 Plac Wilsona, Marymont',
    universities: 'UW & Politechnika (14 min M1), Kozminski (Tram 18)',
    rentRange: '2,200 – 3,100 PLN / mo',
    vibe: ['Quiet & Safe', 'Boutique Cafés', 'Metro M1'],
    summary:
      'Beloved for its calm streets, historic modernist architecture, and direct M1 metro access. Ideal for postgraduate and full-year students seeking quiet focus.',
  },
];

export default function DistrictsGuidePage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="space-y-12">
        <div className="max-w-3xl">
          <Badge variant="info">Warsaw Student Living Guide</Badge>
          <h1 className="mt-4 font-heading text-[36px] font-semibold leading-[1.08] text-on-surface sm:text-[52px]">
            Compare Warsaw districts by
            <span className="ml-2 font-editorial font-normal italic text-primary">
              campus &amp; metro
            </span>
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-secondary">
            Every district in Warsaw has its own rhythm, transit corridor, and typical student
            budget. Explore our verified neighborhood breakdown and jump straight into moderated
            rooms and studios.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DISTRICTS.map((d) => (
            <Card key={d.name} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="inline-flex items-center gap-1.5 font-heading text-[22px] font-semibold text-on-surface">
                    <MapPin className="h-4 w-4 text-primary" />
                    {d.name}
                  </h2>
                  <span className="font-mono text-[12px] font-semibold text-obsidian">
                    {d.rentRange}
                  </span>
                </div>
                <p className="mt-1 text-[13px] font-medium text-secondary">{d.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.vibe.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-outline bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-[13px] leading-relaxed text-secondary">{d.summary}</p>

                <div className="mt-4 space-y-2 border-t border-outline pt-4 text-[12px] text-secondary">
                  <p className="flex items-start gap-2">
                    <TrainFront className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{d.metro}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-obsidian" />
                    <span>{d.universities}</span>
                  </p>
                </div>
              </div>

              <Link
                href={`/accommodation/search?district=${encodeURIComponent(d.name)}`}
                className="mt-6 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-obsidian px-5 text-[13px] font-semibold text-white transition-colors hover:bg-primary"
              >
                <span>Explore stays in {d.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
