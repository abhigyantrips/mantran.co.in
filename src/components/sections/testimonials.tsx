import { getTestimonials, testimonialsCopy } from '@/lib/testimonials';

import { TestimonialsCarousel } from '@/components/testimonials-carousel';

export function TestimonialsSection() {
  const testimonials = getTestimonials();

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="border-primary/10 bg-primary/[0.04] scroll-mt-20 border-y py-16 md:py-20"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center md:mb-12">
          <h2 className="mb-3 font-serif text-3xl font-bold md:text-4xl">
            {testimonialsCopy.title}
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl">
            {testimonialsCopy.description}
          </p>
        </div>

        <TestimonialsCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}
