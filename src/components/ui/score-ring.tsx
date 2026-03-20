import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export interface ScoreRingProps extends HTMLAttributes<HTMLDivElement> {
  score: number;
  maxScore?: number;
}

export const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ className, score, maxScore = 10, ...props }, ref) => {
    const clampedScore = Math.max(0, Math.min(maxScore, score));
    const percentage = (clampedScore / maxScore) * 100;
    const circumference = 2 * Math.PI * 86;
    const dashOffset = circumference - (percentage / 100) * circumference;
    const progressColor =
      score >= 7
        ? 'var(--color-accent-green)'
        : score >= 4
          ? 'var(--color-accent-amber)'
          : 'var(--color-accent-red)';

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
            stroke={progressColor}
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset,stroke] duration-500 ease-out"
          />
        </svg>
        <div className="flex items-baseline gap-0.5">
          <span className="font-mono font-bold text-[48px] leading-none text-foreground">
            {clampedScore.toFixed(1)}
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
