// =============================================================
// SITE CONTENT
// Everything on the homepage comes from this file.
// Edit here, not in the components.
// =============================================================

export const profile = {
  name: "Rioga Natayudha",
  siteUrl: "https://rioga.vercel.app", // canonical, sitemap and social cards; domain from PORTFOLIO_BRIEF.md
  shortName: "Rioga Natayudha",
  initial: "RN",
  role: "Product Manager and IT Business Analyst",
  location: "Jakarta, Indonesia",
  email: "rioga.work@gmail.com",
  whatsapp: "6285111360711",
  phoneDisplay: "0851-1136-0711",
  linkedin: "https://linkedin.com/in/rioganatayudha",
  cvPath: "/CV-Rioga-Natayudha.pdf", // file: public/CV-Rioga-Natayudha.pdf
  heroPhoto: "/images/rioga.webp",
  cvFileName: "Rioga-Natayudha-CV.pdf",
  positioning: "Product Manager and IT Business Analyst in Jakarta.",
};

export const hero = {
  headline: "I turn paper processes into systems people actually use.",
  subtitle:
    "Product Manager and IT Business Analyst in Jakarta, working with non-technical teams.",
};

export const stats = [
  { value: "5", label: "Systems built", note: "Across 4 projects" },
  { value: "12", label: "People in the largest team I led" },
  { value: "120", label: "Users in field validation" },
];

export const about = {
  heading: "I build systems that survive contact with real users",
  paragraphs: [
    "Most operational systems don't fail because the code is wrong. They fail because the people who were supposed to use them never did. I've spent the last two years building internal systems for organizations where the users aren't technical — ministry staff, accountants, school counselors, QHSE and office staff — and the hardest part has never been the software.",
    "I work across the whole path from problem to adoption: sitting with the people doing the work, mapping how the process actually runs today, translating it into requirements and a backlog, shipping it, then training the people who have to live with it. I've run a 12-person squad delivering two national products in parallel, held the backlog, roadmap and delivery of a school safeguarding platform through field validation with 120 users, and worked with the same oil & gas inspection client across six assignments from July 2024 to January 2026.",
  ],
  facts: [
    {
      label: "Education",
      value:
        "Bachelor of Applied Science (D4), Software Engineering Technology, Universitas Gadjah Mada, November 2026. GPA 3.75/4.00.",
    },
    {
      label: "Certifications",
      value:
        "IBM Product Manager Professional Certificate (July 2026). IBM Generative AI for Product Managers (September 2026).",
    },
    { label: "Based in", value: "Jakarta, Indonesia" },
  ],
};

export const approach = {
  heading: "How I work",
  subtext: "Four steps, and the fourth is the one most projects skip.",
  steps: [
    {
      title: "Discover",
      body: "I sit with the people who do the work, not just the manager who requested the system.",
    },
    {
      title: "Map",
      body: "I document how the process really runs today, every form and handoff, so there is a baseline to improve on.",
    },
    {
      title: "Build",
      body: "I turn the process into requirements, a backlog and a working system, shipped in small pieces in front of real users.",
    },
    {
      title: "Adopt",
      body: "I write the SOPs, train the users, and stay long enough to see whether the new process holds.",
    },
  ],
};

export const portfolioIntro = {
  heading: "Selected work",
  subtext:
    "Four projects across oil & gas inspection, government, education, and professional services — each one a manual process that needed to become something people would use.",
};

// Two readers, two paths: recruiters and freelance clients.
export const paths = {
  hiring: {
    heading: "Hiring for a product or analyst role?",
    body: "My CV lists the projects, roles, education and certifications behind the work on this page.",
  },
  client: {
    heading: "Need a manual process turned into a system?",
    body: "I map how the work runs today, build the system, and train the people who will use it.",
  },
};

export const services = {
  heading: "What I do",
  subtext: "Three things, in the order they usually need doing.",
  items: [
    {
      title: "Business and process analysis",
      body: "How the operation runs today, where it loses time and accuracy, and the process that replaces it. Deliverables: process maps, requirements, functional specifications, SOPs.",
    },
    {
      title: "Product management and delivery",
      body: "Backlogs, user stories with acceptance criteria, sprint plans, and running the delivery. I've led teams of 4, 7 and 12.",
    },
    {
      title: "Digitalization and user enablement",
      body: "Building the system (Laravel, React, MySQL), then the documentation, training and transition path for people who have never worked digitally.",
    },
  ],
};

export const testimonials = {
  heading: "What a client says",
  items: [
    {
      translation:
        "Very satisfied with the work. The new system has helped make our team up to 50% more efficient. There is less manual work, and the data is more accurate. Fast and communicative. Highly recommended.",
      quote:
        "Sangat puas dengan hasil kerjanya. Sistem baru ini membantu meningkatkan efisiensi tim kami hingga 50%. Proses manual berkurang, dan datanya lebih akurat. Cepat dan komunikatif. Highly recommended.",
      name: "Agung Pramudya",
      role: "Technical Manager, PT Adiwarna Pratama",
    },
  ],
};

export const contact = {
  heading: "Let's talk",
  subtext:
    "Open to full-time roles in product management, business analysis, and ERP implementation, and to freelance projects on internal operational systems. I usually reply within a day.",
  reasons: ["Full-time role", "Freelance project", "Something else"],
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Approach", href: "/#approach" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];
