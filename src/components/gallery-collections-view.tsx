'use client';

import { Tabs } from '@base-ui/react/tabs';
import { Building2, Calendar, Expand, Images, MapPin } from 'lucide-react';

import { useMemo, useState } from 'react';

import Image from 'next/image';

import type { GalleryEventGroup, GalleryPhotoItem } from '@/lib/gallery';
import { cn } from '@/lib/utils';

import { GalleryLightbox } from '@/components/gallery-lightbox';

interface GalleryCollectionsViewProps {
  events: GalleryEventGroup[];
}

interface LightboxState {
  photos: GalleryPhotoItem[];
  index: number;
}

const ALL_TAB = '__all__';

export function GalleryCollectionsView({
  events,
}: GalleryCollectionsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_TAB);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const event of events) {
      if (!seen.has(event.category)) {
        seen.add(event.category);
        list.push(event.category);
      }
    }
    return list;
  }, [events]);

  const visibleEvents = useMemo(() => {
    if (selectedCategory === ALL_TAB) return events;
    return events.filter((event) => event.category === selectedCategory);
  }, [events, selectedCategory]);

  const handleOpenPhoto = (photos: GalleryPhotoItem[], index: number) => {
    setLightbox({ photos, index });
  };

  return (
    <>
      {/* Category Filter Tabs (Base UI Tabs) */}
      {categories.length > 1 && (
        <div className="mb-10 flex justify-start md:mb-12">
          <Tabs.Root
            value={selectedCategory}
            onValueChange={(value) => {
              if (typeof value === 'string') {
                setSelectedCategory(value);
              }
            }}
          >
            <Tabs.List
              aria-label="Filter gallery collections by category"
              className="bg-muted/60 border-border/70 inline-flex flex-wrap items-center gap-1.5 rounded-full border p-1.5"
            >
              <Tabs.Tab
                value={ALL_TAB}
                className="text-muted-foreground hover:text-foreground data-active:bg-primary data-active:text-primary-foreground focus-visible:ring-primary cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              >
                All Collections
              </Tabs.Tab>
              {categories.map((category) => (
                <Tabs.Tab
                  key={category}
                  value={category}
                  className="text-muted-foreground hover:text-foreground data-active:bg-primary data-active:text-primary-foreground focus-visible:ring-primary cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  {category}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.Root>
        </div>
      )}

      {/* Event / Workshop Groups */}
      <div className="space-y-16 md:space-y-20">
        {visibleEvents.map((event) => {
          const gridClass =
            event.photos.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : event.photos.length === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

          return (
            <section
              key={event.slug}
              id={event.slug}
              aria-labelledby={`event-heading-${event.slug}`}
              className="border-border/70 scroll-mt-28 border-t pt-10 first:border-t-0 first:pt-0"
            >
              {/* Event Header */}
              <div className="mb-6 max-w-3xl space-y-3 md:mb-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm">
                  <span className="bg-primary/10 text-primary rounded-full px-3 py-0.5 font-medium">
                    {event.category}
                  </span>
                  <span className="text-muted-foreground inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" aria-hidden="true" />
                    {event.dateLabel}
                  </span>
                  {event.organization && (
                    <span className="text-muted-foreground inline-flex items-center gap-1.5">
                      <Building2 className="size-3.5" aria-hidden="true" />
                      {event.organization}
                    </span>
                  )}
                  {event.location && (
                    <span className="text-muted-foreground inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {event.location}
                    </span>
                  )}
                  <span className="text-muted-foreground inline-flex items-center gap-1.5">
                    <Images className="size-3.5" aria-hidden="true" />
                    {event.photos.length}{' '}
                    {event.photos.length === 1 ? 'photo' : 'photos'}
                  </span>
                </div>

                <h2
                  id={`event-heading-${event.slug}`}
                  className="text-foreground font-serif text-2xl font-bold tracking-tight md:text-3xl"
                >
                  {event.title}
                </h2>

                <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                  {event.description}
                </p>
              </div>

              {/* Event Photos Grid */}
              <div className={cn('grid gap-5', gridClass)}>
                {event.photos.map((photo, index) => (
                  <figure
                    key={photo.id}
                    className="group bg-card border-border/70 flex flex-col overflow-hidden rounded-2xl border shadow-xs transition-shadow duration-300 hover:shadow-md motion-reduce:transition-none"
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenPhoto(event.photos, index)}
                      aria-label={`View ${photo.title} in lightbox`}
                      className="bg-muted focus-visible:ring-primary relative aspect-[4/3] w-full overflow-hidden text-left outline-none focus-visible:ring-2 focus-visible:ring-inset"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        sizes={
                          event.photos.length === 1
                            ? '(max-width: 768px) 100vw, 672px'
                            : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                        }
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                      >
                        <Expand className="size-3.5" />
                      </span>
                    </button>

                    <figcaption className="flex flex-1 flex-col gap-1 p-4">
                      <h3 className="text-foreground font-serif text-lg font-bold">
                        {photo.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Shared Lightbox scoped to the clicked event's photos */}
      <GalleryLightbox
        photos={lightbox?.photos ?? []}
        activeIndex={lightbox?.index ?? null}
        onActiveIndexChange={(nextIndex) => {
          if (nextIndex === null) {
            setLightbox(null);
          } else if (lightbox) {
            setLightbox({ ...lightbox, index: nextIndex });
          }
        }}
      />
    </>
  );
}
