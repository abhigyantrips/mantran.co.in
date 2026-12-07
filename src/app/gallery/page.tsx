import { siteConfig } from '@/config/site';
import { ArrowLeft } from 'lucide-react';

import type { Metadata } from 'next';
import Link from 'next/link';

import { getGalleryEvents, getTotalGalleryPhotoCount } from '@/lib/gallery';
import { cn } from '@/lib/utils';

import { WhatsAppIcon } from '@/components/brand-icons';
import { GalleryCollectionsView } from '@/components/gallery-collections-view';
import { buttonVariants } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photos from Mantran Counseling Services workshops, community outreach initiatives, corporate wellness sessions, and our counseling space in Delhi NCR.',
};

export default function GalleryPage() {
  const events = getGalleryEvents();
  const totalPhotos = getTotalGalleryPhotoCount();

  return (
    <div className="bg-background min-h-screen">
      {/* Page Hero / Header */}
      <section className="border-border/70 bg-primary/[0.04] border-b py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/"
            className="text-muted-foreground hover:text-primary mb-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-foreground font-serif text-4xl font-bold tracking-tight md:text-5xl">
              Gallery &amp; Outreach
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed md:text-lg">
              Moments from our community outreach initiatives, corporate
              wellness workshops, and the counseling spaces we&apos;ve created
              for healing and growth.
            </p>
            <p className="text-primary text-sm font-medium">
              {events.length}{' '}
              {events.length === 1 ? 'Collection' : 'Collections'} &bull;{' '}
              {totalPhotos} {totalPhotos === 1 ? 'Photo' : 'Photos'}
            </p>
          </div>
        </div>
      </section>

      {/* Grouped Event Collections */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <GalleryCollectionsView events={events} />

        {/* Subtle Bottom Workshop Inquiry CTA */}
        <div className="border-border/70 bg-primary/[0.04] mt-16 rounded-2xl border p-6 text-center sm:p-10 md:mt-24">
          <h2 className="text-foreground mb-2 font-serif text-2xl font-bold md:text-3xl">
            Interested in a Workshop or Counseling Session?
          </h2>
          <p className="text-muted-foreground mx-auto mb-6 max-w-xl text-sm leading-relaxed sm:text-base">
            We partner with organizations, schools, and communities across Delhi
            NCR for mental wellness seminars, and offer one-on-one counseling
            and career guidance.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'bg-primary text-primary-foreground hover:bg-primary/90 gap-2 rounded-full px-6'
              )}
            >
              <WhatsAppIcon fill="currentColor" className="size-5" />
              <span>Connect on WhatsApp</span>
            </Link>
            <Link
              href="/#services"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'rounded-full px-6'
              )}
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
