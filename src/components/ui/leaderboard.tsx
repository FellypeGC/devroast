'use client';

import {
  createContext,
  forwardRef,
  type HTMLAttributes,
  useContext,
} from 'react';
import { twMerge } from 'tailwind-merge';

const LeaderboardContext = createContext<{
  variant?: 'rank' | 'score' | 'code' | 'lang';
  rank?: number;
}>({});

export interface LeaderboardTableProps extends HTMLAttributes<HTMLDivElement> {}

export const LeaderboardTable = forwardRef<
  HTMLDivElement,
  LeaderboardTableProps
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={twMerge(
        'border border-border-primary rounded-lg overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardTable.displayName = 'LeaderboardTable';

export interface LeaderboardHeaderProps
  extends HTMLAttributes<HTMLDivElement> {}

export const LeaderboardHeader = forwardRef<
  HTMLDivElement,
  LeaderboardHeaderProps
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={twMerge(
        'flex items-center h-10 px-5 bg-surface border-b border-border-primary',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardHeader.displayName = 'LeaderboardHeader';

export interface LeaderboardRowProps extends HTMLAttributes<HTMLDivElement> {
  rank?: number;
}

export const LeaderboardRow = forwardRef<HTMLDivElement, LeaderboardRowProps>(
  ({ className, children, rank, ...props }, ref) => {
    return (
      <LeaderboardContext.Provider value={{ rank }}>
        <div
          ref={ref}
          className={twMerge(
            'flex items-start px-5 py-4 border-b border-border-primary last:border-b-0',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </LeaderboardContext.Provider>
    );
  }
);

LeaderboardRow.displayName = 'LeaderboardRow';

export interface LeaderboardCellProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'rank' | 'score' | 'code' | 'lang';
}

export const LeaderboardCell = forwardRef<HTMLDivElement, LeaderboardCellProps>(
  ({ className, variant = 'code', children, ...props }, ref) => {
    const { rank } = useContext(LeaderboardContext);

    const variantStyles = {
      rank: 'w-[50px] shrink-0 pt-0.5',
      score: 'w-[70px] shrink-0 pt-0.5',
      code: 'flex-1 min-w-0 flex flex-col gap-0.5',
      lang: 'w-[100px] shrink-0 pt-0.5',
    };

    const textStyles = {
      rank: rank === 1 ? 'text-accent-amber' : 'text-text-tertiary',
      score: 'text-accent-red font-bold',
      code: 'text-foreground',
      lang: 'text-text-secondary',
    };

    const sizeStyles = {
      rank: 'text-xs',
      score: 'text-xs font-bold',
      code: 'text-xs',
      lang: 'text-xs',
    };

    const cellContentClassName = twMerge(
      'font-mono font-normal',
      sizeStyles[variant],
      textStyles[variant]
    );

    return (
      <div
        ref={ref}
        className={twMerge(variantStyles[variant], className)}
        {...props}
      >
        <span className={cellContentClassName}>{children}</span>
      </div>
    );
  }
);

LeaderboardCell.displayName = 'LeaderboardCell';

export interface LeaderboardFooterProps
  extends HTMLAttributes<HTMLDivElement> {}

export const LeaderboardFooter = forwardRef<
  HTMLDivElement,
  LeaderboardFooterProps
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={twMerge('flex justify-center', className)}
      {...props}
    >
      {children}
    </div>
  );
});

LeaderboardFooter.displayName = 'LeaderboardFooter';
