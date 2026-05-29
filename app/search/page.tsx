import type { Metadata } from 'next';
import { SearchClient } from '@/components/search/search-client';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search the Aurelia library — songs, artists, albums and playlists.',
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <header className="mb-10">
        <p className="eyebrow mb-4">Find it fast</p>
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-6xl">
          Search the house
        </h1>
      </header>
      <SearchClient />
    </div>
  );
}
