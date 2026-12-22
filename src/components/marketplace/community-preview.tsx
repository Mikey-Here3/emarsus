'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Users, X } from 'lucide-react';
import {
  addCommunityPost,
  getCommunityPosts,
  subscribeCommunityPosts,
  type CommunityCategory,
  type CommunityPost,
} from '@/modules/community/sample-posts';
import { useLanguage } from '@/modules/i18n/language-context';

const CATEGORIES: readonly CommunityCategory[] = [
  'Flatmate Search',
  'Room Search',
  'Meet Friends',
  'Student Discussion',
];

/**
 * Section 03 — Student Community Banner matching the client reference image:
 * - Soft sky-blue (#EBF2FB) rounded 3-part card:
 *   Left: Real student group photo + bottom-left "Looking for a buddy? Post here." pill
 *   Center: "Meet your Erasmus people" + ONE deep blue "Join the community →" button
 *   Right: 3 compact live student posts (click to view/connect)
 */
export function CommunityPreview() {
  const { vb } = useLanguage();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [connectSent, setConnectSent] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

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
    <div className="overflow-hidden rounded-[26px] border border-[#D4E2F4] bg-[#EBF2FB] shadow-[0_10px_30px_rgba(10,58,130,0.06)]">
      <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
        {/* Left: Real Student Photo + Interactive "Looking for a buddy? Post here." Pill */}
        <div className="relative lg:col-span-4">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-white shadow-sm">
            <Image
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
              alt="International Erasmus students talking and smiling outdoors"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="absolute bottom-3 left-3 inline-flex items-center gap-2.5 rounded-xl bg-white/95 px-3.5 py-2 text-left shadow-md transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF0F8] text-[#0A3A82]">
                <Users className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] font-bold text-[#172B4D]">
                  Looking for a buddy?
                </span>
                <span className="block text-[11px] text-secondary">{vb.createStudentPost}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Center: Clean Copy + ONE Primary Button (Hick's Law) */}
        <div className="lg:col-span-4">
          <p className="inline-flex rounded-full bg-[#DCE9FA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0A3A82]">
            {vb.navCommunity}
          </p>
          <h2 className="mt-3 font-heading text-[26px] font-bold leading-tight tracking-tight text-[#172B4D] text-balance sm:text-[30px]">
            {vb.heroCommunityCta}
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#3B4C66] text-balance">
            {vb.communityPrompt}
          </p>
          <div className="mt-5">
            <Link
              href="/community"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A3A82] px-5 text-[13.5px] font-semibold text-white transition-all duration-150 hover:bg-[#082d66] active:scale-[0.98]"
            >
              <span>{vb.exploreCommunity}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Compact Live Student Activity Feed (Sample labelled) */}
        <div className="space-y-2.5 lg:col-span-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold text-[#475569]">{vb.samplePostsBadge}</span>
          </div>
          {posts.slice(0, 3).map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => {
                setSelectedPost(post);
                setConnectSent(false);
              }}
              className="flex w-full items-start gap-3 rounded-xl border border-white/80 bg-white/95 p-3 text-left shadow-xs transition-all duration-150 hover:border-[#0A3A82]/35 hover:bg-white cursor-pointer"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A3A82] font-heading text-[12px] font-bold text-white">
                {post.authorInitials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold text-[#172B4D]">
                  {post.authorName}{' '}
                  <span className="font-normal text-muted">· {post.postedAtLabel}</span>
                </p>
                <p className="mt-0.5 truncate text-[12.5px] text-secondary">{post.title}</p>
              </div>
            </button>
          ))}
        </div>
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
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A3A82] font-heading text-[13px] font-bold text-white">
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
                <span>Connection request noted for {selectedPost.authorName}.</span>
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
                  {vb.connectWith} {selectedPost.authorName.split(' ')[0]}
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
                {vb.createStudentPost}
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
                <input
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name (e.g. Sofia M.)"
                  className="h-11 w-full rounded-xl border border-outline bg-canvas px-3 text-[16px] sm:text-[13px]"
                />
                <input
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="University (e.g. UW)"
                  className="h-11 w-full rounded-xl border border-outline bg-canvas px-3 text-[16px] sm:text-[13px]"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CommunityCategory)}
                  className="h-11 w-full rounded-xl border border-outline bg-canvas px-3 text-[16px] sm:text-[13px]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="h-11 w-full rounded-xl border border-outline bg-canvas px-3 text-[16px] sm:text-[13px]"
                />
              </div>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post title"
                className="h-11 w-full rounded-xl border border-outline bg-canvas px-3 text-[16px] sm:text-[13px]"
              />
              <textarea
                required
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Share your arrival month, budget, or flatmate search..."
                className="w-full rounded-xl border border-outline bg-canvas p-3 text-[16px] sm:text-[13px]"
              />
              <div className="flex justify-end gap-2 pt-1">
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
                  {vb.publishPost}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
