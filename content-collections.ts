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

export default defineConfig({
  content: [galleryEvents],
});
