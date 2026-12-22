'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, MessageSquarePlus, Search, Users, X } from 'lucide-react';
import { Container } from '@/components/ui/card';
import {
  addCommunityPost,
  getCommunityPosts,
  subscribeCommunityPosts,
  type CommunityCategory,
  type CommunityPost,
} from '@/modules/community/sample-posts';

const CATEGORIES: readonly ('All' | CommunityCategory)[] = [
  'All',
  'Flatmate Search',
  'Room Search',
  'Meet Friends',
  'Student Discussion',
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [activeCategory, setActiveCategory] = useState<'All' | CommunityCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [connectSent, setConnectSent] = useState(false);

  // Create form
  const [authorName, setAuthorName] = useState('');
  const [university, setUniversity] = useState('');
  const [city, setCity] = useState('Warsaw');
  const [category, setCategory] = useState<CommunityCategory>('Flatmate Search');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [postedBanner, setPostedBanner] = useState(false);

  useEffect(() => {
    const sync = () => setPosts(getCommunityPosts());
    sync();
    return subscribeCommunityPosts(sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (q && !`${p.title} ${p.body} ${p.city} ${p.university}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [posts, activeCategory, query]);

  function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!authorName.trim() || !title.trim() || !body.trim()) return;
    addCommunityPost({ authorName, university, city, category, title, body });
    setAuthorName('');
    setUniversity('');
    setTitle('');
    setBody('');
    setPostedBanner(true);
  }

  return (
    <div className="bg-canvas py-12 sm:py-16">
      <Container className="space-y-10">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF0F8] px-3 py-1 text-[12px] font-semibold text-[#003399]">
              <Users className="h-3.5 w-3.5" />
              ErasmusHousing Student Community
            </span>
            <h1 className="mt-3 font-heading text-[34px] font-bold leading-tight text-[#172B4D] sm:text-[44px]">
              Your Erasmus community
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-secondary">
              Looking for a buddy? Post here to find flatmates, search for shared rooms together,
              and meet incoming students in Warsaw.
            </p>
          </div>
          <span className="rounded-full border border-outline bg-white px-3.5 py-1.5 text-[11px] font-medium text-muted">
            Development preview — sample posts are labelled
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Feed */}
          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#003399] text-white'
                      : 'border border-outline bg-white text-on-surface hover:border-[#003399]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search posts by city, university, or topic..."
                className="h-10 w-full rounded-xl border border-outline bg-white pl-10 pr-4 text-[13px]"
              />
            </div>

            <div className="space-y-3.5">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="rounded-2xl border border-outline bg-white p-5 shadow-[0_4px_14px_rgba(23,43,77,0.04)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF0F8] font-heading text-[13px] font-bold text-[#003399]">
                        {post.authorInitials}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
                          <span className="font-semibold text-[#172B4D]">{post.authorName}</span>
                          <span>·</span>
                          <span>{post.university}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {post.city}
                          </span>
                          <span>·</span>
                          <span>{post.postedAtLabel}</span>
                        </div>
                        <h2 className="mt-1.5 font-heading text-[18px] font-semibold text-[#172B4D]">
                          {post.title}
                        </h2>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-secondary">
                          {post.body}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-outline pt-3.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-[#003399]">
                        {post.category}
                      </span>
                      {post.isSample ? (
                        <span className="rounded bg-canvas px-2 py-0.5 text-[10px] text-muted">
                          Sample post
                        </span>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPost(post);
                        setConnectSent(false);
                      }}
                      className="rounded-full bg-[#286C59] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#1f5546] cursor-pointer"
                    >
                      View &amp; Connect →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Create a Student Post Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-outline bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-[19px] font-semibold text-[#172B4D]">
                <MessageSquarePlus className="h-5 w-5 text-[#286C59]" />
                Create a student post
              </h2>
              <p className="mt-1 text-[12px] text-secondary">
                Share your arrival month, flatmate search, or Warsaw questions.
              </p>

              <form onSubmit={handleCreate} className="mt-4 space-y-3">
                <input
                  required
                  value={authorName}
                  onChange={(e) => {
                    setAuthorName(e.target.value);
                    setPostedBanner(false);
                  }}
                  placeholder="Your name (e.g. Sofia M.)"
                  className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                />
                <input
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="Host university (e.g. University of Warsaw)"
                  className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CommunityCategory)}
                    className="h-10 rounded-xl border border-outline bg-canvas px-2.5 text-[12px]"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="h-10 rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                  />
                </div>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Post headline"
                  className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                />
                <textarea
                  required
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-outline bg-canvas p-3 text-[13px]"
                />
                <button
                  type="submit"
                  className="h-10 w-full rounded-xl bg-[#286C59] text-[13px] font-semibold text-white hover:bg-[#1f5546] cursor-pointer"
                >
                  Publish student post
                </button>
                {postedBanner ? (
                  <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#286C59]">
                    <CheckCircle2 className="h-4 w-4" />
                    Post added to the community feed!
                  </p>
                ) : null}
              </form>
            </div>
          </aside>
        </div>

        {/* Connect Modal */}
        {selectedPost ? (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B4D]/45 p-4"
          >
            <div className="w-full max-w-md rounded-2xl border border-outline bg-white p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-heading text-[19px] font-semibold text-[#172B4D]">
                  {selectedPost.title}
                </h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setSelectedPost(null)}
                  className="rounded-full p-1 text-secondary hover:bg-surface cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-1 text-[12px] text-muted">
                Posted by {selectedPost.authorName} · {selectedPost.university}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-secondary">{selectedPost.body}</p>
              {connectSent ? (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-[12px] text-emerald-900">
                  Interest recorded for {selectedPost.authorName}.
                </div>
              ) : (
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="rounded-xl border border-outline px-4 py-2 text-[13px] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => setConnectSent(true)}
                    className="rounded-xl bg-[#286C59] px-5 py-2 text-[13px] font-semibold text-white cursor-pointer"
                  >
                    Connect
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
