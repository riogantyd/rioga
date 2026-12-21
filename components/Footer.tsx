import { profile } from '@/data/site';

export function Footer() {
  const links = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp}` },
  ];

  return (
    <footer className="border-t-2 border-ink">
      <div className="container-page flex flex-col gap-lg py-section-sm text-sm text-steel md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-h4 font-bold text-ink">{profile.name}</p>
          <p className="mt-xxs">{profile.positioning}</p>
        </div>
        <div className="md:shrink-0 md:text-right">
          <ul className="flex flex-wrap gap-x-lg gap-y-xs md:justify-end">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center md:min-h-0 underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-xs">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}
