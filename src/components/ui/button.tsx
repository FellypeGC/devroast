import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const variantStyles = {
  default: 'bg-accent-green text-[#0A0A0A] enabled:hover:bg-accent-green/90',
  secondary: 'border border-border-primary bg-transparent text-foreground enabled:hover:bg-border-primary/10',
  outline: 'border border-border-primary bg-transparent text-foreground enabled:hover:bg-border-primary/10',
  ghost: 'bg-transparent text-foreground enabled:hover:bg-border-primary/10',
  link: 'bg-transparent text-muted-foreground underline-offset-4 enabled:hover:underline p-0 h-auto',
};

const sizeStyles = {
  default: 'px-6 py-[10px]',
  sm: 'px-4 py-2',
  lg: 'px-8 py-3',
  icon: 'p-[10px]',
};

const variantFontWeights = {
  default: 'font-medium',
  secondary: 'font-normal',
  outline: 'font-normal',
  ghost: 'font-normal',
  link: 'font-normal',
};

const sizeFontSizes = {
  default: 'text-[13px]',
  sm: 'text-[12px]',
  lg: 'text-[14px]',
  icon: '',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'default', size = 'default', children, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={twMerge(
          'inline-flex items-center justify-center gap-2 font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          variantFontWeights[variant],
          sizeFontSizes[size],
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
