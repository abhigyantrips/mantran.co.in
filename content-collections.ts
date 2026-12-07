import { defineCollection, defineConfig } from '@content-collections/core';
import { z } from 'zod';

const galleryPhotoSchema = z.object({
  id: z.string(),
  src: z.string(),
  alt: z.string(),
  title: z.string(),
  caption: z.string(),
  featured: z.boolean().default(false),
  featuredOrder: z.number().optional(),
});

const galleryEvents = defineCollection({
  name: 'galleryEvents',
  directory: 'content/gallery',
  include: '**/*.{yaml,yml}',
  parser: 'yaml',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    dateLabel: z.string().optional(),
    category: z.string(),
    organization: z.string().optional(),
    location: z.string().optional(),
    description: z.string(),
    order: z.number().optional(),
    photos: z.array(galleryPhotoSchema).min(1),
  }),
  transform: (document) => ({
    ...document,
    slug: document._meta.path,
  }),
});

const testimonials = defineCollection({
  name: 'testimonials',
  directory: 'content/testimonials',
  include: '**/*.{yaml,yml}',
  parser: 'yaml',
  schema: z.object({
    name: z.string().default('Anonymous'),
    role: z.string(),
    context: z.string().optional(),
    category: z.string().optional(),
    quote: z.string(),
    excerpt: z.string().optional(),
    rating: z.number().int().min(1).max(5).optional(),
    order: z.number().optional(),
  }),
  transform: (document) => ({
    ...document,
    id: document._meta.path,
  }),
});

export default defineConfig({
  content: [galleryEvents, testimonials],
});
