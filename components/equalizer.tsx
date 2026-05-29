import { cn } from '@/lib/utils';

export function Equalizer({
  className,
  active = true,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-end gap-[2px] h-3.5', className)}>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn(
            'w-[2px] origin-bottom rounded-full bg-gold',
            active ? 'animate-pulse-bar' : 'h-1'
          )}
          style={
            active
              ? { animationDelay: `${i * 0.15}s`, height: '100%' }
              : undefined
          }
        />
      ))}
    </span>
  );
}
