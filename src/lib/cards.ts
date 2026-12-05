import type { CollectionEntry } from 'astro:content';
import { kindLabel, topicLink } from './labels';

export function cardFromEntry(
  entry: CollectionEntry<'journal'>,
  countries: CollectionEntry<'countries'>[],
) {
  const country = entry.data.country
    ? countries.find((item) => item.id === entry.data.country)
    : undefined;

  return {
    href: `/journey/${entry.id}/`,
    title: entry.data.title,
    summary: entry.data.summary,
    kind: kindLabel(entry.data.kind),
    sample: entry.data.sample,
    date: entry.data.sample ? undefined : entry.data.date,
    topics: entry.data.topics.map((topic) => topicLink(topic)),
    country: country ? { label: country.data.name, href: `/travel/${country.id}/` } : undefined,
  };
}
