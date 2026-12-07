import {
  galleryCopy,
  getFeaturedGalleryPhotos,
  getGalleryEvents,
  getTotalGalleryPhotoCount,
} from '@/lib/gallery';

import { GalleryBentoGrid } from '@/components/gallery-bento-grid';

export function GallerySection() {
  const featuredPhotos = getFeaturedGalleryPhotos(6);
  const events = getGalleryEvents();
  const totalPhotos = getTotalGalleryPhotoCount();

  if (featuredPhotos.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="bg-background scroll-mt-20 py-16 md:py-24"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center md:mb-12">
          <h2 className="mb-3 font-serif text-3xl font-bold md:text-4xl">
            {galleryCopy.title}
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl">
            {galleryCopy.description}
          </p>
        </div>

        <GalleryBentoGrid
          photos={featuredPhotos}
          totalPhotos={totalPhotos}
          totalCollections={events.length}
        />
      </div>
    </section>
  );
}
