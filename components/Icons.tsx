// The two icons the site uses, drawn at one stroke weight. Decorative: the text beside them carries the meaning.
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'square' as const, 'aria-hidden': true };

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function Plus({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}
