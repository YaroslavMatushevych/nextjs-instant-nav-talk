export default function Header() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)] px-6 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <span className="font-semibold">Listings — Classic + Prefetch</span>
        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-[var(--red)]">
          no cache · prefetch on · still blocks
        </span>
      </div>
    </header>
  );
}
