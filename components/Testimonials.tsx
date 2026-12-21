import { testimonials } from '@/data/site';

// Translation first, the Indonesian original below it.
export function Testimonials() {
  return (
    <section aria-labelledby="testimonial-title" className="container-page pt-section lg:pt-section-lg">
      <h2 id="testimonial-title" className="sr-only">
        {testimonials.heading}
      </h2>
      {testimonials.items.map((t) => (
        <figure key={t.name} className="rounded-lg border border-hairline p-xxl">
          <blockquote>
            <p className="max-w-prose text-lead text-ink">&ldquo;{t.translation}&rdquo;</p>
            <p className="mt-md max-w-prose text-sm text-steel">
              Original, in Indonesian: <span lang="id">&ldquo;{t.quote}&rdquo;</span>
            </p>
          </blockquote>
          <figcaption className="mt-xl text-sm">
            <span className="font-medium text-ink">{t.name}</span>
            <span className="text-steel">, {t.role}</span>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
