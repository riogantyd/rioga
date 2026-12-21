import type { CaseStudy } from '../caseStudyTypes';

export const sisterBkdCat: CaseStudy = {
  slug: "sister-bkd-cat",
  category: "Higher education ministry · Product management",
  cardTitle: "SISTER — BKD Dashboard & Computer Assisted Test",
  title: "Teaching Scrum in sprint one so a 12-person team could run two national products",
  standfirst:
    "As the only product manager, I ran a lecturer workload dashboard and an inherited test platform in parallel, with a team mostly new to Scrum. BKD is in use; SISTER-CAT reached staging.",
  description:
    "Sole PM intern on two national products for Ditjen Pendidikan Tinggi: about 400 backlog items in 11 sprints, 12 people. BKD in use; SISTER-CAT reached staging.",
  thumbnail: "/images/work/sister-bkd-cat/bkd-dashboard.webp",
  thumbnailAlt:
    "BKD dashboard view showing lecturer workload reports by province on a map of Indonesia.",
  card: {
    role: "Product Manager (Intern)",
    timeline: "Sep – Dec 2024",
    problem:
      "Ministry staff could not break national lecturer workload data down by region or institution, and a test platform sat unfinished.",
    outcome:
      "About 400 backlog items in 11 sprints with a 12-person team. BKD in use; SISTER-CAT reached staging.",
  },
  summary: {
    problem:
      "Ministry staff could not break national lecturer workload data down by region or institution, and an inherited test platform sat unfinished.",
    role: "Product Manager (Intern) and the only PM across both products, reporting directly to ministry stakeholders.",
    whatIDid:
      "I split 12 people into two squads, wrote user stories with acceptance criteria and a definition of done, and ran every Scrum ceremony for about 400 backlog items in 11 sprints.",
    outcome:
      "The BKD dashboard is in use, and SISTER-CAT reached staging with 4 of its 5 submenus built.",
    team: "12 people: 7 on BKD, 5 on CAT (developers, QA, UI/UX, database engineers)",
    timeline: "Sep – Dec 2024",
    tools: ["Jira", "Notion", "Slack", "Google Meet"],
    status: "BKD in use; SISTER-CAT reached staging",
  },
  metrics: [
    { value: "12", label: "people in two squads, 7 on BKD and 5 on CAT" },
    { value: "~400", label: "backlog items across 11 sprints in Jira" },
    { value: "316", label: "BKD tasks tracked in 25 epics" },
  ],
  sections: [
    {
      heading: "Context",
      blocks: [
        {
          type: "p",
          text: "SISTER is the platform Indonesian higher education runs its lecturer data on. One of its core services, Beban Kerja Dosen (BKD), handles lecturer workload reporting. The client was Ditjen Pendidikan Tinggi at Kemendikbudristek (now Kemdiktisaintek), and I worked there as a Product Manager intern from September to December 2024.",
        },
        {
          type: "p",
          text: "Two products landed on my desk at the same time. The first was a dashboard that would let ministry staff break BKD data down in ways the existing one could not. The second was SISTER-CAT, an internal Computer Assisted Test module for lecturer competency and certification tests, which a previous intern batch had started and left unfinished. The ministry ran those tests manually or on external platforms with no connection to SISTER.",
        },
      ],
    },
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "On BKD, the data existed but could not be interrogated. The existing dashboard only compared figures at an aggregate level: no filtering by year, no geographic distribution, no way to separate academic from vocational institutions, no view of the age profile of the lecturer workforce. Evaluating lecturer performance still took substantial manual effort.",
        },
        {
          type: "p",
          text: "CAT was an inheritance, and a messy one. On code review, the project branch turned out to be six months behind master, which meant complex merge conflicts before any feature work could start. The build did not match the Figma designs, the dashboard had no sidebar, and there were functional bugs.",
        },
        {
          type: "p",
          text: "Then there was the team: twelve people, most of whom had never worked in Scrum. That constraint shaped every other decision.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        { type: "h3", text: "Spend the first sprint teaching Scrum, not shipping" },
        {
          type: "p",
          text: "I could have loaded sprint one with real feature work and let people learn under pressure. Instead I kept the scope light and used the sprint as a live lesson: what a stand-up is for, how the backlog gets prioritized, what a sprint review actually reviews. I ran a knowledge-sharing session on Agile in week two. The team finished more than 70% of the sprint-one backlog, above what I had planned for.",
        },
        {
          type: "flow",
          title: "Sprint timeline, Sep – Dec 2024",
          lanes: [
            {
              label: "BKD squad (7 people)",
              steps: [
                { text: "Sprint 1: Scrum basics, light scope", changed: true },
                { text: "Sprint 2" },
                { text: "Sprint 3" },
                { text: "Sprint 4" },
                { text: "Sprint 5" },
                { text: "Sprint 6" },
                { text: "Sprint 7: production data replaces dummy data" },
              ],
              note: "316 tasks in 25 epics. Final revisions, then handover to stakeholders.",
            },
            {
              label: "CAT squad (5 people)",
              steps: [
                { text: "Code review against the previous batch’s report", changed: true },
                { text: "Stakeholder session on the intended flow", changed: true },
                { text: "Sprint 1" },
                { text: "Sprint 2" },
                { text: "Sprint 3" },
                { text: "Sprint 4" },
              ],
              note: "Roughly 100 backlog items. Reached staging; Sesi Ujian designed, not built.",
            },
          ],
          caption:
            "Notice the marked steps: the first BKD sprint was kept light so the team could learn Scrum, and on CAT, which reached the team mid-development, the user stories were written only after the code review and the stakeholder session. Seven BKD sprints and four CAT sprints make the 11.",
        },
        { type: "h3", text: "Make acceptance criteria and definition of done non-negotiable" },
        {
          type: "p",
          text: "Every user story carried explicit acceptance criteria and a specific definition of done. The point was QA: testers could check a feature against its written requirement instead of going back to developers to ask what it should do.",
        },
        {
          type: "story",
          label: "Illustrative example in the format I used",
          story:
            "As a ministry data officer, I want to filter the BKD reporting map by year and institution type, so that I can compare lecturer workload reporting between academic and vocational institutions in each province.",
          criteria: [
            "The map and totals update to the chosen year and institution type.",
            "Hovering a province shows its name and report count.",
            "The chart downloads as JPG, PNG or PDF.",
          ],
          done: "Passes QA against the acceptance criteria, reviewed in sprint review, merged to staging.",
        },
        { type: "h3", text: "On CAT, stop feature work to rebuild shared understanding" },
        {
          type: "p",
          text: "The inherited codebase did not match its own documentation. Rather than push forward on assumptions, I had the team run a full code review against the previous batch’s final report and catalogue the discrepancies. Then I convened a dedicated session with stakeholders to establish what the intended flow actually was. Only after that did we write the user stories. Starting a sprint on a system nobody fully understood would have produced work that had to be thrown away.",
        },
      ],
    },
    {
      heading: "What shipped",
      blocks: [
        {
          type: "p",
          text: "The BKD dashboard went through 7 sprints, tracked as 316 tasks across 25 epics in Jira. It added five data breakdowns, including institution location by province, lecturer generation, institution type and accreditation grade, with year and institution-type filters, hover detail on charts, and downloads as JPG, PNG or PDF. User acceptance testing ran before rollout, and dummy data was replaced with production data in the final sprint.",
        },
        {
          type: "image",
          src: "/images/work/sister-bkd-cat/bkd-dashboard.webp",
          width: 1054,
          height: 593,
          alt: "BKD reporting tab with a map of Indonesia shaded by province and a hover card on Kalimantan Barat.",
          caption:
            "The province breakdown on the Pelaporan BKD tab: BKD reports by institution location, shaded province by province, with detail on hover. The legend ranges are placeholders (XX – XX), and the hover figure should not be read as a real count.",
        },
        {
          type: "p",
          text: "SISTER-CAT got roughly 100 backlog items across 4 sprints. That is a smaller count than BKD because much of the available time went into recovering the inherited codebase before feature work could begin. Four of its five submenus were built.",
        },
        {
          type: "table",
          caption: "Four of the five CAT submenus were built; the exam session module stopped at design.",
          columns: ["Submenu", "What it does", "State"],
          rows: [
            ["Topik Soal", "Question topic management", "Built"],
            ["Bank Soal", "Central question repository with add, edit, deactivate and attempt-history tracking", "Built"],
            ["Paket Soal", "Question packages assembled by topic, with PDF export that strips answer options and scores", "Built"],
            ["Jenis Ujian", "Exam type classification for competency, certification and selection tests", "Built"],
            ["Sesi Ujian", "Runs a live exam session", "Designed, not built"],
          ],
        },
        {
          type: "details",
          summary: "Full BKD dashboard scope",
          blocks: [
            {
              type: "ul",
              items: [
                "13 tabs covering BKD reporting, special obligations, LKD conclusions, community service, and nine separate research output components",
                "Five data breakdowns: institution location by province, lecturer generation, institution type, accreditation grade, and institution status across 17 LLDIKTI regions",
                "Four core features: hover detail on charts, download as JPG, PNG or PDF, year and institution-type filtering, and search across location and status data",
                "Delivered through 7 sprints, tracked as 316 tasks across 25 epics in Jira",
                "User acceptance testing run before rollout; dummy data replaced with production data in the final sprint",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        {
          type: "p",
          text: "The BKD dashboard is in use, after final revisions and handover to stakeholders. It gives ministry staff the breakdowns the service had been missing: workload reporting by province, by institution type, by accreditation and by lecturer generation. SISTER-CAT reached staging. Across both products the team worked through about 400 backlog items in 11 sprints, and I reported progress directly to ministry stakeholders throughout.",
        },
        {
          type: "p",
          text: "What I did not finish: the CAT exam session module, the piece that actually runs a live exam, was designed but not built. We ran out of time and people. I handed the outstanding Jira stories, tasks and bugs to the next batch with a written recommendation on sequencing.",
        },
      ],
    },
    {
      heading: "What I’d do differently",
      blocks: [
        { type: "h3", text: "Get the team technically ready before sprint one" },
        {
          type: "p",
          text: "Spending sprint one on Scrum was the right call, but it treated the process gap and left the technical gap alone. People were still learning the stack while sprints were running. Onboarding should cover the tools and codebase before the first sprint starts, so the first sprint teaches one thing rather than three.",
        },
        { type: "h3", text: "Escalate blockers faster" },
        {
          type: "p",
          text: "Several times the team absorbed an obstacle for days before it reached the mentor. I would make escalation an explicit, low-friction step rather than something people reach for once they have exhausted themselves.",
        },
        { type: "h3", text: "Plan CAT against the people I actually had" },
        {
          type: "p",
          text: "Running two products with twelve people meant CAT was always the thinner squad, and the exam session module was the predictable casualty. A more honest plan would have cut CAT’s scope at the start to what five people could finish, rather than discovering the limit in the last sprint.",
        },
      ],
    },
  ],
};
