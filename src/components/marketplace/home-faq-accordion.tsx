'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';
import { Card } from '@/components/ui/card';

const FAQ_TABS = [
  {
    id: 'students',
    label: 'Students',
    items: [
      {
        q: 'Does submitting a booking request block the room or charge my card?',
        a: 'No. Sending a booking request is completely free and never blocks unit availability. Only when the landlord accepts does your room enter a 48-hour exclusive hold so you can confirm safely.',
      },
      {
        q: 'What documents do I need to book a student home in Poland?',
        a: 'Most Warsaw landlords request a valid ID or passport upon contract signing, a university acceptance or Erasmus+ letter, and proof of income or guarantor support. Exact requirements are listed on every property page.',
      },
      {
        q: 'Are electricity, water, gas, and Wi-Fi included in the monthly price?',
        a: 'Every listing shows an itemized breakdown of monthly rent, estimated utilities (electricity, water, gas, Wi-Fi), security deposit, and any mandatory admin fee before you submit a request.',
      },
      {
        q: 'Can couples or overnight guests stay in the property?',
        a: 'Each listing clearly states whether couples are allowed, preferred tenant age range, smoking/pet rules, overnight guest policy, and whether the landlord lives in the property.',
      },
    ],
  },
  {
    id: 'landlords',
    label: 'Landlords',
    items: [
      {
        q: 'Can I list multiple rooms or studios inside one building?',
        a: 'Yes. Properties and units are managed separately so you can publish individual rooms, studios, or entire apartments with independent availability calendars and pricing rules.',
      },
      {
        q: 'Do I stay in control of who books my property?',
        a: 'Yes. Kwartier uses a request-and-approval model. You review each student request, stay dates, and guest count, then accept or decline.',
      },
      {
        q: 'How fast should landlords respond to incoming requests?',
        a: 'We encourage verified landlords to respond within 24 hours. Your average response time and response rate are displayed on your public host profile to build student confidence.',
      },
      {
        q: 'Is my exact street address shown publicly on the listing?',
        a: 'No. Public pages display only the neighborhood and approximate transit distance. Your full street address is shared privately only after a booking is confirmed.',
      },
    ],
  },
  {
    id: 'guarantee',
    label: 'Guarantee & Cities',
    items: [
      {
        q: 'What does the Kwartier Guarantee cover?',
        a: 'Every landlord and listing is manually checked before going live, double-bookings are prevented by transactional holds, and our support team assists both students and landlords.',
      },
      {
        q: 'What is the cancellation policy if my study plans change?',
        a: 'Pending booking requests can be cancelled freely before landlord acceptance. Confirmed bookings follow the cancellation terms clearly displayed on the property page.',
      },
      {
        q: 'Which Polish cities are available now and where are you expanding?',
        a: 'Verified listings are launching first in Warsaw, with Kraków, Wrocław, Gdańsk, and Poznań next in Poland — followed by major European university cities.',
      },
    ],
  },
] as const;

export function HomeFaqAccordion() {
  const [activeTab, setActiveTab] = useState<(typeof FAQ_TABS)[number]['id']>('students');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const current = FAQ_TABS.find((t) => t.id === activeTab) ?? FAQ_TABS[0];

  return (
    <div>
      <div
        className="mx-auto flex w-fit flex-wrap items-center justify-center gap-1 rounded-full border border-outline bg-canvas p-1.5"
        role="tablist"
        aria-label="FAQ categories"
      >
        {FAQ_TABS.map((tab) => {
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveTab(tab.id);
                setOpenIndex(0);
              }}
              className="relative rounded-full px-5 py-2 text-[13px] font-medium transition-colors cursor-pointer"
            >
              {selected ? (
                <motion.span
                  layoutId="faq-active-tab"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-obsidian"
                />
              ) : null}
              <span className={`relative z-10 ${selected ? 'text-neutral' : 'text-on-surface'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-7 space-y-3">
        {current.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Card key={item.q} className="overflow-hidden p-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-canvas cursor-pointer"
              >
                <span className="text-[15px] font-medium text-on-surface">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-secondary transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-primary' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: SPLINE_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-outline/70 px-6 py-4 text-[14px] leading-[22px] text-secondary">
                      {item.a}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
