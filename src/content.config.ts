import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const s = z.string();
const link = z.object({ label: s, url: s });

// Every fact here comes from build.py, the previous version of the site.
const site = defineCollection({
  loader: file('src/content/site.json'),
  schema: z.object({
    id: z.enum(['en', 'es']),
    title: s, desc: s, h1: s, sub: s, mail: s, getcv: s, cv: s, skip: s, role: s,
    cases: z.array(z.object({ id: s, title: s, text: s, role: s, facts: z.array(s), links: z.array(link) })),
    chart: z.object({ title: s, rows: z.array(z.object({ name: s, value: z.number() })), note: s }),
    alt: z.record(s, s),
    venturesTitle: s, ventures: z.array(z.object({ name: s, text: s, role: s })),
    moreTitle: s, projects: z.array(z.object({ name: s, text: s, stack: s, url: s, label: s })),
    servicesTitle: s, services: z.array(z.object({ name: s, text: s })), how: s,
    expTitle: s, jobs: z.array(z.object({ role: s, org: s, dates: s, text: s })),
    eduTitle: s, edus: z.array(z.object({ name: s, org: s, when: s })),
    awardsTitle: s, awards: z.array(s),
    contactTitle: s, contactText: s,
  }),
});

export const collections = { site };
