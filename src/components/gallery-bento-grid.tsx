'use client';

import { ArrowRight, Expand } from 'lucide-react';

import { useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import type { GalleryPhotoItem } from '@/lib/gallery';
import { cn } from '@/lib/utils';

import { GalleryLightbox } from '@/components/gallery-lightbox';
import { buttonVariants } from '@/components/ui/button';

interface GalleryBentoGridProps {
  photos: GalleryPhotoItem[];
  totalPhotos: number;
  totalCollections: number;
}

function getBentoTileClass(index: number, count: number): string {
  if (count === 1) {
    return 'md:col-span-2 lg:col-span-4 aspect-[16/9] lg:aspect-auto lg:row-span-2';
  }
  if (count === 2) {
    return 'md:col-span-1 lg:col-span-2 aspect-[4/3] lg:aspect-auto lg:row-span-2';
  }
  if (count === 3) {
    if (index === 0) {
      return 'md:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto';
    }
    return 'md:col-span-1 lg:col-span-2 lg:row-span-1 aspect-[4/3] lg:aspect-auto';
  }
  if (count === 4) {
    if (index === 0) {
      return 'md:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto';
    }
    if (index === 1) {
      return 'md:col-span-2 lg:col-span-2 lg:row-span-1 aspect-[16/10] lg:aspect-auto';
    }
    return 'md:col-span-1 lg:col-span-1 lg:row-span-1 aspect-[4/3] lg:aspect-auto';
  }
  if (count === 5) {
    if (index === 0) {
      return 'md:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto';
    }
    return 'md:col-span-1 lg:col-span-1 lg:row-span-1 aspect-[4/3] lg:aspect-auto';
  }
  // 6 items: 2x2 lead, 2x1 second, two 1x1, and two 2x1 bottom tiles
  if (index === 0) {
    return 'md:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto';
  }
  if (index === 1 || index === 4 || index === 5) {
    return 'md:col-span-1 lg:col-span-2 lg:row-span-1 aspect-[4/3] lg:aspect-auto';
  }
  return 'md:col-span-1 lg:col-span-1 lg:row-span-1 aspect-[4/3] lg:aspect-auto';
}

export function GalleryBentoGrid({
  photos,
  totalPhotos,
  totalCollections,
}: GalleryBentoGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4">
        {photos.map((photo, index) => {
          const isLead = index === 0;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photo: ${photo.title}`}
              className={cn(
                'group bg-muted focus-visible:ring-primary relative overflow-hidden rounded-2xl border border-border/60 text-left shadow-sm transition-shadow duration-300 outline-none hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none',
                getBentoTileClass(index, photos.length)
              )}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                sizes={
                  isLead
                    ? '(max-width: 1024px) 100vw, 50vw'
                    : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw'
                }
              />

              {/* Subtle gradient only along bottom edge for caption legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/35 to-transparent transition-opacity duration-300 group-hover:from-black/85 motion-reduce:transition-none"
              />

              {/* Expand affordance */}
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                <Expand className="size-3.5" />
              </span>

              {/* Clean bottom caption */}
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <span className="mb-1 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-white/95 backdrop-blur-xs">
                  {photo.eventCategory}
                </span>
                <h3
                  className={cn(
                    'font-serif font-bold tracking-tight',
                    isLead ? 'text-xl sm:text-2xl' : 'text-lg'
                  )}
                >
                  {photo.title}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* View Full Gallery CTA */}
      <div className="mt-10 flex flex-col items-center gap-2.5 text-center">
        <Link
          href="/gallery"
          className={cn(
            buttonVariants({ size: 'lg', variant: 'outline' }),
            'border-primary/30 text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground gap-2 rounded-full px-6 font-medium transition-colors'
          )}
        >
          <span>View Full Gallery</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Explore all {totalPhotos}{' '}
          {totalPhotos === 1 ? 'photo' : 'photos'} across {totalCollections}{' '}
          {totalCollections === 1 ? 'collection' : 'collections'}
        </p>
      </div>

      <GalleryLightbox
        photos={photos}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
      />
    </>
  );
}
