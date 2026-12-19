import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    authorsNote: z.string().optional(),
    equalContribution: z.array(z.string()).default([]),
    year: z.number(),
    date: z.string(), // "YYYY-MM", used for ordering
    venue: z.string(),
    venueShort: z.string(),
    venueNote: z.string().optional(),
    type: z.enum(['conference', 'workshop', 'preprint', 'report', 'thesis']),
    topics: z.array(z.string()).default([]),
    selected: z.boolean().default(false),
    note: z.string().optional(),
    summary: z.string().optional(),
    links: z.record(z.string(), z.string()).default({}),
    bibtex: z.string().optional(),
  }),
});

const people = defineCollection({
  loader: file('src/data/people.yaml'),
  schema: z.object({ url: z.string() }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    org: z.string(),
    url: z.string().optional(),
    logo: z.string().optional(),
    location: z.string().optional(),
    current: z.boolean().default(false),
    roles: z.array(
      z.object({
        title: z.string(),
        start: z.string().optional(),
        end: z.string().optional(),
        location: z.string().optional(),
        summary: z.string().optional(),
        highlights: z.array(z.string()).default([]),
      }),
    ),
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.object({
    degree: z.string(),
    school: z.string(),
    logo: z.string().optional(),
    year: z.string().optional(),
    details: z.array(z.string()).default([]),
    advisor: z.string().optional(),
    advisorUrl: z.string().optional(),
    thesis: z.string().optional(),
    thesisUrl: z.string().optional(),
  }),
});

const honours = defineCollection({
  loader: file('src/data/honours.yaml'),
  schema: z.object({
    kind: z.enum(['award', 'patent', 'service']),
    title: z.string(),
    detail: z.string().optional(),
    year: z.string().optional(),
    url: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: file('src/data/research.yaml'),
  schema: z.object({
    title: z.string(),
    topic: z.string().optional(),
    also: z.array(z.string()).default([]),
    body: z.string(),
  }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    name: z.string(),
    area: z.string(),
    description: z.string(),
    repo: z.string().optional(),
    stars: z.number().optional(),
    forks: z.number().optional(),
    docs: z.string().optional(),
    post: z.string().optional(),
    paper: z.string().optional(),
    publication: z.string().optional(),
    highlights: z.array(z.string()).default([]),
  }),
});

const milestones = defineCollection({
  loader: file('src/data/milestones.yaml'),
  schema: z.object({ year: z.string(), text: z.string(), url: z.string().optional() }),
});

const press = defineCollection({
  loader: file('src/data/press.yaml'),
  schema: z.object({
    section: z.enum(['launch', 'coverage', 'talk']),
    date: z.string(), // YYYY-MM-DD
    title: z.string(),
    speed: z.string().optional(),
    source: z.string().optional(),
    note: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

const elsewhere = defineCollection({
  loader: file('src/data/elsewhere.yaml'),
  schema: z.object({
    date: z.string(), // YYYY-MM-DD
    title: z.string(),
    outlet: z.string(),
    note: z.string().optional(),
    url: z.string(),
    publication: z.string().optional(),
  }),
});

export const collections = {
  milestones,
  press,
  elsewhere, writing, publications, people, experience, education, honours, research, projects };
