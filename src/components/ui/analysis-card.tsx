'use client';

import { forwardRef, type HTMLAttributes, createContext, useContext } from 'react';
import { twMerge } from 'tailwind-merge';

const AnalysisCardContext = createContext<{ variant: 'default' | 'critical' | 'warning' | 'success' }>({
  variant: 'default',
});

const dotStyles = {
  default: 'bg-text-secondary',
  critical: 'bg-accent-red',
  warning: 'bg-accent-amber',
  success: 'bg-accent-green',
};

const labelStyles = {
  default: 'text-text-secondary',
  critical: 'text-accent-red',
  warning: 'text-accent-amber',
  success: 'text-accent-green',
};

export interface AnalysisCardRootProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'critical' | 'warning' | 'success';
}

export const AnalysisCardRoot = forwardRef<HTMLDivElement, AnalysisCardRootProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <AnalysisCardContext.Provider value={{ variant }}>
        <div
          ref={ref}
          className={twMerge(
            'w-full max-w-[480px] rounded-lg border border-border-primary bg-card p-5',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </AnalysisCardContext.Provider>
    );
  }
);

AnalysisCardRoot.displayName = 'AnalysisCardRoot';

export const AnalysisCardLabel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    const { variant } = useContext(AnalysisCardContext);

    return (
      <div ref={ref} className={twMerge('flex items-center gap-2', className)} {...props}>
        <span className={twMerge('h-2 w-2 rounded-full', dotStyles[variant])} />
        <span className={twMerge('font-mono font-normal text-[12px]', labelStyles[variant])}>
          {children}
        </span>
      </div>
    );
  }
);

AnalysisCardLabel.displayName = 'AnalysisCardLabel';

export const AnalysisCardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <h3 ref={ref} className={twMerge('font-mono font-normal text-[13px] text-foreground mt-3', className)} {...props}>
        {children}
      </h3>
    );
  }
);

AnalysisCardTitle.displayName = 'AnalysisCardTitle';

export const AnalysisCardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={twMerge('font-mono font-normal text-[12px] text-text-secondary mt-3', className)}
        style={{ lineHeight: 1.5 }}
        {...props}
      >
        {children}
      </p>
    );
  }
);

AnalysisCardDescription.displayName = 'AnalysisCardDescription';

export interface AnalysisCardLegacyProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'critical' | 'warning' | 'success';
  label?: string;
  title: string;
  description?: string;
}

export const AnalysisCard = forwardRef<HTMLDivElement, AnalysisCardLegacyProps>(
  ({ className, variant = 'default', label, title, description, ...props }, ref) => {
    return (
      <AnalysisCardRoot ref={ref} className={className} variant={variant} {...props}>
        {label && <AnalysisCardLabel>{label}</AnalysisCardLabel>}
        <AnalysisCardTitle>{title}</AnalysisCardTitle>
        {description && <AnalysisCardDescription>{description}</AnalysisCardDescription>}
      </AnalysisCardRoot>
    );
  }
);

AnalysisCard.displayName = 'AnalysisCard';
