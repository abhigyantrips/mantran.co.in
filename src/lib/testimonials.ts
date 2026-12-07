import { type Testimonial, allTestimonials } from 'content-collections';

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  context?: string;
  category?: string;
  quote: string;
  excerpt?: string;
  rating?: number;
}

export const testimonialsCopy = {
  title: 'What Our Clients Say',
  description:
    'Real stories from people who found their path to healing and growth.',
};

function sortTestimonials(items: Testimonial[]): Testimonial[] {
  return [...items].sort((a, b) => {
    const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return a.id.localeCompare(b.id);
  });
}

export function getTestimonials(): TestimonialItem[] {
  return sortTestimonials(allTestimonials).map((testimonial) => ({
    id: testimonial.id,
    name: testimonial.name,
    role: testimonial.role,
    context: testimonial.context,
    category: testimonial.category,
    quote: testimonial.quote,
    excerpt: testimonial.excerpt,
    rating: testimonial.rating,
  }));
}
