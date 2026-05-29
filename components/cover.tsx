import Image from 'next/image';
import { cn, seededGradient } from '@/lib/utils';

interface CoverProps {
  src: string | null;
  alt: string;
  seed: string;
  className?: string;
  rounded?: string;
  sizes?: string;
  priority?: boolean;
}

/** Renders the real cover when present; otherwise a deterministic luxe gradient
 *  with the title's initial — used for the English catalogue which shipped
 *  without artwork. */
export function Cover({
  src,
  alt,
  seed,
  className,
  rounded = 'rounded-2xl',
  sizes = '(max-width: 768px) 50vw, 320px',
  priority,
}: CoverProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-ebony',
        rounded,
        className
      )}
    >
      {src ? (
        <Image
          src={'/' + src.replace(/^\//, '')}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: seededGradient(seed) }}
        >
          <span className="font-display text-[22%] leading-none text-ivory/12 select-none">
            {seed.trim().charAt(0).toUpperCase() || '∿'}
          </span>
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 25%, rgba(201,162,39,0.18), transparent 55%)',
            }}
          />
        </div>
      )}
    </div>
  );
}
