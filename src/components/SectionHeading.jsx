export default function SectionHeading({ eyebrow, title, children, align = 'left', inverse = false }) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-extrabold uppercase tracking-[0.22em] ${inverse ? 'text-red-200' : 'text-walrus-red'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-display text-3xl font-extrabold leading-tight sm:text-4xl ${inverse ? 'text-white' : 'text-walrus-ink'}`}>
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-base leading-8 sm:text-lg ${inverse ? 'text-white/70' : 'text-walrus-charcoal/80'}`}>
          {children}
        </p>
      )}
    </div>
  );
}
