'use client';

import { useState } from 'react';
import { CalendarDays, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface AvailBlock {
  id: string;
  unit: string;
  startDate: string;
  endDate: string;
  reason: 'BOOKING_HOLD' | 'MAINTENANCE' | 'OWNER_BLOCK';
}

export default function LandlordAvailabilityPage() {
  const [blocks, setBlocks] = useState<AvailBlock[]>([
    {
      id: 'BLK-01',
      unit: 'Studio Unit 01 — Pole Mokotowskie',
      startDate: '2026-10-01',
      endDate: '2027-01-31',
      reason: 'BOOKING_HOLD',
    },
    {
      id: 'BLK-02',
      unit: 'Room A — Mokotów Metro Racławicka',
      startDate: '2026-09-20',
      endDate: '2026-09-25',
      reason: 'MAINTENANCE',
    },
  ]);

  const [unit, setUnit] = useState('Room A — Mokotów Metro Racławicka');
  const [startDate, setStartDate] = useState('2027-03-01');
  const [endDate, setEndDate] = useState('2027-03-10');

  function addBlock(e: React.FormEvent) {
    e.preventDefault();
    if (!startDate || !endDate || endDate <= startDate) return;
    setBlocks((prev) => [
      {
        id: `BLK-${Math.floor(10 + Math.random() * 89)}`,
        unit,
        startDate,
        endDate,
        reason: 'OWNER_BLOCK',
      },
      ...prev,
    ]);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Unit Availability &amp; Blocks
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Availability is enforced per unit using half-open <code>[check-in, check-out)</code> intervals. Pending student requests never block dates until you accept.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-5">
          <h2 className="font-heading text-[18px] font-semibold text-on-surface">
            Add Manual Availability Block
          </h2>
          <form onSubmit={addBlock} className="mt-4 space-y-4">
            <label className="block space-y-1">
              <span className="text-[12px] font-medium text-secondary">Bookable Unit</span>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full rounded-xl border border-outline bg-canvas px-3.5 py-2.5 text-[13px]"
              >
                <option>Room A — Mokotów Metro Racławicka</option>
                <option>Studio Unit 01 — Pole Mokotowskie</option>
                <option>Studio 12B — Śródmieście Południowe</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-[12px] font-medium text-secondary">Start (Inclusive)</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-3 py-2 text-[13px]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[12px] font-medium text-secondary">End (Exclusive)</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-outline bg-canvas px-3 py-2 text-[13px]"
                />
              </label>
            </div>
            <Button type="submit" className="w-full rounded-full">
              <Plus className="h-4 w-4" />
              Block Unit Dates
            </Button>
          </form>
        </Card>

        <Card className="p-6 lg:col-span-7">
          <h2 className="font-heading text-[18px] font-semibold text-on-surface">
            Active Holds &amp; Blocked Intervals ({blocks.length})
          </h2>
          <div className="mt-4 space-y-3">
            {blocks.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-outline bg-canvas p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    <span className="text-[14px] font-semibold text-on-surface">{b.unit}</span>
                  </div>
                  <p className="mt-1 font-mono text-[12px] text-secondary">
                    [{b.startDate}, {b.endDate})
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={b.reason === 'BOOKING_HOLD' ? 'warning' : 'neutral'}>
                    {b.reason.replace('_', ' ')}
                  </Badge>
                  {b.reason !== 'BOOKING_HOLD' ? (
                    <button
                      type="button"
                      aria-label="Remove block"
                      onClick={() => setBlocks((prev) => prev.filter((x) => x.id !== b.id))}
                      className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-error cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
