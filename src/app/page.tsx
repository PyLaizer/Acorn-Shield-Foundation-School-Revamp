export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-ivory px-6 py-20 text-center">
      <div className="max-w-2xl rounded-2xl border border-border-subtle bg-white p-10 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-forest-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-forest">
          Stage 1 Foundation Ready
        </span>
        <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          Acorn Shield Foundation School
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-body sm:text-lg">
          Where excellence meets purpose. Safety Care Secured Frameworks for
          Learning — Crèche, Nursery &amp; Primary in Onike, Yaba, Lagos.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
          <div className="rounded-xl border border-border-subtle p-3">
            <div aria-hidden="true" className="h-8 w-full rounded-lg bg-navy" />
            <p className="mt-2 text-xs font-semibold text-navy">Deep Navy</p>
            <p className="text-[11px] text-slate-body">#13294B</p>
          </div>
          <div className="rounded-xl border border-border-subtle p-3">
            <div aria-hidden="true" className="h-8 w-full rounded-lg bg-gold" />
            <p className="mt-2 text-xs font-semibold text-navy">Acorn Gold</p>
            <p className="text-[11px] text-slate-body">#F4B41A</p>
          </div>
          <div className="rounded-xl border border-border-subtle p-3">
            <div aria-hidden="true" className="h-8 w-full rounded-lg bg-forest" />
            <p className="mt-2 text-xs font-semibold text-navy">Forest Green</p>
            <p className="text-[11px] text-slate-body">#2D6A4F</p>
          </div>
          <div className="rounded-xl border border-border-subtle p-3">
            <div aria-hidden="true" className="h-8 w-full rounded-lg border border-border-subtle bg-ivory" />
            <p className="mt-2 text-xs font-semibold text-navy">Warm Ivory</p>
            <p className="text-[11px] text-slate-body">#FAF8F3</p>
          </div>
        </div>
      </div>
    </main>
  );
}
