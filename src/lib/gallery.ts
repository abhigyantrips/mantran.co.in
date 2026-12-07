import { type GalleryEvent, allGalleryEvents } from 'content-collections';

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  eventSlug: string;
  eventTitle: string;
  eventCategory: string;
  organization?: string;
  location?: string;
  dateLabel: string;
}

export interface GalleryEventGroup {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  category: string;
  organization?: string;
  location?: string;
  description: string;
  photos: GalleryPhotoItem[];
}

export const galleryCopy = {
  title: 'Moments of Healing',
  description:
    'A glimpse into our outreach initiatives, workshops, and thoughtfully designed counseling spaces.',
};

export function formatEventDate(date: string, dateLabel?: string): string {
  if (dateLabel) return dateLabel;

  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

function sortEvents(events: GalleryEvent[]): GalleryEvent[] {
  return [...events].sort((a, b) => {
    const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return b.date.localeCompare(a.date);
  });
}

function toPhotoItem(
  event: GalleryEvent,
  photo: GalleryEvent['photos'][number]
): GalleryPhotoItem {
  return {
    id: `${event.slug}-${photo.id}`,
    src: photo.src,
    alt: photo.alt,
    title: photo.title,
    caption: photo.caption,
    eventSlug: event.slug,
    eventTitle: event.title,
    eventCategory: event.category,
    organization: event.organization,
    location: event.location,
    dateLabel: formatEventDate(event.date, event.dateLabel),
  };
}

export function getGalleryEvents(): GalleryEventGroup[] {
  return sortEvents(allGalleryEvents).map((event) => ({
    slug: event.slug,
    title: event.title,
    date: event.date,
    dateLabel: formatEventDate(event.date, event.dateLabel),
    category: event.category,
    organization: event.organization,
    location: event.location,
    description: event.description,
    photos: event.photos.map((photo) => toPhotoItem(event, photo)),
  }));
}

export function getFeaturedGalleryPhotos(limit = 6): GalleryPhotoItem[] {
  const sorted = sortEvents(allGalleryEvents);

  const featured: Array<{
    item: GalleryPhotoItem;
    featuredOrder: number;
    fallbackIndex: number;
  }> = [];

  let fallbackIndex = 0;
  for (const event of sorted) {
    for (const photo of event.photos) {
      if (photo.featured) {
        featured.push({
          item: toPhotoItem(event, photo),
          featuredOrder: photo.featuredOrder ?? Number.MAX_SAFE_INTEGER,
          fallbackIndex,
        });
      }
      fallbackIndex += 1;
    }
  }

  featured.sort((a, b) => {
    if (a.featuredOrder !== b.featuredOrder) {
      return a.featuredOrder - b.featuredOrder;
    }
    return a.fallbackIndex - b.fallbackIndex;
  });

  return featured.slice(0, limit).map((entry) => entry.item);
}

export function getTotalGalleryPhotoCount(): number {
  return allGalleryEvents.reduce(
    (total, event) => total + event.photos.length,
    0
  );
}
