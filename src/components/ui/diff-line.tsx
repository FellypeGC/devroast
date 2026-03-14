import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export interface DiffLineProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'removed' | 'added' | 'context';
  prefix?: string;
  code: string;
}

const variantStyles = {
  removed: 'bg-[#1A0A0A]',
  added: 'bg-[#0A1A0F]',
  context: '',
};

const prefixStyles = {
  removed: 'text-accent-red',
  added: 'text-accent-green',
  context: 'text-text-tertiary',
};

const codeStyles = {
  removed: 'text-muted-foreground',
  added: 'text-foreground',
  context: 'text-muted-foreground',
};

export const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, variant = 'context', prefix, code, ...props }, ref) => {
    const actualPrefix =
      prefix ?? (variant === 'removed' ? '-' : variant === 'added' ? '+' : ' ');

    return (
      <div
        ref={ref}
        className={twMerge(
          'inline-flex items-center gap-2 font-mono font-normal text-[13px] w-full px-4 py-2',
          variantStyles[variant],
          className
        )}
        {...props}
      >
        <span className={twMerge('w-4 text-center', prefixStyles[variant])}>
          {actualPrefix}
        </span>
        <span className={codeStyles[variant]}>{code}</span>
      </div>
    );
  }
);

DiffLine.displayName = 'DiffLine';
