import { withBase } from './paths';

export const topicLabels = {
  music: 'Music',
  golf: 'Golf',
  'spiritual-life': 'Spiritual life',
  'neat-things': 'Neat things',
  general: 'General',
} as const;

export const kindLabels = {
  journal: 'Journal',
  goal: 'Goal',
  milestone: 'Milestone',
  reflection: 'Reflection',
} as const;

export type Topic = keyof typeof topicLabels;
export type Kind = keyof typeof kindLabels;

const topicHrefs: Record<Topic, string | undefined> = {
  music: '/interests/music/',
  golf: '/interests/golf/',
  'spiritual-life': '/interests/spiritual-life/',
  'neat-things': '/interests/neat-things/',
  general: undefined,
};

export function topicLink(topic: string): { label: string; href?: string } {
  if (topic in topicLabels) {
    const key = topic as Topic;
    const href = topicHrefs[key];
    return { label: topicLabels[key], href: href ? withBase(href) : undefined };
  }
  return { label: topic };
}

export function kindLabel(kind: string): string {
  if (kind in kindLabels) return kindLabels[kind as Kind];
  return kind;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
