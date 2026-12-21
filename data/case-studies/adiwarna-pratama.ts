import type { CaseStudy } from "../caseStudyTypes";

export const adiwarnaPratama: CaseStudy = {
  slug: "adiwarna-pratama",
  category: "Oil & gas inspection \u00b7 Business analysis",
  cardTitle: "Operations System \u2014 PT Adiwarna Pratama",
  title:
    "Nine paper workflows moved into one searchable system, and field forms deliberately left out",
  standfirst:
    "An oil & gas inspection firm ran its operational documents on Word templates, a paper logbook and an archive room. I digitized the nine workflows that were already stable and advised against digitizing field forms and the warehouse yet.",
  description:
    "How I moved nine document workflows at an oil & gas inspection firm off Word and a paper archive, and why I advised against digitizing field forms yet.",
  thumbnail: "/images/work/adiwarna-pratama/quotations.webp",
  thumbnailAlt:
    "Quotations list in the Adiwarna operations system: a searchable table with export buttons. Customer and staff names are masked.",
  card: {
    role: "IT Developer and analyst",
    timeline: "Jul 2024 \u2013 Jan 2026",
    problem:
      "Nine document workflows ran on Word templates, a paper logbook and an archive room.",
    outcome:
      "In daily use by the QHSE team and head office; up to 50% more efficient, according to the client\u2019s Technical Manager.",
  },
  summary: {
    problem:
      "Nine document workflows at an inspection firm of around 40 staff ran on Word templates, a paper logbook and an archive room, so every document was retyped and finding an old one meant a physical search.",
    role: "IT Developer and sole analyst (internship, then freelance), reporting to the Technical Manager.",
    whatIDid:
      "I gathered requirements from the QHSE and operations teams, built the operations system, handled deployment, data migration and workstation setup, and later wrote a data security SOP and seven quality forms.",
    outcome:
      "The system is in daily use by the QHSE team and head office; up to 50% more efficient, according to the client\u2019s Technical Manager.",
    team: "Worked alone; reported to the Technical Manager",
    timeline:
      "Jul 2024 \u2013 Jan 2026 across six engagements, plus SOP work in Oct 2026",
    tools: ["Laravel", "React", "MySQL"],
    status: "In daily use",
  },
  metrics: [
    { value: "9", label: "Document workflows moved off Word and the paper archive" },
    { value: "Up to 50%", label: "More efficient, according to the client\u2019s Technical Manager" },
    { value: "6", label: "Engagements, internship then freelance, Jul 2024 \u2013 Jan 2026" },
  ],
  sections: [
    {
      heading: "Context",
      blocks: [
        {
          type: "p",
          text: "PT Adiwarna Pratama runs non-destructive testing, lifting gear inspection, drill stem inspection, pressure testing and load testing for oil & gas clients. It has around 40 staff, roughly 30 of them in the field. The head office is small, and one person carried most of the operational paperwork.",
        },
        {
          type: "p",
          text: "Every inspection job produces documents: work orders, equipment records, delivery notes, purchase requests. In a business that sells documented verification, those documents are the deliverable, not admin overhead.",
        },
        {
          type: "p",
          text: "I was the only IT person, internal or external, across six engagements. I gathered requirements from the QHSE and operations teams. The Technical Manager held final decision authority: I laid out the trade-offs, he decided, and I built.",
        },
      ],
    },
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "Everything ran through Microsoft Word and a physical archive room. The Technical Manager wrote each document in Word, sent it to the relevant team for confirmation, collected up to two signatures, and filed the printed copy in the archive room. A paper logbook tracked what had been issued.",
        },
        {
          type: "p",
          text: "Four things cost time, and only one of them was the obvious one:",
        },
        {
          type: "ul",
          items: [
            "Creating each document from scratch. A work order meant opening a template, retyping details that already existed elsewhere, and reformatting. This, not error rate, was the biggest drain.",
            "Files lived on one local machine, so retrieving an old document required access to that computer.",
            "Finding a past document meant checking the logbook, then searching the archive, with no way to filter or search by keyword.",
            "Headers and footers differed between document types, so reports built from them took longer to assemble and did not look like they came from one company.",
          ],
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        { type: "h3", text: "Digitize the workflows that were already standardized" },
        {
          type: "p",
          text: "Nine document types already had a settled shape in practice, so those went first. Digitizing a stable process is translation; digitizing an unstable one locks in the mess.",
        },
        { type: "h3", text: "Build the master data before the forms" },
        {
          type: "p",
          text: "Most of the retyping came from information that already existed somewhere: clients, equipment, personnel. Putting it into master data and driving the forms from dropdowns removed the retyping and most of the inconsistency in one move. Input validation caught the rest.",
        },
        {
          type: "placeholder",
          shows: "Master data (customer, employee, equipment records)",
          caption:
            "The customer, employee and equipment records that every document draws from, so a detail is entered once instead of retyped per document. Customer and staff names are masked.",
        },
        { type: "h3", text: "Do not digitize field forms or the warehouse yet" },
        {
          type: "p",
          text: "Partway through, a request came in to digitize the inspector field forms. I recommended against it. The forms had no settled format: inspectors used different layouts, and the content changed from job to job. Software built on that would have hard-coded the inconsistency and needed rework every time a form changed. The bottleneck there was the absence of a procedure, not the absence of software.",
        },
        {
          type: "p",
          text: "The warehouse was the obvious next step, and there I found that user readiness, not software, was what blocked it: the warehouse staff had never used a PC. Hardware was budgeted but not yet in place. I set up a temporary Excel workflow instead and trained the staff on it, as a deliberate step toward a system rather than a compromise.",
        },
        {
          type: "p",
          text: "Both are still open. In both cases the order I would defend is the same: define the procedure, build the habit, then build the system.",
        },
      ],
    },
    {
      heading: "What shipped",
      blocks: [
        {
          type: "p",
          text: "Nine operational documents, each generated from master data, validated on input, and searchable. I handled deployment, migrated the existing data, and set up the workstations alongside the build.",
        },
        {
          type: "image",
          src: "/images/work/adiwarna-pratama/quotations.webp",
          width: 1519,
          height: 1080,
          alt: "The quotations list: a searchable table with reference, date, customer, PIC and subject columns, and export buttons.",
          caption:
            "Every document type gets the same searchable list, which replaced the logbook-then-archive search. Customer and staff names are masked.",
        },
        {
          type: "p",
          text: "A work order now starts from master data: the client, equipment and personnel are picked from lists, and the form checks the input before it is saved.",
        },
        {
          type: "placeholder",
          shows: "Work order form",
          caption:
            "Client, equipment and personnel fields are filled from master data rather than typed by hand. Customer and staff names are masked.",
        },
        {
          type: "p",
          text: "Signatures still happen on paper. What changed is how a work order is created and how it is found later.",
        },
        {
          type: "flow",
          title: "Work order, before and after",
          lanes: [
            {
              label: "Before",
              steps: [
                { text: "Open the Word template" },
                { text: "Retype client, equipment and personnel details" },
                { text: "Collect signatures on paper" },
                { text: "File the printed copy in the archive room" },
                { text: "Record it in the paper logbook" },
              ],
              note: "Finding one later: check the logbook, then search the archive.",
            },
            {
              label: "After",
              steps: [
                { text: "Pick client, equipment and personnel from master data", changed: true },
                { text: "Fill a form that validates the input", changed: true },
                { text: "Collect signatures on paper" },
                { text: "Find it later in a searchable list", changed: true },
              ],
              note: "Signatures are unchanged; there is no approval flow yet.",
            },
          ],
          caption:
            "Notice that the signature step is the same in both lanes; the system changed how a work order is created and found, not how it is approved.",
        },
        {
          type: "p",
          text: "Around the documents, I added master data, account management, one document layout, and, in Oct 2026, the paperwork for the accreditation audit.",
        },
        {
          type: "details",
          summary: "Full list of what was built",
          blocks: [
            {
              type: "ul",
              items: [
                "Nine document types: quotation, purchase order, work assignment, document transmittal, work order, project equipment, delivery note (Surat Jalan), purchase requisition, and material receiving.",
                "Master data: customer, employee and general equipment records, driving every document above.",
                "Management accounts: access control over who can issue and view which documents.",
                "Unified document output: one header and footer standard across all nine document types, replacing layouts that had drifted apart.",
                "A data security SOP and seven quality forms, written in Oct 2026 for the SNI ISO/IEC 17020 accreditation audit.",
                "A temporary Excel workflow for the warehouse, with training for staff who had never used a PC.",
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
          text: "The system is in daily use by the QHSE team and the head office.",
        },
        {
          type: "p",
          text: "The client\u2019s Technical Manager judges that operational work has become up to 50% more efficient since the system went into use. His example is finding a document: it used to mean searching through the files, checking them one by one, and going to the person responsible. That figure is his assessment, not a measurement.",
        },
        {
          type: "quote",
          text: "Very satisfied with the work. The new system has helped make our team up to 50% more efficient. There is less manual work, and the data is more accurate. Fast and communicative.",
          original:
            "Sangat puas dengan hasil kerjanya. Sistem baru ini membantu meningkatkan efisiensi tim kami hingga 50%. Proses manual berkurang, dan datanya lebih akurat. Cepat dan komunikatif.",
          attribution: "Agung Pramudya \u2014 Technical Manager, PT Adiwarna Pratama",
        },
        { type: "h3", text: "What I can\u2019t claim" },
        {
          type: "p",
          text: "Document volume at the company is low, so I have no measured throughput figure of my own; the 50% above is the Technical Manager\u2019s assessment. There is no approval or digital signature flow yet. Field inspectors and warehouse staff are not on the system. Roughly half the company\u2019s document work is still manual, by design rather than oversight.",
        },
      ],
    },
    {
      heading: "What I\u2019d do differently",
      blocks: [
        {
          type: "p",
          text: "I would design the whole flow before writing any code. I worked module by module, taking each document type as it came. It worked, but structural questions surfaced late: how documents relate to each other, which should share numbering, where approval will eventually sit. Deciding the format, data model and process rules up front would have made the build faster and the approval flow an addition rather than a retrofit.",
        },
        {
          type: "p",
          text: "The requests usually arrived as \u201cdigitize this document\u201d. The more useful question was whether the document should stay the way it was. Sometimes it should not, and I changed it; unifying headers and footers was a small example. I would now make that a formal step instead of something that happened along the way.",
        },
      ],
    },
  ],
};
