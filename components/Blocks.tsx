import type { Block } from '@/data/caseStudies';

// Case-study body blocks, set in the prose column.
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === 'p') return <p key={i} className="mt-md text-prose text-charcoal">{b.text}</p>;

        if (b.type === 'h3') return <h3 key={i} className="mt-xxl text-h3 text-ink">{b.text}</h3>;

        if (b.type === 'ul')
          return (
            <ul key={i} className="mt-md list-disc space-y-xs pl-xl text-prose text-charcoal marker:text-stone">
              {b.items.map((it, j) => (
                <li key={j}>{it}</li>
              ))}
            </ul>
          );

        if (b.type === 'quote')
          return (
            <figure key={i} className="my-xxl rounded-lg border border-hairline p-xxl">
              <blockquote>
                <p className="text-lead text-ink">&ldquo;{b.text}&rdquo;</p>
                {b.original && (
                  <p className="mt-md text-sm text-steel">
                    Original, in Indonesian: <span lang="id">&ldquo;{b.original}&rdquo;</span>
                  </p>
                )}
              </blockquote>
              <figcaption className="mt-lg text-sm font-medium text-ink">{b.attribution}</figcaption>
            </figure>
          );

        return (
          <figure key={i} className="mt-xxl">
            <div className="overflow-hidden rounded-lg border border-hairline-soft shadow-figure">
              <img src={b.src} alt={b.alt} loading="lazy" className="block h-auto w-full" />
            </div>
            {b.caption && <figcaption className="pt-xs text-caption text-steel">{b.caption}</figcaption>}
          </figure>
        );
      })}
    </>
  );
}
