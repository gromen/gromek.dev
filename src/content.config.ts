import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    descriptionEn: z.string(),
    url: z.string().url(),
    technologies: z.array(z.string()),
    image: z.string().optional(),
    category: z.enum(['independent', 'agency', 'special']),
    featured: z.boolean().default(false),
    wip: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const caseStudiesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    industry: z.string(),
    industryEn: z.string(),
    location: z.string().optional(),
    locationEn: z.string().optional(),
    projectSlug: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    challenge: z.array(z.string()),
    challengeEn: z.array(z.string()),
    solution: z.array(z.string()),
    solutionEn: z.array(z.string()),
    results: z.array(z.string()),
    resultsEn: z.array(z.string()),
    technologies: z.array(z.string()),
    metrics: z
      .array(z.object({ label: z.string(), labelEn: z.string(), value: z.string() }))
      .default([]),
    order: z.number().default(0),
    wip: z.boolean().default(false),
  }),
});

export const collections = {
  projects: projectsCollection,
  caseStudies: caseStudiesCollection,
};
