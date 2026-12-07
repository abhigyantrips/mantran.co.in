import { getTestimonials, testimonialsCopy } from '@/lib/testimonials';

import { TestimonialsCarousel } from '@/components/testimonials-carousel';

export function TestimonialsSection() {
  const testimonials = getTestimonials();

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="bg-muted/30 scroll-mt-20 py-16">
      <div className="mx-auto">
        {/* Section Header */}
        <div className="mb-8 text-center md:mb-12">
          <h2 className="mb-4 font-serif text-3xl font-bold">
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
