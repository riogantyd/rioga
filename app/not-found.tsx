import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-page py-section-lg">
      <h1 className="text-h1 text-ink">Page not found</h1>
      <p className="mt-md max-w-prose text-lead text-slate">The page may have moved, or the link was mistyped.</p>
      <Link href="/" className="btn-primary mt-xxl">
        Back to the home page
      </Link>
    </section>
  );
}
