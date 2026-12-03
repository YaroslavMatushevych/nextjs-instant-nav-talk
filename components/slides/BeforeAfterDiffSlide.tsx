"use client";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

// The two demo routes. Both make the same two API calls: the listing (no cookies, cached) and the
// account call (sends the visitor's cookies, never cached).
const BEFORE = `export default async function Page({ params }) {
  const { id } = await params
  const store = await cookies()   // whole route is dynamic

  const listing = await getListing(id)
  //   API call, force-cache 30 min
  const account = await getAccount(store)
  //   API call WITH cookies, no-store

  return <ListingPage {...{ listing, account }} />
}`;

const AFTER = `// Reads cookies + API call: streams in
<Suspense fallback={<AccountSkeleton />}>
  <Account />
</Suspense>

async function CachedListing({ id }) {
  "use cache" // same API call, cached
  return <ListingView id={id} /> // in the shell
}`;

export default function BeforeAfterDiffSlide() {
  return (
    <SlideLayout>
      <SlideTitle>Before &rarr; After</SlideTitle>
      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0 pt-1">
        <CodeBlock title="Classic: Cache Components off" lang="typescript" compact>{BEFORE}</CodeBlock>
        <CodeBlock title="Instant: Cache Components on" lang="typescript" compact>{AFTER}</CodeBlock>
      </div>
      <p className="text-[13px] text-slate-500 text-center max-w-3xl mx-auto mt-2">
        (Same two API calls in both. Before: one cookies() call makes the whole route dynamic, and the listing is rebuilt
        on every click. After: only the account call, which needs your cookies, is dynamic. The listing is cached and
        sits in the shell. A Suspense alone is just old streaming: the new part is &quot;use cache&quot; plus the shell.)
      </p>
    </SlideLayout>
  );
}
