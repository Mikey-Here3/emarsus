'use client';

import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { Card } from '@/components/ui/card';

const INITIAL_TASKS = [
  {
    id: '1',
    title: 'University acceptance / Erasmus+ learning agreement ready',
    detail: 'Keep a PDF copy ready for landlord verification (no passport scan needed on Kwartier).',
    done: true,
  },
  {
    id: '2',
    title: 'Shortlist 3+ verified stays in preferred Warsaw districts',
    detail: 'Compare Metro M1/M2 commute times in Discover Warsaw.',
    done: true,
  },
  {
    id: '3',
    title: 'Complete booking confirmation within 48h hold window',
    detail: 'Lock your immutable price snapshot before the temporary reservation expires.',
    done: false,
  },
  {
    id: '4',
    title: 'Coordinate key handover & check-in window with host',
    detail: 'Confirm arrival hour and exact street address (unlocked after confirmation).',
    done: false,
  },
  {
    id: '5',
    title: 'Get Warsaw ZTM 90-Day Student Transit Card (50% discount)',
    detail: 'Valid across Metro M1/M2, trams, and buses with your Polish student ID (legitymacja).',
    done: false,
  },
  {
    id: '6',
    title: 'Complete Day-1 Move-In Room Inspection',
    detail: 'Verify room equipment matches your listing within 24 hours under Kwartier Guarantee.',
    done: false,
  },
];

export default function StudentChecklistPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = Math.round((doneCount / tasks.length) * 100);

  function toggle(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-heading text-[28px] font-semibold text-on-surface">
          Warsaw Arrival &amp; Move-In Checklist
        </h1>
        <p className="mt-1 text-[14px] text-secondary">
          Step-by-step preparation for international students moving to Warsaw.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-semibold text-on-surface">Readiness Progress</span>
          <span className="font-mono font-semibold text-primary">
            {doneCount} / {tasks.length} completed ({pct}%)
          </span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface">
          <div className="h-full rounded-full bg-obsidian transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </Card>

      <div className="space-y-3">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggle(task.id)}
            className={`flex w-full items-start gap-3.5 rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
              task.done
                ? 'border-emerald-200 bg-emerald-50/50'
                : 'border-outline bg-neutral hover:border-obsidian/40'
            }`}
          >
            {task.done ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <Circle className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
            )}
            <div>
              <p
                className={`text-[14px] font-semibold ${
                  task.done ? 'text-emerald-950 line-through' : 'text-on-surface'
                }`}
              >
                {task.title}
              </p>
              <p className="mt-1 text-[12px] text-secondary">{task.detail}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
