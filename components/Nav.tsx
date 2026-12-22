'use client';

import Link from 'next/link';
import { useState } from 'react';
import { nav, profile } from '@/data/site';

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-canvas">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="inline-flex min-h-[44px] items-center md:min-h-0 font-display text-[18px] tracking-[-0.01em] text-ink">
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-xl md:flex">
          {nav.map((item) => (
            <Link key={item.label} href={item.href} className="border-b-[3px] border-transparent py-xxs text-sm font-semibold text-ink transition-colors duration-150 hover:border-accent">
              {item.label}
            </Link>
          ))}
          <a href={profile.cvPath} download={profile.cvFileName} className="btn-primary">
            Download CV
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center border-2 border-ink text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-hairline md:hidden">
          <div className="container-page flex flex-col py-xs">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center border-b border-hairline-soft text-md font-bold uppercase tracking-[0.06em] text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a href={profile.cvPath} download={profile.cvFileName} className="btn-primary my-md">
              Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
