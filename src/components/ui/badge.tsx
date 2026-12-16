import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utilities/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium tracking-normal',
  {
    variants: {
      variant: {
        neutral: 'border border-outline bg-neutral text-on-surface',
        sage: 'bg-info text-on-surface',
        sand: 'bg-surface text-secondary',
        navy: 'bg-on-surface text-neutral',
        primary: 'bg-primary text-neutral',
        success: 'bg-emerald-50 text-success border border-emerald-200',
        warning: 'bg-amber-50 text-warning border border-amber-200',
        danger: 'bg-red-50 text-error border border-red-200',
        info: 'bg-info text-on-surface',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
