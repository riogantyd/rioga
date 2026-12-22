// One home-page section: a 2px rule, an h2 title, an optional intro line, then content.
// `soft` sets the section on the surface-soft band with its own padding.
export function Section({
  id,
  title,
  intro,
  soft = false,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  soft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={soft ? 'mt-section-sm bg-surface-soft py-section-sm md:mt-section md:py-section lg:mt-section-lg lg:py-section-lg' : 'pt-section-sm md:pt-section lg:pt-section-lg'}
    >
      <div className="container-page">
        <div className={soft ? '' : 'border-t-2 border-ink pt-xl md:pt-xxl'}>
          <h2 id={`${id}-title`} className="text-h2 text-ink">
            {title}
          </h2>
          {intro && <p className="mt-xs max-w-prose text-md text-slate md:mt-sm md:text-lead">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
