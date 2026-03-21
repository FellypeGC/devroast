import Link from 'next/link';
import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export interface NavbarProps extends HTMLAttributes<HTMLDivElement> {
  logoText?: string;
  navLinks?: Array<{ label: string; href: string }>;
}

const defaultNavLinks = [{ label: 'leaderboard', href: '/leaderboard' }];

export const Navbar = forwardRef<HTMLDivElement, NavbarProps>(
  (
    { className, logoText = 'devroast', navLinks = defaultNavLinks, ...props },
    ref
  ) => {
    return (
      <nav
        ref={ref}
        className={twMerge(
          'flex h-14 items-center justify-between bg-background px-4 sm:px-6 lg:px-10 border-b border-border-primary',
          className
        )}
        {...props}
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="font-mono font-bold text-xl text-accent-green">
            &gt;
          </span>
          <span className="font-mono font-medium text-lg text-foreground">
            {logoText}
          </span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono font-normal text-[13px] text-text-secondary hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    );
  }
);

Navbar.displayName = 'Navbar';
