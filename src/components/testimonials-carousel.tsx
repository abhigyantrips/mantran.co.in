'use client';

import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { TestimonialItem } from '@/lib/testimonials';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface TestimonialModalProps {
  testimonial: TestimonialItem | null;
  open: boolean;
  onClose: () => void;
}

function TestimonialModal({
  testimonial,
  open,
  onClose,
}: TestimonialModalProps) {
  if (!testimonial) return null;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="h-screen max-h-none max-w-screen overflow-y-auto rounded-none md:h-auto md:max-h-[85vh] md:max-w-2xl md:rounded-lg">
        <DialogHeader>
          <DialogTitle className="mb-1 font-serif text-xl font-semibold">
            {testimonial.name}
          </DialogTitle>
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p className="text-muted-foreground text-sm">
              {testimonial.role}
              {testimonial.context && ` • ${testimonial.context}`}
            </p>
            {testimonial.rating && (
              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <span key={i} className="text-sm text-yellow-500">
                    <Star className="size-4 fill-yellow-500" />
                  </span>
                ))}
              </div>
            )}
          </div>
        </DialogHeader>

        <div className="mt-4">
          <blockquote className="border-primary border-l-4 pl-4 text-base leading-relaxed whitespace-pre-line italic md:text-lg">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
        </div>

        <div className="mt-6 border-t pt-4">
          <p className="text-muted-foreground text-right text-sm">
            — {testimonial.name}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface TestimonialsCarouselProps {
  testimonials: TestimonialItem[];
}

function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

export function TestimonialsCarousel({
  testimonials,
}: TestimonialsCarouselProps) {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        testimonials
          .map((item) => item.category)
          .filter((value): value is string => Boolean(value))
      )
    );
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [testimonials]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [modalTestimonial, setModalTestimonial] =
    useState<TestimonialItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return testimonials;
    return testimonials.filter((item) => item.category === activeCategory);
  }, [activeCategory, testimonials]);

  const maxIndex = Math.max(0, filtered.length - visibleCount);
  const clampedIndex = Math.min(activeIndex, maxIndex);
  const hasMultipleStops = maxIndex > 0;

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setVisibleCount(3);
      } else if (window.matchMedia('(min-width: 768px)').matches) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;

      const bounded = Math.max(0, Math.min(targetIndex, maxIndex));
      const card = cardRefs.current[bounded];
      if (!card) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      track.scrollTo({
        left: card.offsetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(bounded);
    },
    [maxIndex]
  );

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const track = trackRef.current;
      if (!track) return;

      const { scrollLeft } = track;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      for (let i = 0; i <= maxIndex; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const distance = Math.abs(card.offsetLeft - scrollLeft);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = i;
        }
      }

      setActiveIndex(nearestIndex);
    });
  }, [maxIndex]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleOpenModal = (testimonial: TestimonialItem) => {
    setModalTestimonial(testimonial);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setModalTestimonial(null), 200);
  };

  return (
    <>
      {/* Filter & Navigation Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {categories.length > 0 ? (
          <div
            role="tablist"
            aria-label="Filter testimonials by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    'focus-visible:ring-ring/50 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-3 sm:text-sm',
                    isSelected
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-background/80 border-primary/15 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        ) : (
          <div />
        )}

        {hasMultipleStops && (
          <div className="ml-auto flex items-center gap-2">
            <span className="text-muted-foreground mr-1 text-xs tabular-nums sm:text-sm">
              {clampedIndex + 1} / {maxIndex + 1}
            </span>
            <Button
              type="button"
              onClick={() => scrollToIndex(clampedIndex - 1)}
              disabled={clampedIndex === 0}
              size="icon"
              variant="outline"
              className="bg-background border-primary/20 hover:bg-primary hover:border-primary hover:text-primary-foreground size-9 rounded-full transition-colors disabled:opacity-40"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              onClick={() => scrollToIndex(clampedIndex + 1)}
              disabled={clampedIndex >= maxIndex}
              size="icon"
              variant="outline"
              className="bg-background border-primary/20 hover:bg-primary hover:border-primary hover:text-primary-foreground size-9 rounded-full transition-colors disabled:opacity-40"
              aria-label="Next testimonials"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Horizontal Snap Shelf (scrollbar hidden; dotted indicator below) */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="scrollbar-hide relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1"
      >
        {filtered.map((testimonial, index) => {
          const previewText = collapseWhitespace(
            testimonial.excerpt ?? testimonial.quote
          );

          return (
            <article
              key={testimonial.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="bg-background border-primary/15 hover:border-primary/30 flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl border p-6 shadow-xs transition-colors duration-200 sm:w-[72%] md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
            >
              <div>
                {/* Context Tag + Optional Stars */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  {testimonial.context && (
                    <span className="bg-primary/10 text-primary inline-block rounded-full px-3 py-1 text-xs font-medium">
                      {testimonial.context}
                    </span>
                  )}
                  {testimonial.rating && (
                    <div className="flex gap-0.5">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star
                          key={i}
                          className="size-3.5 fill-yellow-500 text-yellow-500"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Quote Preview */}
                <p className="text-foreground/90 line-clamp-5 text-[15px] leading-relaxed">
                  &ldquo;{previewText}&rdquo;
                </p>
              </div>

              {/* Attribution + Read Full Trigger */}
              <div className="border-primary/10 mt-6 flex items-center justify-between gap-3 border-t pt-4">
                <div className="min-w-0">
                  <p className="text-foreground truncate text-sm font-semibold">
                    {testimonial.name}
                  </p>
                  <p className="text-muted-foreground truncate text-xs">
                    {testimonial.role}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenModal(testimonial)}
                  className="text-primary hover:bg-primary/10 focus-visible:ring-ring/50 shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors outline-none focus-visible:ring-3"
                >
                  Read full
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dotted Indicator */}
      {hasMultipleStops && (
        <div
          className="mt-6 flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Testimonial slides"
        >
          {Array.from({ length: maxIndex + 1 }, (_, index) => {
            const isActive = index === clampedIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => scrollToIndex(index)}
                className={cn(
                  'focus-visible:ring-ring/50 h-1.5 rounded-full transition-all duration-200 outline-none focus-visible:ring-3 motion-reduce:transition-none',
                  isActive
                    ? 'bg-primary w-6'
                    : 'bg-primary/25 hover:bg-primary/45 w-1.5'
                )}
              />
            );
          })}
        </div>
      )}

      {/* Full Testimonial Dialog */}
      <TestimonialModal
        testimonial={modalTestimonial}
        open={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
