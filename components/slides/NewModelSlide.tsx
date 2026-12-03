"use client";
import SlideLayout, { SlideTitle, Card } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

const CODE = `async function ListingShell() {
  "use cache" // price, photos — static
  return <Suspense fallback={<Skeleton />}>
    <Personalization />
  </Suspense>
}
async function Personalization() {
  return <Saved session={(await cookies()).get("session")} />
}`;

export default function NewModelSlide() {
  return (
    <SlideLayout>
      <SlideTitle>New Model: Cache Components</SlideTitle>
      <div className="flex-1 flex flex-col gap-4 min-h-0 pt-2 max-w-2xl">
        <CodeBlock title="listing-shell.tsx" lang="typescript" compact>{CODE}</CodeBlock>
        <Card accent="#7c3aed">
          <p className="text-[15px] text-slate-700 leading-relaxed">
            The shell is cached and prerendered. The cookie read moves into its own component behind Suspense &mdash; granularity moved from the whole route down to this one piece.
          </p>
        </Card>
      </div>
    </SlideLayout>
  );
}
