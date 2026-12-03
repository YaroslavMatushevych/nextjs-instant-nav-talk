"use client";
import SlideLayout, { SlideTitle, Card } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

const CODE = `export default async function Page() {
  // one dynamic read, anywhere in the tree...
  const session = (await cookies()).get("session")

  const task = await getTask(id)
  return <TaskDetail task={task} />
}
// ...makes the ENTIRE route dynamic. No in-between.`;

export default function OldModelSlide() {
  return (
    <SlideLayout>
      <SlideTitle>Old Model: One Route, One Verdict</SlideTitle>
      <div className="flex-1 flex flex-col gap-4 min-h-0 pt-2 max-w-2xl">
        <CodeBlock title="app/tasks/[id]/page.tsx" lang="typescript">{CODE}</CodeBlock>
        <Card accent="#dc2626">
          <p className="text-[15px] text-slate-700 leading-relaxed">
            Every navigation into this route re-runs the whole tree on the server &mdash; even the parts that never change.
          </p>
        </Card>
      </div>
    </SlideLayout>
  );
}
