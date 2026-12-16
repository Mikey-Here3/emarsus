'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin, TrainFront } from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';

interface UniversityProfile {
  id: string;
  name: string;
  shortName: string;
  campusArea: string;
  metroLine: string;
  primaryDistrict: string;
  commuteDistricts: {
    district: string;
    minutes: string;
    transit: string;
    rentBand: string;
    x: number;
    y: number;
  }[];
  campusX: number;
  campusY: number;
  highlight: string;
}

const UNIVERSITIES: readonly UniversityProfile[] = [
  {
    id: 'uw',
    name: 'University of Warsaw',
    shortName: 'UW Main Campus',
    campusArea: 'Krakowskie Przedmieście · Śródmieście',
    metroLine: 'M2 Nowy Świat-Uniwersytet',
    primaryDistrict: 'Śródmieście',
    campusX: 54,
    campusY: 45,
    highlight: 'Walkable from Śródmieście & Powiśle, or 10 minutes via M2 from Wola & Praga-Północ.',
    commuteDistricts: [
      { district: 'Śródmieście', minutes: '6–10 min', transit: 'Walk / M2', rentBand: '2,400–3,600 PLN', x: 50, y: 49 },
      { district: 'Wola', minutes: '11–14 min', transit: 'Metro M2', rentBand: '2,100–3,200 PLN', x: 30, y: 44 },
      { district: 'Praga-Północ', minutes: '8–12 min', transit: 'Metro M2', rentBand: '1,900–2,800 PLN', x: 74, y: 36 },
      { district: 'Mokotów', minutes: '16–20 min', transit: 'Metro M1 + M2', rentBand: '2,150–3,300 PLN', x: 52, y: 74 },
    ],
  },
  {
    id: 'pw',
    name: 'Warsaw University of Technology',
    shortName: 'Politechnika (PW)',
    campusArea: 'Plac Politechniki · Śródmieście Południowe',
    metroLine: 'M1 Politechnika',
    primaryDistrict: 'Mokotów',
    campusX: 48,
    campusY: 57,
    highlight: 'Direct Metro M1 access to Mokotów and Żoliborz, plus fast tram links into Ochota.',
    commuteDistricts: [
      { district: 'Śródmieście', minutes: '5–9 min', transit: 'Walk / Tram', rentBand: '2,400–3,600 PLN', x: 52, y: 47 },
      { district: 'Mokotów', minutes: '7–12 min', transit: 'Metro M1', rentBand: '2,150–3,300 PLN', x: 53, y: 74 },
      { district: 'Ochota', minutes: '10–14 min', transit: 'Tram 15 / 35', rentBand: '1,950–2,900 PLN', x: 32, y: 63 },
      { district: 'Żoliborz', minutes: '14–18 min', transit: 'Metro M1', rentBand: '2,200–3,100 PLN', x: 43, y: 24 },
    ],
  },
  {
    id: 'sgh',
    name: 'SGH Warsaw School of Economics',
    shortName: 'SGH Warsaw',
    campusArea: 'Al. Niepodległości · Stary Mokotów',
    metroLine: 'M1 Pole Mokotowskie',
    primaryDistrict: 'Mokotów',
    campusX: 47,
    campusY: 68,
    highlight: 'Right beside Pole Mokotowskie park with effortless M1 metro connections north and south.',
    commuteDistricts: [
      { district: 'Mokotów', minutes: '4–8 min', transit: 'Walk / M1', rentBand: '2,150–3,300 PLN', x: 54, y: 76 },
      { district: 'Ochota', minutes: '9–13 min', transit: 'Tram 17 / 33', rentBand: '1,950–2,900 PLN', x: 31, y: 62 },
      { district: 'Śródmieście', minutes: '8–11 min', transit: 'Metro M1', rentBand: '2,400–3,600 PLN', x: 50, y: 48 },
      { district: 'Wola', minutes: '16–20 min', transit: 'M1 + M2', rentBand: '2,100–3,200 PLN', x: 30, y: 44 },
    ],
  },
  {
    id: 'kozminski',
    name: 'Kozminski University',
    shortName: 'Kozminski (ALK)',
    campusArea: 'ul. Jagiellońska · Praga-Północ',
    metroLine: 'Tram 18 / 20 · M2 Dworzec Wileński',
    primaryDistrict: 'Praga-Północ',
    campusX: 70,
    campusY: 28,
    highlight: 'Best value student flats in Praga-Północ and Żoliborz, with fast tram access across the Vistula.',
    commuteDistricts: [
      { district: 'Praga-Północ', minutes: '6–10 min', transit: 'Walk / Tram', rentBand: '1,900–2,800 PLN', x: 75, y: 38 },
      { district: 'Żoliborz', minutes: '12–16 min', transit: 'Tram 18 / Bus', rentBand: '2,200–3,100 PLN', x: 43, y: 24 },
      { district: 'Śródmieście', minutes: '15–19 min', transit: 'Tram 18 / M2', rentBand: '2,400–3,600 PLN', x: 51, y: 48 },
      { district: 'Wola', minutes: '20–24 min', transit: 'Metro M2', rentBand: '2,100–3,200 PLN', x: 30, y: 44 },
    ],
  },
  {
    id: 'wum',
    name: 'Medical University of Warsaw',
    shortName: 'WUM Banacha',
    campusArea: 'ul. Żwirki i Wigury · Ochota',
    metroLine: 'Bus 175 / Tram 1 · Ochota',
    primaryDistrict: 'Ochota',
    campusX: 31,
    campusY: 66,
    highlight: 'Calm, green academic neighborhood in Ochota with quick access to Mokotów and Wola.',
    commuteDistricts: [
      { district: 'Ochota', minutes: '5–9 min', transit: 'Walk / Bus', rentBand: '1,950–2,900 PLN', x: 28, y: 58 },
      { district: 'Mokotów', minutes: '10–14 min', transit: 'Bus 136 / 172', rentBand: '2,150–3,300 PLN', x: 52, y: 74 },
      { district: 'Wola', minutes: '13–17 min', transit: 'Tram 1 / 24', rentBand: '2,100–3,200 PLN', x: 30, y: 44 },
      { district: 'Śródmieście', minutes: '14–18 min', transit: 'Bus 175', rentBand: '2,400–3,600 PLN', x: 51, y: 48 },
    ],
  },
];

