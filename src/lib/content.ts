import { getCollection, getEntry } from 'astro:content';

export async function getPublishedJournal() {
  const entries = await getCollection('journal', ({ data }) => data.status === 'published');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPublishedCountries() {
  const entries = await getCollection('countries', ({ data }) => data.status === 'published');
  return entries.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export async function getInterests() {
  const entries = await getCollection('interests');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getHomeProfile() {
  const entry = await getEntry('profile', 'home');
  const name = entry?.data.name;
  const goal = entry?.data.goal;
  if (!entry || !name || !goal) {
    throw new Error('src/content/profile/home.md needs a name and a goal.');
  }
  return { entry, name, goal };
}

export async function getPublicPaths(): Promise<string[]> {
  const [journal, countries, interests] = await Promise.all([
    getPublishedJournal(),
    getPublishedCountries(),
    getInterests(),
  ]);

  return [
    '/',
    '/journey/',
    '/travel/',
    '/interests/',
    '/about/',
    ...interests.map((item) => `/interests/${item.id}/`),
    ...journal.map((item) => `/journey/${item.id}/`),
    ...countries.map((item) => `/travel/${item.id}/`),
  ];
}
