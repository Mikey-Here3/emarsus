'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, MessageSquarePlus, X } from 'lucide-react';
import {
  addCommunityPost,
  getCommunityPosts,
  subscribeCommunityPosts,
  type CommunityCategory,
  type CommunityPost,
} from '@/modules/community/sample-posts';

const CATEGORIES: readonly CommunityCategory[] = [
  'Flatmate Search',
  'Room Search',
  'Meet Friends',
  'Student Discussion',
];

/**
 * Section 04 — Student Community Preview (Visual Brief Page 5 & Page 8).
 * Connects feed, post creation modal, and post detail/connect modal cleanly.
 */
export function CommunityPreview() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [connectSent, setConnectSent] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  // Create form state
  const [authorName, setAuthorName] = useState('');
  const [university, setUniversity] = useState('');
  const [city, setCity] = useState('Warsaw');
  const [category, setCategory] = useState<CommunityCategory>('Flatmate Search');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    const sync = () => setPosts(getCommunityPosts());
    sync();
    return subscribeCommunityPosts(sync);
  }, []);

  function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!authorName.trim() || !title.trim() || !body.trim()) return;
    addCommunityPost({ authorName, university, city, category, title, body });
    setAuthorName('');
    setUniversity('');
    setTitle('');
    setBody('');
    setCreateOpen(false);
  }

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-[30px] font-bold tracking-tight text-[#172B4D] sm:text-[36px]">
            Your Erasmus community
          </h2>
          <p className="mt-1.5 text-[15px] text-secondary">
            Looking for a buddy? Post here. Find flatmates, search together, and meet Erasmus
            students before arriving.
          </p>
        </div>

        <span className="rounded-full border border-outline bg-canvas px-3 py-1 text-[11px] font-medium text-muted">
          Sample posts (development preview)
        </span>
      </div>

      {/* Latest Activity Feed */}
      <div className="space-y-3">
        {posts.slice(0, 3).map((post) => (
          <div
            key={post.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-outline bg-neutral p-5 shadow-[0_4px_16px_rgba(23,43,77,0.04)] transition-colors hover:border-[#003399]/35 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0F8] font-heading text-[13px] font-bold text-[#003399]">
                {post.authorInitials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
                  <span className="font-semibold text-[#172B4D]">{post.authorName}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-[#003399]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {post.city}
                  </span>
                  <span>·</span>
                  <span>{post.postedAtLabel}</span>
                  {post.isSample ? (
                    <span className="rounded bg-canvas px-1.5 py-0.5 text-[10px] text-muted">
                      Sample
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 font-heading text-[17px] font-semibold text-[#172B4D]">
                  {post.title}
                </h3>
                <p className="mt-0.5 text-[13px] text-secondary">{post.excerpt}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedPost(post);
                setConnectSent(false);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#003399]/25 bg-white px-4 py-2 text-[13px] font-semibold text-[#003399] transition-colors hover:bg-[#003399] hover:text-white sm:self-center cursor-pointer"
            >
              <span>View post</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#286C59] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1f5546] cursor-pointer"
        >
          <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
          <span>Create a student post</span>
        </button>
        <Link
          href="/community"
          className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-outline bg-white px-5 text-[14px] font-semibold text-[#003399] transition-colors hover:border-[#003399]"
        >
          <span>Explore the community</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Post Detail & Connect Modal */}
      {selectedPost ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B4D]/45 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border border-outline bg-neutral p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF0F8] font-heading text-[13px] font-bold text-[#003399]">
                  {selectedPost.authorInitials}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#172B4D]">
                    {selectedPost.authorName}
                  </p>
                  <p className="text-[12px] text-muted">
                    {selectedPost.university} · {selectedPost.city} · {selectedPost.postedAtLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedPost(null)}
                className="rounded-full p-1.5 text-secondary hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="mt-4 font-heading text-[20px] font-semibold text-[#172B4D]">
              {selectedPost.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-secondary">{selectedPost.body}</p>

            {connectSent ? (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-[13px] text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                <span>
                  Connection request noted for {selectedPost.authorName}. Sign in to your Student
                  account once live messaging opens.
                </span>
              </div>
            ) : (
              <div className="mt-6 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="rounded-xl border border-outline px-4 py-2 text-[13px] font-medium text-on-surface cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => setConnectSent(true)}
                  className="rounded-xl bg-[#286C59] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#1f5546] cursor-pointer"
                >
                  Connect with {selectedPost.authorName.split(' ')[0]}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* Create Student Post Modal */}
      {createOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B4D]/45 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border border-outline bg-neutral p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-[20px] font-semibold text-[#172B4D]">
                Create a student post
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setCreateOpen(false)}
                className="rounded-full p-1.5 text-secondary hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-[12px] font-medium text-on-surface">Your name</span>
                  <input
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Sofia M."
                    className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[12px] font-medium text-on-surface">University</span>
                  <input
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="University of Warsaw"
                    className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-[12px] font-medium text-on-surface">Category</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CommunityCategory)}
                    className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-[12px] font-medium text-on-surface">City</span>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[12px] font-medium text-on-surface">Post title</span>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Looking for a flatmate near Metro M1"
                  className="h-10 w-full rounded-xl border border-outline bg-canvas px-3 text-[13px]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[12px] font-medium text-on-surface">Message</span>
                <textarea
                  required
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Share your arrival month, budget, or what kind of flatmate/friends you're looking to meet..."
                  className="w-full rounded-xl border border-outline bg-canvas p-3 text-[13px]"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-xl border border-outline px-4 py-2 text-[13px] font-medium text-on-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#286C59] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#1f5546] cursor-pointer"
                >
                  Publish post
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
