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

/**
 * Star and fork counts for a GitHub repository, read from the GitHub API at
 * build time. Returns `fallback` when the URL is not a GitHub repository or
 * the API cannot be reached (offline build, rate limit).
 */
export async function getRepoStats(
  repoUrl: string | undefined,
  fallback: { stars?: number; forks?: number } = {},
): Promise<{ stars?: number; forks?: number }> {
  const match = repoUrl?.match(/^https:\/\/github\.com\/([^/]+\/[^/]+?)\/?$/);
  if (!match) return {};
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'site-build' };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`https://api.github.com/repos/${match[1]}`, { headers, signal: AbortSignal.timeout(8000) });
    if (!response.ok) return fallback;
    const data = await response.json();
    return { stars: data.stargazers_count, forks: data.forks_count };
  } catch {
    return fallback;
  }
}

/** "1 star", "218 stars" */
export function plural(count: number, word: string): string {
  return `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`;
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
