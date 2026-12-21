import type { Block } from '@/data/caseStudyTypes';
import { useId } from 'react';
import { Flow } from './Flow';

// Phone: each row becomes a stacked card of label and value pairs, so nothing scrolls sideways.
// From 768px: a real table; its scroll box is focusable and named by the caption, for keyboard and screen-reader users.
function Table({ b }: { b: Extract<Block, { type: 'table' }> }) {
  const id = useId();
  return (
    <figure className="my-xxl">
      <ul aria-labelledby={id} className="border-b border-ink md:hidden">
        {b.rows.map((r, j) => (
          <li key={j} className="border-t border-ink py-md">
            <p className="text-md font-semibold text-ink">{r[0]}</p>
            <dl className="mt-xs space-y-xxs">
              {b.columns.slice(1).map((c, k) => (
                <div key={c} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-sm text-sm">
                  <dt className="text-steel">{c}</dt>
                  <dd className="text-charcoal">{r[k + 1]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div role="region" tabIndex={0} aria-labelledby={id} className="hidden overflow-x-auto border border-ink md:block">
        <table aria-labelledby={id} className="w-full border-collapse text-left text-sm text-ink">
          <thead className="bg-surface">
            <tr>
              {b.columns.map((c) => (
                <th key={c} scope="col" className="label-upper px-md py-sm font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, j) => (
              <tr key={j} className="border-t border-hairline align-top">
                {r.map((cell, k) =>
                  k === 0 ? (
                    <th key={k} scope="row" className="px-md py-sm font-medium">
                      {cell}
                    </th>
                  ) : (
                    <td key={k} className="px-md py-sm text-charcoal">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption id={id} className="pt-xs text-caption text-steel">
        {b.caption}
      </figcaption>
    </figure>
  );
}

// Case-study body blocks, set in the prose column. One renderer per DESIGN.md case-study component.
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i} className="mt-md text-prose text-charcoal">{b.text}</p>;

          case 'h3':
            return <h3 key={i} className="mt-xxl text-h3 text-ink">{b.text}</h3>;

          case 'ul':
            return (
              <ul key={i} className="mt-md list-disc space-y-xs pl-xl text-prose text-charcoal marker:text-stone">
                {b.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            );

          case 'quote':
            return (
              <figure key={i} className="my-xxl rounded-lg border border-hairline p-xl md:p-xxl">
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

          case 'image':
            return (
              <figure key={i} className="my-xxl">
                <div className="overflow-hidden border border-ink">
                  <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                </div>
                <figcaption className="pt-xs text-caption text-steel">{b.caption}</figcaption>
              </figure>
            );

          case 'placeholder':
            return (
              <figure key={i} className="my-xxl">
                <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-lg border border-hairline bg-surface-soft p-xl text-center">
                  <p className="text-md font-medium text-ink">Screenshot to be added</p>
                  <p className="mt-xxs text-sm text-steel">{b.shows}</p>
                </div>
                <figcaption className="pt-xs text-caption text-steel">{b.caption}</figcaption>
              </figure>
            );

          case 'flow':
            return <Flow key={i} title={b.title} lanes={b.lanes} caption={b.caption} />;

          case 'table':
            return <Table key={i} b={b} />;

          case 'story':
            return (
              <aside key={i} aria-label="User story" className="my-xxl border-2 border-ink p-xl">
                <p className="label-upper">
                  User story <span className="ml-xs">· {b.label}</span>
                </p>
                <p className="mt-sm text-md font-medium text-ink">{b.story}</p>
                <p className="mt-lg text-sm font-medium text-ink">Acceptance criteria</p>
                <ul className="mt-xs list-disc space-y-xxs pl-xl text-md text-charcoal marker:text-stone">
                  {b.criteria.map((c, j) => (
                    <li key={j}>{c}</li>
                  ))}
                </ul>
                {b.done && (
                  <p className="mt-md text-sm text-steel">
                    <span className="font-medium text-ink">Definition of done: </span>
                    {b.done}
                  </p>
                )}
              </aside>
            );

          case 'details':
            return (
              <details key={i} className="group my-xl rounded-md border border-hairline-soft p-lg">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-md font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {b.summary}
                  <span aria-hidden className="ml-auto pl-md text-stone transition-transform duration-150 group-open:rotate-45">+</span>
                </summary>
                <div className="pb-xs">
                  <Blocks blocks={b.blocks} />
                </div>
              </details>
            );
        }
      })}
    </>
  );
}
