// Case-study template (PORTFOLIO_BRIEF.md section 6, DESIGN.md "Case-study blocks").
// Every case study uses the same shape; the page renders it in this order:
// header (category, title, standfirst) -> summary box -> three metrics -> sections.

export type FlowLane = {
  label: string; // e.g. "Before" / "After", or a squad name
  steps: { text: string; changed?: boolean }[]; // changed: the step the system changed (accent mark)
  note?: string; // one short line under the lane
};

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  // Quote: English text first; `original` holds the Indonesian original when translated.
  | { type: 'quote'; text: string; original?: string; attribution: string }
  // Real screenshot. Caption says what to notice and notes masking.
  | { type: 'image'; src: string; width: number; height: number; alt: string; caption: string }
  // Screenshot not supplied yet: renders "Screenshot to be added".
  | { type: 'placeholder'; shows: string; caption: string }
  // Diagram redrawn from the case-study text (the caption gets "Diagram redrawn for this case study." appended).
  | { type: 'flow'; title: string; lanes: FlowLane[]; caption: string }
  | { type: 'table'; caption: string; columns: string[]; rows: string[][] }
  // Illustrative user story, only after Rioga approves the draft.
  | { type: 'story'; label: string; story: string; criteria: string[]; done?: string }
  // Long material (full feature lists etc.) folded into a native <details>.
  | { type: 'details'; summary: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  category: string; // label-upper above the title, e.g. "Oil & gas inspection · Business analysis"
  cardTitle: string; // project name on cards (from 640px) and on the project page
  shortName: string; // name on the compact phone tile
  title: string; // states the outcome or the decision, not just the client name
  standfirst: string; // one or two sentences under the title
  description: string; // meta description, at most 160 characters
  thumbnail: string; // home card image
  thumbnailAlt: string;
  card: { role: string; timeline: string; problem: string; outcome: string };
  summary: {
    problem: string; // one sentence
    role: string; // one sentence
    whatIDid: string; // one sentence
    outcome: string; // one sentence
    team: string;
    timeline: string;
    tools: string[]; // rendered as tag chips; may be empty
    status: string; // rendered as a status chip, wording from brief section 3
  };
  metrics: { value: string; label: string }[]; // exactly three
  sections: { heading: string; blocks: Block[] }[];
};
