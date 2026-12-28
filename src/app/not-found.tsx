import Link from 'next/link';
import { ArrowLeft, Compass, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-16 text-center">
      <div className="mx-auto max-w-md rounded-3xl border border-outline bg-neutral p-8 shadow-[0_18px_50px_rgba(11,15,20,0.06)] sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-obsidian text-white">
          <Compass className="h-6 w-6 text-primary" />
        </div>
        <p className="mt-5 font-mono text-[12px] font-semibold uppercase tracking-widest text-muted">
          404 · Page Not Found
        </p>
        <h1 className="mt-2 font-heading text-[28px] font-semibold text-on-surface">
          We couldn’t find that address
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-secondary">
          The page or listing may have been moved, unpublished, or the link may contain a typo.
        </p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link href="/">
            <Button variant="secondary" className="w-full rounded-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/accommodation">
            <Button className="w-full rounded-full sm:w-auto">
              <Search className="h-4 w-4" />
              Explore Warsaw
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
