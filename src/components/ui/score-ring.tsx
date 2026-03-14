import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export interface ScoreRingProps extends HTMLAttributes<HTMLDivElement> {
  score: number;
  maxScore?: number;
}

export const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ className, score, maxScore = 10, ...props }, ref) => {
    const percentage = (score / maxScore) * 100;

    return (
      <div
        ref={ref}
        className={twMerge(
          'relative inline-flex items-center justify-center w-[180px] h-[180px]',
          className
        )}
        {...props}
      >
        <svg
          className="absolute w-full h-full -rotate-90"
          viewBox="0 0 180 180"
          role="img"
          aria-label={`Score: ${score} out of ${maxScore}`}
        >
          <circle
            cx="90"
            cy="90"
            r="86"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-border-primary"
          />
          <circle
            cx="90"
            cy="90"
            r="86"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="4"
            strokeDasharray={`${(percentage / 100) * 540.4} 540.4`}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-accent-green)" />
              <stop offset="35%" stopColor="var(--color-accent-amber)" />
              <stop offset="36%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
        <div className="flex items-baseline gap-0.5">
          <span className="font-mono font-bold text-[48px] leading-none text-foreground">
            {score}
          </span>
          <span className="font-mono font-normal text-[16px] leading-none text-text-tertiary">
            /{maxScore}
          </span>
        </div>
      </div>
    );
  }
);

ScoreRing.displayName = 'ScoreRing';
