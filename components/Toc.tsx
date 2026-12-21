'use client';

import { useEffect, useState } from 'react';

// Sticky "On this page" list. The section nearest the top of the viewport is marked active:
// ink text, weight 500, accent line on the left (toc-item-active in DESIGN.md).
export function Toc({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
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
