export default function InfoCard({ icon: Icon, title, children, tone = 'red' }) {
  const toneClasses = {
    red: 'bg-red-50 text-walrus-red',
    teal: 'bg-teal-50 text-walrus-teal',
    brass: 'bg-amber-50 text-walrus-brass',
    ink: 'bg-zinc-100 text-walrus-ink',
  };

  return (
    <article className="group h-full rounded-lg border border-walrus-ink/10 bg-white p-6 shadow-line transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      {Icon && (
        <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md ${toneClasses[tone]}`}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}
      <h3 className="font-display text-xl font-bold text-walrus-ink">{title}</h3>
      <div className="mt-3 text-sm leading-7 text-walrus-charcoal/78">{children}</div>
    </article>
  );
}
