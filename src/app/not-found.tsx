import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { ErasmusLogoMark } from '@/components/motion/ux-interactions';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F3] px-4 py-16 text-center">
      <div className="mx-auto max-w-md rounded-[26px] border border-outline bg-neutral p-8 shadow-[0_18px_50px_rgba(23,43,77,0.08)] sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0A3A82] text-white">
          <ErasmusLogoMark className="h-8 w-8 text-white" />
        </div>
        <p className="mt-5 font-mono text-[12px] font-semibold uppercase tracking-widest text-muted">
          404 · Page Not Found
        </p>
        <h1 className="mt-2 font-heading text-[26px] font-bold text-[#172B4D]">
          We couldn’t find that address
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-secondary">
          The page or listing may have been moved, unpublished, or the link may contain a typo.
        </p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-outline bg-white px-5 text-[13.5px] font-semibold text-[#172B4D] hover:border-[#0A3A82]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/accommodation"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FFCC00] px-5 text-[13.5px] font-bold text-[#172B4D] hover:bg-[#ffd633]"
          >
            <Search className="h-4 w-4" />
            Find my home
          </Link>
        </div>
      </div>
    </div>
  );
}
