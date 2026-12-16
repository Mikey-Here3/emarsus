import type { PropertyType } from '@prisma/client';

export interface CityLocationConfig {
  slug: string;
  name: string;
  countryCode: 'PL';
  countryName: 'Poland';
  timezone: 'Europe/Warsaw';
  status: 'ACTIVE' | 'EXPANDING';
  tagline: string;
  districts: readonly string[];
  universities: readonly string[];
}

/**
 * Poland-first location catalog structured for seamless city-by-city Polish
 * and European expansion (SRS Section 1.2 / FR-053 / Phase 3–4 Roadmap).
 */
export const POLAND_CITIES: readonly CityLocationConfig[] = [
  {
    slug: 'warsaw',
    name: 'Warsaw',
    countryCode: 'PL',
    countryName: 'Poland',
    timezone: 'Europe/Warsaw',
    status: 'ACTIVE',
    tagline: 'Initial launch market — verified student rooms, studios, apartments & residences.',
    districts: [
      'Śródmieście',
      'Mokotów',
      'Wola',
      'Ochota',
      'Praga-Północ',
      'Żoliborz',
      'Powiśle',
      'Ursynów',
    ],
    universities: [
      'University of Warsaw',
      'Warsaw University of Technology',
      'SGH Warsaw School of Economics',
      'Kozminski University',
      'Medical University of Warsaw (WUM)',
    ],
  },
  {
    slug: 'krakow',
    name: 'Kraków',
    countryCode: 'PL',
    countryName: 'Poland',
    timezone: 'Europe/Warsaw',
    status: 'EXPANDING',
    tagline: 'Next Polish expansion city — Jagiellonian & AGH student districts.',
    districts: ['Stare Miasto', 'Kazimierz', 'Krowodrza', 'Podgórze', 'Grzegórzki'],
    universities: ['Jagiellonian University', 'AGH University of Krakow'],
  },
  {
    slug: 'wroclaw',
    name: 'Wrocław',
    countryCode: 'PL',
    countryName: 'Poland',
    timezone: 'Europe/Warsaw',
    status: 'EXPANDING',
    tagline: 'Planned Poland expansion — University of Wrocław & WUST.',
    districts: ['Śródmieście', 'Krzyki', 'Stare Miasto', 'Fabryczna'],
    universities: ['University of Wrocław', 'Wrocław University of Science and Technology'],
  },
  {
    slug: 'gdansk',
    name: 'Gdańsk',
    countryCode: 'PL',
    countryName: 'Poland',
    timezone: 'Europe/Warsaw',
    status: 'EXPANDING',
    tagline: 'Planned Poland expansion — Wrzeszcz & Oliwa university corridor.',
    districts: ['Wrzeszcz', 'Oliwa', 'Śródmieście', 'Przymorze'],
    universities: ['University of Gdańsk', 'Gdańsk University of Technology'],
  },
  {
    slug: 'poznan',
    name: 'Poznań',
    countryCode: 'PL',
    countryName: 'Poland',
    timezone: 'Europe/Warsaw',
    status: 'EXPANDING',
    tagline: 'Planned Poland expansion — AMU & Poznań University of Economics.',
    districts: ['Stare Miasto', 'Jeżyce', 'Grunwald', 'Łazarz'],
    universities: ['Adam Mickiewicz University', 'Poznań University of Economics'],
  },
];

export const FUTURE_EUROPEAN_MARKETS = [
  { country: 'Germany', cities: ['Berlin', 'Munich'] },
  { country: 'Spain', cities: ['Madrid', 'Barcelona'] },
  { country: 'Italy', cities: ['Milan', 'Bologna'] },
  { country: 'Netherlands', cities: ['Amsterdam', 'Utrecht'] },
  { country: 'Czechia', cities: ['Prague', 'Brno'] },
] as const;

export const CATEGORY_OPTIONS: readonly {
  value: PropertyType;
  label: string;
  shortDesc: string;
}[] = [
  {
    value: 'PRIVATE_ROOM',
    label: 'Private Room',
    shortDesc: 'Lockable bedroom in a shared student apartment',
  },
  {
    value: 'STUDIO',
    label: 'Studio',
    shortDesc: 'Private furnished studio with kitchen & desk',
  },
  {
    value: 'APARTMENT',
    label: 'Entire Apartment',
    shortDesc: 'Full 1–3 bedroom flat for solo or group stays',
  },
  {
    value: 'STUDENT_RESIDENCE',
    label: 'Student Residence',
    shortDesc: 'Purpose-built residence with study lounges',
  },
  {
    value: 'SHARED_ROOM',
    label: 'Shared Room',
    shortDesc: 'Budget-friendly twin room with two study desks',
  },
];

export function getCityConfig(cityNameOrSlug?: string): CityLocationConfig {
  if (!cityNameOrSlug) return POLAND_CITIES[0]!;
  const normalized = cityNameOrSlug.trim().toLowerCase();
  return (
    POLAND_CITIES.find(
      (c) => c.slug === normalized || c.name.toLowerCase() === normalized,
    ) ?? POLAND_CITIES[0]!
  );
}
