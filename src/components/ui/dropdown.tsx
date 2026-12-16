'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utilities/cn';

export interface DropdownOption {
  value: string;
  label: string;
  triggerLabel?: string;
  badge?: string;
  sublabel?: string;
}

interface CustomDropdownProps {
  value: string;
  options: readonly DropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: ReactNode;
  ariaLabel: string;
  align?: 'left' | 'right';
  triggerClassName?: string;
  menuClassName?: string;
}

/**
 * Rock-solid, zero-crash custom dropdown menu using pure React state + CSS transitions.
 */
export function CustomDropdown({
  value,
  options,
  onChange,
  placeholder = 'Select',
  icon,
  ariaLabel,
  align = 'left',
  triggerClassName,
  menuClassName,
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex w-full items-center justify-between gap-2 text-left text-[14px] font-medium text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
          triggerClassName,
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {icon}
          <span className="truncate">
            {selected ? (selected.triggerLabel ?? selected.label) : placeholder}
          </span>
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 opacity-75 transition-transform duration-200',
            open ? 'rotate-180 text-primary opacity-100' : '',
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className={cn(
            'absolute top-[calc(100%+8px)] z-50 min-w-[220px] max-h-72 overflow-y-auto rounded-[20px] border border-outline bg-neutral p-1.5 shadow-[0_18px_45px_rgba(17,19,21,0.12)]',
            align === 'right' ? 'right-0' : 'left-0',
            menuClassName,
          )}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-[14px] px-3.5 py-2.5 text-left transition-colors cursor-pointer',
                  active
                    ? 'bg-surface font-semibold text-on-surface'
                    : 'text-on-surface hover:bg-surface/70',
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px]">{opt.label}</p>
                  {opt.sublabel ? (
                    <p className="truncate text-[11px] text-muted">{opt.sublabel}</p>
                  ) : null}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {opt.badge ? (
                    <span className="rounded-full bg-info px-2 py-0.5 text-[10px] font-semibold text-obsidian">
                      {opt.badge}
                    </span>
                  ) : null}
                  {active ? <Check className="h-3.5 w-3.5 text-primary" /> : null}
                </div>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
