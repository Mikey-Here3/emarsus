'use client';

export type CommunityCategory =
  | 'Flatmate Search'
  | 'Room Search'
  | 'Meet Friends'
  | 'Student Discussion';

export interface CommunityPost {
  id: string;
  authorName: string;
  authorInitials: string;
  university: string;
  title: string;
  city: string;
  category: CommunityCategory;
  excerpt: string;
  body: string;
  postedAtLabel: string;
  isSample: boolean;
}

const STORAGE_KEY = 'erasmushousing_community_posts_v1';
const EVENT_NAME = 'erasmushousing:community-updated';

/**
 * Clearly labelled development sample posts (Visual Brief Page 1, Page 2, Page 5).
 */
export const SAMPLE_COMMUNITY_POSTS: readonly CommunityPost[] = [
  {
    id: 'sample-post-1',
    authorName: 'Elena R.',
    authorInitials: 'ER',
    university: 'University of Warsaw (Incoming)',
    title: 'Looking for a flatmate in Warsaw',
    city: 'Warsaw',
    category: 'Flatmate Search',
    excerpt: 'Moving in September — anyone searching together?',
    body: 'Hi everyone! I am arriving in Warsaw for the upcoming semester at University of Warsaw and looking for 1–2 tidy, friendly students to search for a 2- or 3-bedroom apartment in Mokotów or Śródmieście together.',
    postedAtLabel: '2 hours ago',
    isSample: true,
  },
  {
    id: 'sample-post-2',
    authorName: 'Matteo B.',
    authorInitials: 'MB',
    university: 'Warsaw University of Technology',
    title: 'Erasmus friends in Warsaw & weekend trips',
    city: 'Warsaw',
    category: 'Meet Friends',
    excerpt: 'New to the city and would love to meet people.',
    body: 'Just got my acceptance letter and arriving next month! Would love to connect with other exchange students for coffee near Nowy Świat, exploring the city, and planning weekend train trips to Kraków or Gdańsk.',
    postedAtLabel: '5 hours ago',
    isSample: true,
  },
  {
    id: 'sample-post-3',
    authorName: 'Clara M.',
    authorInitials: 'CM',
    university: 'SGH Warsaw School of Economics',
    title: 'Room search near Metro Line M1',
    city: 'Warsaw',
    category: 'Room Search',
    excerpt: 'Looking for an affordable shared room near campus.',
    body: 'Searching for a bright, affordable private or shared room within 15 minutes of SGH / Pole Mokotowskie. Budget around €400–€500/month including bills. Happy to team up with another student!',
    postedAtLabel: 'Yesterday',
    isSample: true,
  },
  {
    id: 'sample-post-4',
    authorName: 'Lukas K.',
    authorInitials: 'LK',
    university: 'Kozminski University',
    title: 'Tips for arriving at Chopin Airport & ZTM student card?',
    city: 'Warsaw',
    category: 'Student Discussion',
    excerpt: 'Sharing what I learned about student transport discounts in Warsaw.',
    body: 'Once you receive your Polish student ID (legitymacja), you get 50% off Warsaw public transport (Metro M1/M2, trams, buses). Happy to answer questions from anyone arriving soon!',
    postedAtLabel: '2 days ago',
    isSample: true,
  },
];

export function getCommunityPosts(): CommunityPost[] {
  if (typeof window === 'undefined') return [...SAMPLE_COMMUNITY_POSTS];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...SAMPLE_COMMUNITY_POSTS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...SAMPLE_COMMUNITY_POSTS];
  } catch {
    return [...SAMPLE_COMMUNITY_POSTS];
  }
}

export function addCommunityPost(input: {
  authorName: string;
  university: string;
  title: string;
  city: string;
  category: CommunityCategory;
  body: string;
}): CommunityPost {
  const parts = input.authorName.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? `${parts[0]![0]}${parts[1]![0]}`.toUpperCase()
      : input.authorName.slice(0, 2).toUpperCase();

  const created: CommunityPost = {
    id: `post-${Date.now()}`,
    authorName: input.authorName.trim(),
    authorInitials: initials || 'ST',
    university: input.university.trim() || 'Exchange Student',
    title: input.title.trim(),
    city: input.city.trim() || 'Warsaw',
    category: input.category,
    excerpt: input.body.trim().slice(0, 110) + (input.body.trim().length > 110 ? '…' : ''),
    body: input.body.trim(),
    postedAtLabel: 'Just now',
    isSample: false,
  };

  const next = [created, ...getCommunityPosts()];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  }
  return created;
}

export function subscribeCommunityPosts(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb();
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener('storage', handler);
  };
}
