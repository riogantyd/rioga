import type { CaseStudy } from '../caseStudyTypes';

export const accountingWorksheet: CaseStudy = {
  slug: "accounting-worksheet",
  category: "Accounting consultancy · Project management",
  cardTitle: "Accounting Worksheet System",
  title: "One query instead of a seven-step lookup repeated for every transaction",
  standfirst:
    "An internal worksheet system for an accounting and finance consultancy, run as a freelance project manager with a fully remote team of seven. Twelve modules were accepted at the client\u2019s UAT.",
  description:
    "Managing a remote team of seven to build 12 accounting modules, accepted at UAT, including one query that replaced a seven-step lookup run per transaction.",
  thumbnail: "/images/work/accounting-worksheet/dashboard.webp",
  thumbnailAlt:
    "Accounting system dashboard with one folder per client project. Client logos are masked.",
  card: {
    role: "Project Manager (Freelance)",
    timeline: "Jan – Jul 2025",
    problem:
      "Consultants traced transactions with a seven-step spreadsheet lookup, repeated for every transaction.",
    outcome:
      "12 modules accepted at the client\u2019s UAT, including journal tracking: one query that lists every transaction in an account.",
  },
  summary: {
    problem:
      "Consultants traced the transactions behind an account with a seven-step spreadsheet lookup that had to be repeated for every transaction.",
    role: "I was the freelance Project Manager, responsible for requirements, backlog, delivery and stakeholder management.",
    whatIDid:
      "I translated the consultants\u2019 accounting workflows into specifications and ran delivery with a fully remote team of seven in two-week sprints.",
    outcome:
      "Twelve modules were accepted at the client\u2019s UAT, including journal tracking, which lists every transaction in an account with one query.",
    team: "7 people, fully remote: system analyst, database engineer, UI/UX, QA, 3 fullstack developers",
    timeline: "Jan – Jul 2025: 7-month engagement, 5 months of delivery",
    tools: ["Jira"],
    status: "Accepted at UAT",
  },
  metrics: [
    { value: "12", label: "modules accepted at the client\u2019s UAT" },
    { value: "7", label: "manual steps, repeated for every transaction" },
    { value: "39", label: "transactions one account can hold" },
  ],
  sections: [
    {
      heading: "Context",
      blocks: [
        {
          type: "p",
          text: "The client is a Jakarta accounting and finance consultancy with about ten consultants, handling bookkeeping and tax work for companies and individuals. Excel was not a stopgap there; it was the working environment. Client books were built, broken down and reconciled in spreadsheets.",
        },
        {
          type: "p",
          text: "The system was internal: a worksheet environment for the consultants themselves, with a path for clients to view their own output later. I was the project manager, not a developer. I ran requirements with the firm\u2019s principal, translated accounting workflows into technical specifications, managed the backlog in Jira, and ran delivery with a seven-person remote team.",
        },
        {
          type: "image",
          src: "/images/work/accounting-worksheet/dashboard.webp",
          width: 975,
          height: 649,
          alt: "The consultant dashboard: a searchable grid of client project folders, with navigation for notifications, profile and access control.",
          caption:
            "The consultant dashboard. Notice that work is organized as one folder per client project. Client logos are masked.",
        },
      ],
    },
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "The clearest example became the centerpiece of the build. To pull the transactions behind a single account, a consultant selected the account, blocked the range, filtered one column, filtered a second column, read off the journal number, searched that journal number in context, and copied the result to a blank sheet to work on.",
        },
        {
          type: "flow",
          title: "Tracing an account\u2019s transactions, before and after",
          lanes: [
            {
              label: "Before",
              steps: [
                { text: "Select the account" },
                { text: "Block the range" },
                { text: "Filter one column" },
                { text: "Filter a second column" },
                { text: "Read off the journal number" },
                { text: "Search that journal number in context" },
                { text: "Copy the result to a blank sheet" },
              ],
              note: "Repeated once per transaction: 39 times for an account with 39 transactions.",
            },
            {
              label: "After",
              steps: [
                { text: "Choose the account" },
                { text: "Journal tracking lists every transaction at once", changed: true },
              ],
              note: "One query for the whole account.",
            },
          ],
          caption:
            "Notice that the whole Before lane produced one transaction and ran again for the next; After covers every transaction in the account in one pass.",
        },
        {
          type: "p",
          text: "Seven steps, and that sequence produced one transaction. An account with 39 transactions meant running it 39 times, for one account, in one client\u2019s books, for one period.",
        },
        {
          type: "p",
          text: "The cost was not difficulty. Every step was easy. The cost was that a long sequence had to be repeated dozens of times with full attention, and attention is what runs out on the thirtieth repetition.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        { type: "h3", text: "Learn the accounting flow before writing any ticket" },
        {
          type: "p",
          text: "I don\u2019t have an accounting background, and the requirements were full of terms I couldn\u2019t parse. Rather than nodding through, I asked the principal to teach me: explain a term, explain it again, and let me repeat it back until it was right. I also sat with how the consultants actually worked. The rule I held myself to was that a requirement does not become a ticket until I understand the flow it belongs to. It cost hours that looked unproductive, and it is still how I work.",
        },
        { type: "h3", text: "Hold the AI-powered search to protect the core" },
        {
          type: "p",
          text: "I rarely refused a request outright; I asked to hold it. An AI-powered search came up early, and I parked it. The project\u2019s whole justification was cutting the repetitive core of the consultants\u2019 day, so anything that didn\u2019t do that could wait until the thing that did was finished.",
        },
        { type: "h3", text: "Run the remote team on cadence, not availability" },
        {
          type: "p",
          text: "This was harder than the engineering. Everyone had other commitments, and finding time when the whole team was free was a constant negotiation. What held it together was a fixed rhythm: two-week sprints, one main meeting a week, two working sessions, and a daily check-in to know where everyone was. After every stakeholder meeting I wrote notes and walked the team through what was needed, so nobody had to be in the room to know what had been decided.",
        },
      ],
    },
    {
      heading: "What shipped",
      blocks: [
        {
          type: "p",
          text: "Twelve modules, from the dashboard and role-based access control through the general ledger and worksheet to the balance sheet and income statement.",
        },
        {
          type: "placeholder",
          shows: "Module list",
          caption: "The module list. Notice that the general ledger, worksheet, journal tracking, balance sheet and income statement are modules of one system.",
        },
        {
          type: "details",
          summary: "Modules and supporting functions",
          blocks: [
            {
              type: "ul",
              items: [
                "Dashboard",
                "Profile",
                "Role-based access control",
                "General ledger",
                "Worksheet",
                "Journal tracking",
                "Breakdown",
                "Adjustment",
                "Balance sheet",
                "Income statement",
                "Supporting management account functions",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Journal tracking was the one that mattered. The seven-step lookup, repeated once per transaction, became one query that shows every transaction behind the account at once. For an account with 39 transactions, that is one query instead of 39 runs of seven. Same output, none of the repetition.",
        },
        {
          type: "placeholder",
          shows: "Journal tracking module",
          caption: "Journal tracking. Notice that choosing one account lists all of its transactions on a single screen. Client names and figures are masked.",
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        {
          type: "p",
          text: "All twelve modules were accepted at the client\u2019s UAT, and journal tracking was the module the principal responded to most strongly.",
        },
        {
          type: "p",
          text: "Training and rollout were outside the project\u2019s scope, so the work ended at acceptance, not at go-live. That is also the limit of what I can claim: I have no usage figures and no measured time savings from after handover. The seven steps and the 39 transactions describe the old process, not a measured result of the new one.",
        },
      ],
    },
    {
      heading: "What I\u2019d do differently",
      blocks: [
        { type: "h3", text: "Close the scope in writing before any code" },
        {
          type: "p",
          text: "Not a discussion and a handshake, but a written definition of what is being built, what is out of scope for this phase, what done means for each module, and how requests arriving mid-project get handled. On this project all of that lived in conversation. Written down, it protects everyone: the client knows what they are getting and when, and the team knows what finished looks like.",
        },
        { type: "h3", text: "Plan training and go-live into the project" },
        {
          type: "p",
          text: "I treated launch as something that happens after delivery ends. I would now put it in the plan from day one, with a date, named users and a training session, because a system only starts returning value on the day someone uses it, and arranging that is part of the job I\u2019m best placed to do.",
        },
        {
          type: "p",
          text: "This is the project I learned the most from, and it showed in what I did next. Later, at an inspection services company, a request came in to digitize a set of field forms that had no standard format. I turned it down and proposed fixing the procedure first.",
        },
      ],
    },
  ],
};
