// Recording-only harness: the same two routes LiveDemoSlide iframes, full-bleed,
// no deck chrome, so Playwright can record one real synchronized click.
export default function RecordHarnessPage() {
  return (
    <div className="flex w-[1600px] h-[900px] bg-slate-900 gap-1">
      <div className="w-[799px] h-[900px] overflow-hidden rounded-none border-r-2 border-slate-900">
        <iframe src="/demo/classic/for-sale" className="w-full h-full border-0" title="classic" />
      </div>
      <div className="w-[799px] h-[900px] overflow-hidden">
        <iframe src="/demo/instant/for-sale" className="w-full h-full border-0" title="instant" />
      </div>
    </div>
  );
}
