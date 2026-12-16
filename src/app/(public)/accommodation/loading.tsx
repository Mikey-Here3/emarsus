import { Container, Skeleton } from '@/components/ui/card';

export default function AccommodationLoading() {
  return (
    <div className="py-12">
      <Container>
        <Skeleton className="h-10 w-80" />
        <Skeleton className="mt-3 h-5 w-96" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          <Skeleton className="hidden h-[480px] rounded-[24px] lg:block" />
          <div className="grid gap-6 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-[360px] rounded-[24px]" />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
