import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 30%, rgba(201,162,39,0.18), transparent 70%)',
        }}
      />
      <div className="text-center">
        <p className="eyebrow mb-4">Lost the signal</p>
        <h1 className="font-display text-7xl font-medium text-ivory md:text-9xl">
          404
        </h1>
        <p className="mx-auto mt-4 max-w-md text-mute">
          This track skipped. The page you&rsquo;re after isn&rsquo;t in the
          house — let&rsquo;s get you back to the music.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link href="/">
            <Button variant="gold" size="lg">
              Back home
            </Button>
          </Link>
          <Link href="/music">
            <Button variant="outline" size="lg">
              Browse music
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
