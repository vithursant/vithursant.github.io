import fs from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Publication = CollectionEntry<'publications'>;
export type Post = CollectionEntry<'writing'>;

/** Publications, newest first. */
export async function getPublications(): Promise<Publication[]> {
  const all = await getCollection('publications');
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('writing', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

type DataCollection = 'experience' | 'education' | 'honours' | 'research' | 'projects' | 'milestones';

/** Entries of a YAML collection, in the order they are written in src/data/<name>.yaml. */
export async function inFileOrder<C extends DataCollection>(name: C): Promise<CollectionEntry<C>[]> {
  const source = fs.readFileSync(`src/data/${name}.yaml`, 'utf8');
  const ids = [...source.matchAll(/^- id:\s*["']?([^"'\n#]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1].trim());
  const all = await getCollection(name);
  return [...all].sort((x, y) => ids.indexOf(x.id) - ids.indexOf(y.id));
}

/** Map of co-author name → profile URL (src/data/people.yaml). */
export async function getPeople(): Promise<Record<string, string>> {
  const people = await getCollection('people');
  return Object.fromEntries(people.map((p) => [p.id, p.data.url]));
}

/** Entries of a dated YAML collection (press, elsewhere), newest first. */
export async function byDate<C extends 'press' | 'elsewhere'>(name: C): Promise<CollectionEntry<C>[]> {
  const all = await getCollection(name);
  return [...all].sort((a, b) => b.data.date.localeCompare(a.data.date));
}

/** "2025-08-05" → "Aug 5" (or "Aug 2025" with `withYear`). */
export function dayLabel(iso: string, withYear = false): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString('en-US', withYear ? { month: 'short', year: 'numeric', timeZone: 'UTC' } : { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function shortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}

export function venueLabel(pub: Publication): string {
  const { type, venue, venueShort, venueNote, year } = pub.data;
  if (type === 'preprint') return `arXiv preprint, ${year}`;
  if (type === 'report' || type === 'thesis') return `${venue}, ${year}`;
  if (type === 'workshop') return `${venue}, ${year}`;
  return `${venue} (${venueShort}${venueNote ? ` ${venueNote}` : ''}), ${year}`;
}
