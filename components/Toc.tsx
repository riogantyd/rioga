'use client';

import { useEffect, useState } from 'react';

// Sticky "On this page" list. The first section inside the reading band near the top is active:
// ink text, weight 500, accent line on the left (toc-item-active in DESIGN.md).
export function Toc({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    // Observer entries only report changes, so keep the full set of sections currently in the band.
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const first = items.find((t) => visible.has(t.id));
        if (first) setActive(first.id);
      },
      { rootMargin: '-80px 0px -70% 0px' },
    );
    items.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="label-upper">On this page</p>
      <ol className="mt-sm space-y-xxs border-l border-hairline-soft">
        {items.map((t) => {
          const on = t.id === active;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                aria-current={on ? 'location' : undefined}
                className={`-ml-px block border-l-2 py-xxs pl-md text-sm transition-colors duration-150 ${
                  on ? 'border-accent font-medium text-ink' : 'border-transparent text-steel hover:text-ink'
                }`}
              >
                {t.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
