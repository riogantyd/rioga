// One home-page section: an h2 title, an optional intro line, then content.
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
      className={soft ? 'mt-section bg-surface-soft py-section lg:mt-section-lg lg:py-section-lg' : 'pt-section lg:pt-section-lg'}
    >
      <div className="container-page">
        <h2 id={`${id}-title`} className="text-h2 text-ink">
          {title}
        </h2>
        {intro && <p className="mt-sm max-w-prose text-md text-slate">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
