'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';
import { POLAND_CITIES } from '@/modules/locations/catalog';

const CITY_IMAGES: Record<string, string> = {
  warsaw:
    'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=1200&q=80',
  krakow:
    'https://images.unsplash.com/photo-1573157268794-d13e94d325e6?auto=format&fit=crop&w=1200&q=80',
  wroclaw:
    'https://images.unsplash.com/photo-1563177978-4c5ffc081b2a?auto=format&fit=crop&w=1200&q=80',
  gdansk:
    'https://images.unsplash.com/photo-1562602833-0f4ab2fc46e3?auto=format&fit=crop&w=1200&q=80',
  poznan:
    'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80',
};

/**
 * Dynamic Image Accordion showcasing Polish university cities.
 * Panels expand smoothly on hover/click to reveal campuses, districts, and direct search CTA.
 */
export function InteractiveCityShowcase() {
  const [activeSlug, setActiveSlug] = useState<string>('warsaw');

  return (
    <div className="flex flex-col gap-3 lg:h-[480px] lg:flex-row">
      {POLAND_CITIES.map((city) => {
        const isActive = city.slug === activeSlug;
        const imgUrl = CITY_IMAGES[city.slug] ?? CITY_IMAGES.warsaw!;

        return (
          <motion.div
            key={city.slug}
            layout
            onMouseEnter={() => setActiveSlug(city.slug)}
            onClick={() => setActiveSlug(city.slug)}
            transition={{ duration: 0.5, ease: SPLINE_EASE }}
            className={`group relative overflow-hidden rounded-[28px] border border-outline/60 cursor-pointer ${
              isActive ? 'h-[380px] lg:h-full lg:flex-[3.2]' : 'h-[110px] lg:h-full lg:flex-[1]'
            }`}
          >
            <Image
              src={imgUrl}
              alt={`${city.name}, Poland student city`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className={`object-cover transition-transform duration-700 ease-out ${
                isActive ? 'scale-105' : 'scale-100 brightness-75'
              }`}
            />

            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? 'bg-gradient-to-t from-[#12100E]/90 via-[#12100E]/35 to-transparent'
                  : 'bg-[#12100E]/55 group-hover:bg-[#12100E]/45'
              }`}
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-tech rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                    city.status === 'ACTIVE'
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                      : 'bg-white/15 text-white/85 border border-white/25'
                  }`}
                >
                  {city.status === 'ACTIVE' ? 'LIVE MVP' : 'EXPANDING'}
                </span>
                {isActive ? (
                  <span className="font-tech text-[11px] text-white/70">{city.timezone}</span>
                ) : null}
              </div>

              <div>
                <h3
                  className={`font-heading font-semibold tracking-tight text-white transition-all duration-300 ${
                    isActive ? 'text-[32px] sm:text-[38px]' : 'text-[22px]'
                  }`}
                >
                  {city.name}
                </h3>

                {isActive ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: SPLINE_EASE }}
                    className="mt-3 space-y-4"
                  >
                    <p className="max-w-md text-[14px] leading-[22px] text-white/80">
                      {city.tagline}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {city.districts.slice(0, 4).map((d) => (
                        <span
                          key={d}
                          className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[12px] text-white backdrop-blur-md"
                        >
                          <MapPin className="h-3 w-3 text-[#F7D7A8]" />
                          {d}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[12px] text-white/75">
                        <GraduationCap className="h-4 w-4 text-[#F7D7A8]" />
                        {city.universities[0]}
                      </span>

                      <Link
                        href={`/accommodation/search?city=${encodeURIComponent(city.name)}`}
                        onClick={(e) => e.stopPropagation()}
                        className="light-sweep inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[13px] font-medium text-obsidian transition-transform hover:-translate-y-0.5"
                      >
                        <span>Explore {city.name}</span>
                        <ArrowUpRight className="h-4 w-4 text-primary" />
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <p className="mt-1 text-[12px] text-white/70">
                    {city.districts.length} districts · Poland
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
