import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'critical' | 'warning' | 'good' | 'verdict';
  showDot?: boolean;
}

const variantDotStyles = {
  critical: 'bg-accent-red',
  warning: 'bg-accent-amber',
  good: 'bg-accent-green',
  verdict: 'bg-text-secondary',
};

const variantTextStyles = {
  critical: 'text-accent-red',
  warning: 'text-accent-amber',
  good: 'text-accent-green',
  verdict: 'text-text-secondary',
};

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  (
    { className, variant = 'good', showDot = true, children, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={twMerge('inline-flex items-center gap-2', className)}
        {...props}
      >
        {showDot && (
          <span
            className={twMerge(
              'h-2 w-2 rounded-full',
              variantDotStyles[variant]
            )}
          />
        )}
        <span
          className={twMerge(
            'font-mono font-normal text-[12px]',
            variantTextStyles[variant]
          )}
        >
          {children}
        </span>
      </div>
    );
  }
);

Badge.displayName = 'Badge';
