'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { ChevronLeft, ChevronRight, MapPin, XIcon } from 'lucide-react';

import { useCallback, useEffect } from 'react';

import Image from 'next/image';

import type { GalleryPhotoItem } from '@/lib/gallery';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';

interface GalleryLightboxProps {
  photos: GalleryPhotoItem[];
  activeIndex: number | null;
  onActiveIndexChange: (index: number | null) => void;
  showEventContext?: boolean;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onActiveIndexChange,
  showEventContext = true,
}: GalleryLightboxProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const activePhoto = isOpen ? photos[activeIndex] : null;
  const hasMultiple = photos.length > 1;

  const handlePrevious = useCallback(() => {
    if (!hasMultiple || activeIndex === null) return;
    onActiveIndexChange((activeIndex - 1 + photos.length) % photos.length);
  }, [activeIndex, hasMultiple, onActiveIndexChange, photos.length]);

  const handleNext = useCallback(() => {
    if (!hasMultiple || activeIndex === null) return;
    onActiveIndexChange((activeIndex + 1) % photos.length);
  }, [activeIndex, hasMultiple, onActiveIndexChange, photos.length]);

  useEffect(() => {
    if (!isOpen || !hasMultiple) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrevious, hasMultiple, isOpen]);

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onActiveIndexChange(null);
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 fixed inset-0 isolate z-50 bg-black/85 duration-150 supports-backdrop-filter:backdrop-blur-sm motion-reduce:transition-none" />
        <DialogPrimitive.Popup className="bg-background text-foreground data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 fixed top-1/2 left-1/2 z-50 flex max-h-[92vh] w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-white/15 shadow-2xl duration-150 outline-none sm:w-[calc(100%-3rem)] motion-reduce:transition-none">
          {activePhoto && activeIndex !== null && (
            <>
              {/* Image Stage */}
              <div className="relative flex aspect-[4/3] max-h-[62vh] w-full items-center justify-center bg-neutral-950 sm:aspect-[16/10]">
                <Image
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  priority
                />

                {/* Top bar: Counter + Close */}
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <span className="rounded-full bg-black/55 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-xs">
                    {activeIndex + 1} / {photos.length}
                  </span>

                  <DialogPrimitive.Close
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="pointer-events-auto size-9 rounded-full bg-black/55 text-white hover:bg-black/80 hover:text-white focus-visible:ring-2 focus-visible:ring-white/80"
                      />
                    }
                  >
                    <XIcon className="size-4" aria-hidden="true" />
                    <span className="sr-only">Close lightbox</span>
                  </DialogPrimitive.Close>
                </div>

                {/* Prev / Next Navigation */}
                {hasMultiple && (
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={handlePrevious}
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 size-10 -translate-y-1/2 rounded-full bg-black/55 text-white backdrop-blur-xs hover:bg-black/80 hover:text-white focus-visible:ring-2 focus-visible:ring-white/80 sm:left-4 sm:size-11"
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 size-10 -translate-y-1/2 rounded-full bg-black/55 text-white backdrop-blur-xs hover:bg-black/80 hover:text-white focus-visible:ring-2 focus-visible:ring-white/80 sm:right-4 sm:size-11"
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </Button>
                  </>
                )}
              </div>

              {/* Caption & Details */}
              <div className="bg-background flex flex-col gap-3 overflow-y-auto p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="bg-primary/10 text-primary rounded-full px-2.5 py-0.5 font-medium">
                    {activePhoto.eventCategory}
                  </span>
                  {showEventContext &&
                    activePhoto.eventTitle !== activePhoto.title && (
                      <span className="text-muted-foreground font-medium">
                        {activePhoto.eventTitle}
                      </span>
                    )}
                  {activePhoto.organization && (
                    <span className="text-muted-foreground">
                      &bull; {activePhoto.organization}
                    </span>
                  )}
                  {activePhoto.location && (
                    <span className="text-muted-foreground inline-flex items-center gap-1">
                      &bull;
                      <MapPin className="size-3" aria-hidden="true" />
                      {activePhoto.location}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <DialogPrimitive.Title className="text-foreground font-serif text-xl font-bold sm:text-2xl">
                    {activePhoto.title}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                    {activePhoto.caption}
                  </DialogPrimitive.Description>
                </div>

                {/* Quick Thumbnail Strip when viewing multiple photos */}
                {hasMultiple && (
                  <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5">
                    {photos.map((photo, index) => {
                      const isSelected = index === activeIndex;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => onActiveIndexChange(index)}
                          aria-label={`View photo ${index + 1}: ${photo.title}`}
                          aria-current={isSelected ? 'true' : undefined}
                          className={cn(
                            'relative h-12 w-16 shrink-0 overflow-hidden rounded-md border transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none',
                            isSelected
                              ? 'border-primary ring-primary ring-2 opacity-100'
                              : 'border-border opacity-60 hover:opacity-100'
                          )}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
