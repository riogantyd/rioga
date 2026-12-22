// Process diagram drawn from case-study text: lanes of steps, left to right on wide screens,
// top to bottom on phones, so the text stays at body size instead of shrinking with an SVG.
// Changed steps get the accent border and a "Changed" label, never colour alone.
import type { FlowLane } from '@/data/caseStudyTypes';
import { Arrow } from './Icons';

export function Flow({ title, lanes, caption }: { title: string; lanes: FlowLane[]; caption: string }) {
  return (
    <figure className="my-xl">
      <div className="border-2 border-hairline-soft bg-surface p-md md:p-xl">
        <p className="text-h4 text-ink">{title}</p>
        <div className="mt-lg space-y-xl">
          {lanes.map((lane) => (
            <div key={lane.label}>
              <p className="label-upper">{lane.label}</p>
              <ol className="mt-xs flex flex-col gap-xs md:flex-row md:flex-wrap md:items-stretch">
                {lane.steps.map((s, i) => (
                  <li key={i} className="flex flex-col gap-xs md:flex-row md:items-center">
                    <span className={`border-2 bg-canvas px-sm py-xs text-sm text-ink ${s.changed ? 'border-accent' : 'border-hairline'}`}>
                      {s.text}
                      {s.changed && (
                        <>
                          {' '}
                          <span className="ml-xxs text-label uppercase text-accent-text">Changed</span>
                        </>
                      )}
                    </span>
                    {/* The arrow trails its step, so a wrapped row starts with a step, not an arrow. */}
                    {i < lane.steps.length - 1 && (
                      <Arrow className="h-4 w-4 rotate-90 self-center text-steel md:rotate-0" />
                    )}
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
