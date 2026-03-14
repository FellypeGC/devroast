'use client';

import { type ButtonHTMLAttributes, forwardRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export interface ToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (
    { className, label, checked: controlledChecked, onCheckedChange, ...props },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = useState(false);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : internalChecked;

    const handleClick = () => {
      const newValue = !isChecked;
      if (!isControlled) {
        setInternalChecked(newValue);
      }
      onCheckedChange?.(newValue);
    };

    return (
      <label
        className={twMerge(
          'inline-flex items-center gap-3 cursor-pointer',
          className
        )}
      >
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={isChecked}
          onClick={handleClick}
          className={twMerge(
            'relative inline-flex h-[22px] w-10 items-center rounded-[11px] p-[3px] transition-colors',
            isChecked ? 'bg-accent-green' : 'bg-border-primary'
          )}
          {...props}
        >
          <span
            className={twMerge(
              'pointer-events-none block h-4 w-4 rounded-full shadow-lg transition-transform duration-100',
              isChecked
                ? 'translate-x-5 bg-[#0A0A0A]'
                : 'translate-x-0 bg-[#6B7280]'
            )}
          />
        </button>
        {label && (
          <span
            className={twMerge(
              'font-mono font-normal text-[12px]',
              isChecked ? 'text-accent-green' : 'text-text-secondary'
            )}
          >
            {label}
          </span>
        )}
      </label>
    );
  }
);

Toggle.displayName = 'Toggle';
