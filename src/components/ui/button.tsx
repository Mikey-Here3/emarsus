import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utilities/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[12px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-neutral hover:bg-primary-hover',
        secondary: 'border border-outline bg-transparent text-on-surface hover:bg-surface',
        ghost: 'bg-transparent text-on-surface hover:bg-surface',
        link: 'rounded-none p-0 text-on-surface underline-offset-4 hover:underline',
        danger: 'bg-error text-neutral hover:opacity-95',
      },
      size: {
        sm: 'h-10 px-4 text-[13px]',
        md: 'h-[48px] px-6 text-[14px]',
        lg: 'h-[52px] min-w-[156px] px-6 text-[14px]',
        pill: 'h-[48px] rounded-full px-6 text-[14px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        aria-busy={isLoading || undefined}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading ? (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        ) : null}
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';
