// Process diagram drawn from case-study text: lanes of steps, left to right on wide screens,
// top to bottom on phones, so the text stays at body size instead of shrinking with an SVG.
// Changed steps get the accent line and an "Changed" label, never colour alone.
export type FlowLane = { label: string; steps: { text: string; changed?: boolean }[]; note?: string };

export function Flow({ title, lanes, caption }: { title: string; lanes: FlowLane[]; caption: string }) {
  return (
    <figure className="mt-xxl">
      <div className="rounded-lg border border-hairline bg-surface-soft p-xl">
        <p className="text-h4 text-ink">{title}</p>
        <div className="mt-lg space-y-xl">
          {lanes.map((lane) => (
            <div key={lane.label}>
              <p className="label-upper">{lane.label}</p>
              <ol className="mt-xs flex flex-col gap-xs md:flex-row md:flex-wrap md:items-stretch">
                {lane.steps.map((s, i) => (
                  <li key={i} className="flex flex-col gap-xs md:flex-row md:items-center">
                    {i > 0 && (
                      <span aria-hidden className="self-center text-stone md:self-auto">
                        <span className="md:hidden">↓</span>
                        <span className="hidden md:inline">→</span>
                      </span>
                    )}
                    <span
                      className={`rounded-md border bg-canvas px-sm py-xs text-sm text-ink ${
                        s.changed ? 'border-accent shadow-[inset_0_-2px_0_var(--color-accent)]' : 'border-hairline'
                      }`}
                    >
                      {s.text}
                      {s.changed && <span className="ml-xs text-label uppercase text-accent-text">Changed</span>}
                    </span>
                  </li>
                ))}
              </ol>
              {lane.note && <p className="mt-xs text-sm text-steel">{lane.note}</p>}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="pt-xs text-caption text-steel">{caption} Diagram redrawn for this case study.</figcaption>
    </figure>
  );
}
