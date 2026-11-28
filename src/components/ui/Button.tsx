import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  isExternal?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  href,
  variant = 'primary',
  size = 'md',
  isExternal = false,
  className,
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.12em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none select-none rounded-[2px] cursor-pointer';

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-[11px] gap-1.5 min-h-[36px]',
    md: 'px-5 py-2.5 text-xs gap-2 min-h-[42px]',
    lg: 'px-6 py-3.5 text-xs gap-2.5 min-h-[46px]',
  };

  const variantStyles = {
    primary:
      'bg-accent font-semibold text-accent-ink hover:bg-accent-hi active:translate-y-[1px] border border-accent',
    glass:
      'surface-raised text-fg hover:border-accent-line hover:text-accent active:translate-y-[1px]',
    outline:
      'border border-line-strong bg-transparent text-fg hover:border-accent hover:text-accent active:translate-y-[1px]',
    secondary:
      'bg-surface text-fg border border-line hover:bg-surface-2 hover:border-line-strong active:translate-y-[1px]',
    ghost:
      'bg-transparent text-fg-soft hover:text-fg hover:bg-surface/60 active:translate-y-[1px]',
  };

  const combinedClasses = cn(baseStyles, sizeStyles[size], variantStyles[variant], className);

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
