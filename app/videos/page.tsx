import type { Metadata } from 'next';
import { videos } from '@/lib/data';
import { VideoExperience } from '@/components/videos/video-experience';

export const metadata: Metadata = {
  title: 'Videos',
  description:
    'Music videos, live performances, concerts and behind-the-scenes films — the visual side of Aurelia.',
};

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-12">
        <p className="eyebrow mb-4">The Screening Room</p>
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-6xl">
          Music, in motion
        </h1>
        <p className="mt-4 max-w-xl text-mute leading-relaxed">
          Performances and visuals from across the house. Each plays as a
          cinematic audio visualiser — ready to swap in real footage anytime.
        </p>
      </header>

      <VideoExperience videos={videos} />
    </div>
  );
}
