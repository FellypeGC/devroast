'use client';

import { Collapsible } from '@base-ui/react';
import { ChevronDown } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export interface CollapsibleCodePreviewProps {
  children: ReactNode;
  lineCount: number;
  collapsedMaxHeightClassName?: string;
  className?: string;
}

export function CollapsibleCodePreview({
  children,
  lineCount,
  collapsedMaxHeightClassName = 'max-h-[72px]',
  className,
}: CollapsibleCodePreviewProps) {
  const [open, setOpen] = useState(false);
  const visibleLinesBeforeCollapse = 1;
  const canExpand = lineCount > visibleLinesBeforeCollapse;

  if (!canExpand) {
    return (
      <div className={twMerge('block w-full min-w-0', className)}>
        {children}
      </div>
    );
  }

  return (
    <Collapsible.Root
      className={twMerge(
        'block w-full min-w-0 transition-all duration-300 ease-out',
        className
      )}
      open={open}
      onOpenChange={setOpen}
    >
      <div className="relative">
        <div
          className={twMerge(
            'w-full overflow-hidden bg-[#111111] transition-[max-height] duration-300 ease-in-out will-change-[max-height]',
            open ? 'max-h-none' : collapsedMaxHeightClassName
          )}
        >
          {children}
        </div>
        <div
          className={twMerge(
            'pointer-events-none absolute right-0 bottom-0 left-0 h-14 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-transparent transition-opacity duration-300',
            open && 'opacity-0'
          )}
        />
      </div>

      <Collapsible.Trigger className="inline-flex h-9 w-full items-center justify-center gap-1 border-t border-border-primary bg-[#111111] px-2 py-1 font-mono text-[11px] text-text-secondary transition-all duration-200 hover:bg-border-primary/10 hover:text-foreground active:scale-[0.998] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-primary">
        <span>{open ? 'show less' : 'show more'}</span>
        <ChevronDown
          className={twMerge(
            'h-3 w-3 transition-transform duration-300 ease-in-out',
            open && 'rotate-180'
          )}
        />
      </Collapsible.Trigger>
    </Collapsible.Root>
  );
}
