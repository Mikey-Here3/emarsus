import * as React from 'react';
import { cn } from '@/lib/utilities/cn';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
}

const styles = {
  info: 'border-blue-200 bg-blue-50/70 text-brand-navy',
  success: 'border-emerald-200 bg-accent-sage/70 text-accent-sage-ink',
  warning: 'border-amber-200 bg-amber-50/80 text-status-warning',
  danger: 'border-red-200 bg-red-50/80 text-status-danger',
};

export function Alert({ variant = 'info', title, className, children, ...props }: AlertProps) {
  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={cn('rounded-xl border px-4 py-3 text-sm', styles[variant], className)}
      {...props}
    >
      {title ? <p className="font-semibold mb-0.5">{title}</p> : null}
      <div>{children}</div>
    </div>
  );
}
