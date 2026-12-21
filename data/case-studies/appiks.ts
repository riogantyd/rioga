import type { CaseStudy } from '../caseStudyTypes';

export const appiks: CaseStudy = {
  slug: "appiks",
  category: "School safeguarding research · Product ownership",
  cardTitle: "APPIKS — Safeguarding Platform for Schools",
  title:
    "A daily check-in instead of an incident report: a school safeguarding platform validated with 120 users",
  standfirst:
    "APPIKS gives school counselors an early signal from a daily mood check-in instead of waiting for a student to report. It was validated with 120 users at 6 senior high schools and is not deployed.",
  description:
    "APPIKS, a school safeguarding platform built around a daily mood check-in. Product owner; validated with 120 users at 6 senior high schools, not deployed.",
  thumbnail: "/images/work/appiks/mood-check-in.webp",
  thumbnailAlt:
    "APPIKS mood check-in screen asking how the student feels today, with four emoji choices.",
  card: {
    role: "Product Owner (Freelance)",
    timeline: "Aug – Nov 2025",
    problem:
      "Schools could only respond to violence after a student came forward to report it.",
    outcome:
      "120 users at 6 senior high schools rated it 4.1–4.3 out of 5.0. Validated, not deployed.",
  },
  summary: {
    problem:
      "Schools were required to prevent violence, but they could only respond after a student came forward to report it.",
    role:
      "Product Owner (Freelance): I held the backlog, roadmap, delivery and field validation; the researcher set the product direction.",
    whatIDid:
      "I turned a doctoral researcher\u2019s management model into a backlog and roadmap for six user roles, argued against a threshold rule for flagging students, and ran field validation.",
    outcome:
      "A platform with six user roles and 30+ features, validated with 120 users at 6 senior high schools at 4.1–4.3 out of 5.0, with copyright registered.",
    team: "Working with a four-person team (backend, frontend, UI/UX, scrum master)",
    timeline:
      "Aug – Nov 2025: 2.5 months of building, then field validation and copyright registration",
    tools: [],
    status: "Validated, not deployed",
  },
  metrics: [
    { value: "120", label: "users in field validation at 6 senior high schools" },
    { value: "4.1–4.3", label: "out of 5.0 for satisfaction, usefulness and ease of use" },
    { value: "6", label: "user roles, with student data scoped by role" },
  ],
  sections: [
    {
      heading: "Context",
      blocks: [
        {
          type: "p",
          text: "In 2023 Permendikbudristek 46/2023 required every Indonesian school to prevent and handle violence on its premises and to form a dedicated team, TPPK, to do it. Around 94% of schools formed one within two years.",
        },
        {
          type: "p",
          text: "Arifah Suryaningsih\u2019s doctoral research at Universitas Negeri Yogyakarta found the mandate producing structure without function. TPPK, the student affairs team and the guidance counselors duplicated case records, ran competing interventions and had unclear referral paths, and cases were mediated but never closed. Her research produced a management model, and she hired me as a freelance product owner to build a platform around it.",
        },
        {
          type: "p",
          text: "I held the backlog, roadmap, delivery and field validation; the researcher set the product direction.",
        },
      ],
    },
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "Before APPIKS, a student in trouble had two routes: paper, or being called in to the counselor\u2019s office. Suggestions and concerns moved the same way, on paper or through a WhatsApp group. That left three gaps:",
        },
        {
          type: "ul",
          items: [
            "Reporting requires a decision. A student has to judge that what happened is serious enough, name it, and put their name on it. Most never get that far.",
            "Counselors have no data. Without a report, teachers work from what they happen to notice, and the quietest students are often in the most trouble.",
            "Nothing accumulates. Paper reports don\u2019t form a pattern, so there is no way to see that a student has been struggling for three weeks.",
          ],
        },
        {
          type: "p",
          text: "The mandate said prevent, and the only mechanism available could only react.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        { type: "h3", text: "A daily mood check-in instead of an incident report" },
        {
          type: "p",
          text: "Asking \u201cdid something happen to you?\u201d makes a student classify an experience and disclose it. Asking \u201chow are you feeling today?\u201d costs a tap. Asked every day, it produces a line rather than a point: a month of check-ins can show a student sliding before anything is reported. The trade-off: mood says something is wrong, not what, so the not-okay path always ends with a way to reach a person, and anonymous reporting stays on the roadmap as a complement.",
        },
        {
          type: "image",
          src: "/images/work/appiks/mood-check-in.webp",
          width: 1662,
          height: 1080,
          alt: "APPIKS mood check-in screen asking how the student feels today, with four choices: Gembira, Netral, Sedih and Marah.",
          caption:
            "The whole check-in is one question and four choices (happy, neutral, sad, angry, in the Indonesian interface). Notice there is nothing to classify or name. No student data is shown on this screen.",
        },
        { type: "h3", text: "No threshold: a not-okay answer counts the same day" },
        {
          type: "p",
          text: "The first design counted check-ins per mood. Once a counter passed five, the system classified the student as safe or unsafe, routed them, and reset the counters. I pushed back, and it was the longest conversation we had on the product. A student would have to report feeling sad or angry six separate times before the system treated them as needing anything. A counter confuses frequency with severity. And it made the software the judge of which child was at risk, which is the wrong place for that decision in a tool for minors.",
        },
        {
          type: "flow",
          title: "Rule design, first version and final",
          lanes: [
            {
              label: "First design",
              steps: [
                { text: "Every check-in increments a counter for its mood" },
                { text: "Past five, the system classifies the student as safe or unsafe" },
                { text: "The student is routed and the counters reset to zero" },
              ],
              note: "A counter decides who is at risk.",
            },
            {
              label: "Final design",
              steps: [
                { text: "A not-okay answer is treated as not okay today", changed: true },
                { text: "Every check-in is logged to the mood recap and monthly calendar", changed: true },
                {
                  text: "The student is asked if they are okay now, then whether they want to see a counselor",
                  changed: true,
                },
              ],
              note: "A counselor reads the pattern; the student chooses whether to escalate.",
            },
          ],
          caption:
            "Notice where the decision moved. The first design waited for a count; the final one responds the same day, keeps the record for a counselor to read, and lets the student escalate in steps.",
        },
        {
          type: "p",
          text: "Sending every bad day straight to a counselor would have flooded the counseling team and made students avoid the app, so we kept two ideas in a different form: logging, so the long-term pattern is read by a counselor rather than acted on by a rule, and gates, so the student escalates themselves at their own pace.",
        },
        {
          type: "story",
          label: "Illustrative example in the format I used",
          story:
            "As a student, I want to tell the app how I feel today with one tap, so that I can get support without having to report an incident.",
          criteria: [
            "Four moods are offered: Gembira, Netral, Sedih and Marah.",
            "Choosing Sedih or Marah opens the not-okay path immediately, with no threshold.",
            "At the end the student is asked whether they are okay now, then whether they want to see a counselor.",
            "Every check-in is saved to the mood recap and the monthly calendar.",
            "Homeroom teachers and counselors see their own students\u2019 patterns; the principal sees aggregates only.",
          ],
        },
        { type: "h3", text: "Emotional data stays with the people who act on it" },
        {
          type: "p",
          text: "Who can see a student\u2019s emotional data was a design constraint from the start. Students see their own history. Homeroom teachers and counselors see mood patterns for their own students only. The principal deliberately sees the least detail: aggregate summaries, no individual records. Administrative staff see account data with no mood or counseling content. Emotional records stay with the two people whose job is to act on them.",
        },
        {
          type: "table",
          caption:
            "Who sees what. Notice that the most senior role sees the least detail. A dash means this case study does not describe that access; the sixth role is not described here, so it is left out. Diagram redrawn for this case study.",
          columns: ["Role", "Own history", "Students\u2019 mood patterns", "Aggregate summaries", "Account data"],
          rows: [
            ["Student", "Yes", "—", "—", "—"],
            ["Homeroom teacher", "—", "Own students only", "—", "—"],
            ["Counselor", "—", "Own students only", "—", "—"],
            ["Principal", "—", "No individual records", "Yes", "—"],
            ["Administrative staff", "—", "No mood or counseling content", "—", "Yes"],
          ],
        },
      ],
    },
    {
      heading: "What shipped",
      blocks: [
        {
          type: "p",
          text: "In two and a half months of building, the team delivered a platform with six user roles and 30+ features. After the check-in, a student follows one of two paths, then lands on a student dashboard with a mood recap, educational content, a profile, and notifications for counseling schedules and replies.",
        },
        {
          type: "placeholder",
          shows: "Student page",
          caption:
            "The student dashboard where both paths end. Notice the mood recap sitting next to educational content, profile and notification history. Student data will be masked.",
        },
        {
          type: "p",
          text: "Counselors read their own students\u2019 check-ins as a mood recap and monthly calendar, so a pattern is visible before anything is reported.",
        },
        {
          type: "placeholder",
          shows: "Counselor dashboard",
          caption:
            "The counselor view of their own students\u2019 mood patterns. Student data will be masked.",
        },
        {
          type: "placeholder",
          shows: "Role settings",
          caption:
            "Role settings for the six user roles; compare with the access table above. Account data will be masked.",
        },
        {
          type: "details",
          summary: "The two paths and the design system",
          blocks: [
            {
              type: "ul",
              items: [
                "Safe (Gembira / Netral): interactive game, educational video, the Navigator Masa Depan questionnaire, and a daily surprise quote.",
                "Unsafe (Sedih / Marah): self-help content, the Ekspedisi Penemu questionnaire, anger management material, a daily quote written for a harder day, and Curahan Hati, a channel to write directly to a counselor.",
              ],
            },
            {
              type: "p",
              text: "Design system: indigo as the primary color, Jakarta Sans for legibility across devices, rounded components, an emoji mood palette, and an explicit tone of voice rule: warm, supportive, never judging. For a product that depends on a teenager choosing to open it, this is the adoption mechanism, not decoration.",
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
          text: "We tested with 120 users at 6 senior high schools, using questionnaires, user acceptance testing and direct observation together. Scores landed at 4.1–4.3 out of 5.0 across satisfaction, usefulness and ease of use. I also handled the copyright registration end to end.",
        },
        {
          type: "p",
          text: "What the field changed was mostly interaction detail, found by watching students use it.",
        },
        {
          type: "details",
          summary: "One fix that came from watching students",
          blocks: [
            {
              type: "p",
              text: "The username field on the profile screen checked availability one second after the last keystroke. On paper that is responsive. Watching students use it, it wasn\u2019t: a teenager pausing mid-word, to think or because someone spoke to them, triggered the check on a half-finished name and pushed them forward. The fix was small, three to five seconds, and it only exists because someone was in the room watching.",
            },
          ],
        },
        {
          type: "quote",
          text: "APPIKS (an application for preventing and handling intolerance and violence among students) has become one layer of PPKS services, where technology is the most relevant necessity as a bridge for communication between students and teachers.",
          original:
            "APPIKS (Aplikasi Pencegahan dan Penanganan Intoleransi dan Kekerasan pada Siswa) menjadi satu layer dalam layanan PPKS, di mana teknologi adalah keniscayaan yang paling relevan sebagai jembatan komunikasi antara siswa dengan guru.",
          attribution:
            "Arifah Suryaningsih — education management researcher, Universitas Negeri Yogyakarta; Vice Principal for Curriculum, SMKN 2 Sewon",
        },
        {
          type: "p",
          text: "APPIKS is validated, not deployed; it is not running in school operations. Two things are unfinished: the anonymous incident report channel is designed but not built, and data retention and ownership are being defined before any deployment.",
        },
      ],
    },
    {
      heading: "What I\u2019d do differently",
      blocks: [
        {
          type: "p",
          text: "Requirements came entirely through the researcher. I didn\u2019t run discovery with students or counselors before building; I worked with real users only during testing and field validation, which was validation after the fact.",
        },
        {
          type: "p",
          text: "Next time I\u2019d insist on direct discovery before the first sprint. The researcher knew the domain far better than I did, but she is a researcher and a school leader, not a fifteen-year-old deciding whether to open an app on a bad day. What I learned in testing could have been learned before building, at a fraction of the cost. I\u2019d spend the first week with counselors and students, not to override the research but to have them in the room.",
        },
      ],
    },
  ],
};
