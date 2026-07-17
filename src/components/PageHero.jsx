export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="relative overflow-hidden bg-walrus-mist pt-20 text-walrus-ink">
      <div className="absolute inset-0 fabric-grid opacity-45" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 h-1 w-full bg-walrus-red" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-walrus-red">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          {title}
        </h1>
        {children && <p className="mt-4 max-w-3xl text-base leading-7 text-walrus-charcoal/78 sm:text-lg">{children}</p>}
      </div>
    </section>
  );
}