export function InteractiveCampusCommute() {
  const [activeId, setActiveId] = useState<string>(UNIVERSITIES[0]!.id);
  const active = UNIVERSITIES.find((u) => u.id === activeId) ?? UNIVERSITIES[0]!;

  return (
    <div className="space-y-8">
      {/* University Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {UNIVERSITIES.map((uni) => {
          const isSelected = uni.id === active.id;
          return (
            <button
              key={uni.id}
              type="button"
              onClick={() => setActiveId(uni.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium transition-all cursor-pointer ${
                isSelected
                  ? 'bg-obsidian text-white shadow-[0_8px_22px_rgba(11,15,20,0.16)]'
                  : 'border border-outline bg-neutral text-on-surface hover:border-obsidian/40'
              }`}
            >
              <GraduationCap className={`h-4 w-4 ${isSelected ? 'text-primary' : 'text-muted'}`} />
              <span>{uni.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split: Architectural Transit Map + Live District Cards */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Interactive Warsaw Metro M1/M2 Architectural Schematic */}
        <div className="relative overflow-hidden rounded-[26px] border border-outline bg-neutral p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-heading text-[22px] font-semibold text-on-surface">
                {active.name}
              </h3>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] text-secondary">
                <TrainFront className="h-3.5 w-3.5 text-primary" />
                {active.metroLine}
              </p>
            </div>
            <span className="rounded-full border border-outline bg-canvas px-3 py-1 font-mono text-[11px] text-secondary">
              M1 + M2 Corridors
            </span>
          </div>

          {/* Crisp SVG Warsaw Metro & Vistula Schematic */}
          <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-outline/80 bg-[#F7F9FC]">
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
              {/* Subtle Architectural Grid */}
              {[20, 40, 60, 80].map((v) => (
                <g key={v}>
                  <line x1={v} y1="0" x2={v} y2="100" stroke="#E4E9F0" strokeWidth="0.35" />
                  <line x1="0" y1={v} x2="100" y2={v} stroke="#E4E9F0" strokeWidth="0.35" />
                </g>
              ))}

              {/* Vistula River Ribbon */}
              <path
                d="M 60 0 C 62 24, 65 42, 68 62 C 70 78, 76 90, 82 100"
                fill="none"
                stroke="#DCEBF8"
                strokeWidth="5.5"
                strokeLinecap="round"
              />

              {/* Metro M1 (North-South) */}
              <path
                d="M 42 8 L 46 32 L 50 52 L 51 74 L 56 94"
                fill="none"
                stroke="#17324D"
                strokeWidth="0.9"
                strokeDasharray="2 1.5"
                opacity="0.55"
              />

              {/* Metro M2 (West-East) */}
              <path
                d="M 12 46 L 34 45 L 52 46 L 74 37 L 90 28"
                fill="none"
                stroke="#E63946"
                strokeWidth="0.9"
                strokeDasharray="2 1.5"
                opacity="0.6"
              />

              {/* Dynamic Commute Spokes from Active Campus to Top Districts */}
              {active.commuteDistricts.map((d) => (
                <line
                  key={d.district}
                  x1={active.campusX}
                  y1={active.campusY}
                  x2={d.x}
                  y2={d.y}
                  stroke="#0B0F14"
                  strokeWidth="0.65"
                  opacity="0.32"
                />
              ))}
            </svg>

            {/* Campus Pulse Marker */}
            <motion.div
              key={active.id}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: SPLINE_EASE }}
              style={{ left: `${active.campusX}%`, top: `${active.campusY}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute inset-0 -m-2.5 animate-ping rounded-full bg-primary/25" />
              <span className="relative flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white shadow-md whitespace-nowrap">
                <GraduationCap className="h-3.5 w-3.5" />
                {active.shortName}
              </span>
            </motion.div>

            {/* Connected District Pins */}
            {active.commuteDistricts.map((d) => (
              <Link
                key={d.district}
                href={`/accommodation/search?district=${encodeURIComponent(d.district)}`}
                style={{ left: `${d.x}%`, top: `${d.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-outline bg-white/95 px-2.5 py-1 text-[11px] font-medium text-on-surface shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-obsidian hover:bg-obsidian hover:text-white whitespace-nowrap"
              >
                {d.district} · <span className="font-mono text-[10px] opacity-80">{d.minutes}</span>
              </Link>
            ))}
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-secondary">{active.highlight}</p>
        </div>

        {/* Right: District Commute Breakdown Cards */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: SPLINE_EASE }}
              className="space-y-3"
            >
              {active.commuteDistricts.map((d) => (
                <Link
                  key={d.district}
                  href={`/accommodation/search?district=${encodeURIComponent(d.district)}`}
                  className="group flex items-center justify-between gap-4 rounded-[20px] border border-outline bg-neutral p-4 transition-all hover:border-obsidian/45 hover:shadow-[0_10px_28px_rgba(11,15,20,0.06)]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-heading text-[16px] font-semibold text-on-surface">
                        {d.district}
                      </span>
                      <span className="rounded-full bg-info px-2.5 py-0.5 font-mono text-[11px] font-medium text-obsidian">
                        {d.minutes}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] text-secondary">
                      {d.transit} · Typical student rent: <strong className="text-on-surface">{d.rentBand}</strong>
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          <Link
            href={`/accommodation/search?district=${encodeURIComponent(active.primaryDistrict)}`}
            className="light-sweep inline-flex h-12 items-center justify-center gap-2 rounded-full bg-obsidian px-6 text-[13px] font-semibold text-white transition-colors hover:bg-primary"
          >
            <span>Explore verified stays near {active.shortName}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
