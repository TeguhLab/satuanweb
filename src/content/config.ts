import { z, defineCollection } from 'astro:content';

// Define the schema for species collection
const speciesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // Scientific name of the species
    title: z.string(),
    // Author citation (e.g., "L.", "Blume", "Jack")
    author: z.string(),
    // Genus name
    genus: z.string(),
    // IUCN Conservation Status
    status_iucn: z.enum([
      'Extinct',
      'Extinct in the Wild',
      'Critically Endangered',
      'Endangered',
      'Vulnerable',
      'Near Threatened',
      'Least Concern',
      'Data Deficient',
      'Not Evaluated'
    ]).default('Not Evaluated'),
    // Geographic distribution (array of regions/countries)
    distribution: z.array(z.string()).default([]),
    // Main image URL or path
    image: z.string().optional(),
    // Common name (if any)
    common_name: z.string().optional(),
    // Publication year
    year_described: z.number().optional(),
    // Habitat information
    habitat: z.string().optional(),
    // Description text
    description: z.string().optional(),
    // Publication date of this entry
    pubDate: z.date().default(() => new Date()),
    // Tags for categorization
    tags: z.array(z.string()).default([]),
  }),
});

// Define the schema for blog posts collection
const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('Anonymous'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

// Export collections
export const collections = {
  'species': speciesCollection,
  'blog': blogCollection,
};
