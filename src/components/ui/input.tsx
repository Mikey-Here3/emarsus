import * as React from 'react';
import { cn } from '@/lib/utilities/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  pill?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, id, label, error, helperText, pill = false, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-desc`;

    return (
      <div className="flex flex-col gap-1.5">
        {label ? (
          <label htmlFor={inputId} className="text-[13px] font-medium text-on-surface">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || helperText ? messageId : undefined}
          className={cn(
            'h-[48px] w-full border bg-neutral px-4 text-[16px] font-normal text-on-surface placeholder:text-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/80 focus-visible:border-primary sm:px-5 sm:text-[14px]',
            pill ? 'rounded-full' : 'rounded-[12px]',
            error ? 'border-error' : 'border-outline hover:border-secondary/60',
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={messageId} role="alert" className="text-[12px] font-medium text-error">
            {error}
          </p>
        ) : helperText ? (
          <p id={messageId} className="text-[12px] text-muted">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);
Input.displayName = 'Input';
