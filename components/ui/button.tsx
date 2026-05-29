import * as React from 'react';
import { cn } from '@/lib/utils';

type Variant = 'gold' | 'outline' | 'ghost' | 'ivory';
type Size = 'sm' | 'md' | 'lg' | 'icon';

const variants: Record<Variant, string> = {
  gold: 'bg-gradient-to-b from-gold-soft to-gold-deep text-ink font-semibold hover:from-gold hover:to-gold-deep shadow-gold',
  ivory: 'bg-ivory text-ink font-semibold hover:bg-parchment',
  outline:
    'border border-gold/30 text-ivory hover:border-gold/70 hover:bg-gold/5',
  ghost: 'text-ivory/80 hover:text-ivory hover:bg-ivory/5',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-sm py-3.5',
  icon: 'h-10 w-10',
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'gold', size = 'md', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = 'Button';
