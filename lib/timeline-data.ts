export type TimelineItem = { id: string; label: string };
export type TimelineMonth = { month: string; items: TimelineItem[] };

// Each item has a hand-written, stable id — not a positional index.
// These ids are what gets saved to the database per student, so they
// must stay the same even if an item's wording changes or the list
// gets reordered later; only rename an id if you intend to orphan
// everyone's existing saved progress for that item.
export const TIMELINE_MONTHS: TimelineMonth[] = [
  {
    month: "August",
    items: [
      { id: "aug-common-app-opens", label: "August 1st: Common App Opens" },
      { id: "aug-sat-testing-date", label: "August 22nd: SAT Testing Date" },
      { id: "aug-plan-campus-visits", label: "Plan Campus Visits" },
      { id: "aug-decide-act-sat-none", label: "Decide ACT or SAT or none?" },
      { id: "aug-write-personal-statement", label: "Write Personal Statement" },
      { id: "aug-research-scholarships", label: "Research Scholarships" },
    ],
  },
  {
    month: "September",
    items: [
      { id: "sep-sat-testing-date", label: "September 12th: SAT Testing Date" },
      { id: "sep-act-testing-date", label: "September 19th: ACT Testing Date" },
      { id: "sep-meet-college-counselor", label: "Meet with College Counselor" },
      { id: "sep-attend-campus-tours", label: "Attend Campus Tours" },
      { id: "sep-request-letters-rec", label: "Request Letters of Recommendations" },
      { id: "sep-request-transcripts", label: "Request Official Transcripts" },
      { id: "sep-finalize-personal-statement", label: "Finalize Personal Statement" },
    ],
  },
  {
    month: "October",
    items: [
      { id: "oct-fafsa-opens", label: "October 1st: FAFSA Opens" },
      { id: "oct-css-profile-opens", label: "October 1st: CSS Profile Opens" },
      { id: "oct-sat-testing-date", label: "October 3rd: SAT Testing Date" },
      { id: "oct-act-testing-date", label: "October 17th: ACT Testing Date" },
      { id: "oct-finalize-ed-ea-list", label: "Finalize Early Decision or Early Action College List" },
      { id: "oct-finalize-supplemental-essays", label: "Finalize Supplemental Essays" },
      { id: "oct-ed-ea-deadlines", label: "Deadlines for Early Decision or Early Action Applications" },
    ],
  },
  {
    month: "November",
    items: [
      { id: "nov-submit-fafsa-css-ed-ea", label: "Submit FAFSA & CSS for Early Decision & Early Action Schools" },
      { id: "nov-research-state-grants", label: "Research State-Specific Grants" },
      { id: "nov-finalize-college-list", label: "Finalize College List" },
      { id: "nov-prep-regular-applications", label: "Prep Regular Applications" },
    ],
  },
  {
    month: "December",
    items: [
      { id: "dec-prep-supplementals", label: "Prep Supplementals" },
      { id: "dec-polish-personal-statement", label: "Polish Personal Statement" },
    ],
  },
  {
    month: "January",
    items: [
      { id: "jan-deadline-regular-applications", label: "Deadline for Regular Applications" },
      { id: "jan-submit-css-regular", label: "Submit CSS for Regular Applications" },
    ],
  },
  {
    month: "February",
    items: [
      { id: "feb-submit-fafsa-regular", label: "Submit FAFSA for Regular Applications" },
      { id: "feb-research-more-scholarships", label: "Research More Scholarships" },
    ],
  },
  {
    month: "March",
    items: [
      { id: "mar-decisions-released", label: "Application Decisions Released" },
      { id: "mar-review-financial-aid", label: "Review Financial Aid Packages" },
      { id: "mar-review-state-grant-portal", label: "Review State-Specific Grant Portal" },
    ],
  },
  {
    month: "April",
    items: [
      { id: "apr-visit-accepted-schools", label: "Visit Accepted Schools" },
      { id: "apr-commit-to-school", label: "Commit to School" },
      { id: "apr-send-deposit", label: "Send Deposit" },
    ],
  },
  {
    month: "May",
    items: [
      { id: "may-review-scholarships-aid", label: "Review Scholarships Received and Financial Aid Package" },
      { id: "may-research-loans", label: "Research Loans" },
    ],
  },
  {
    month: "June",
    items: [{ id: "jun-housing-roommates", label: "Housing and Roommates" }],
  },
  { month: "July", items: [] },
];

export const ALL_TIMELINE_ITEM_IDS = new Set(
  TIMELINE_MONTHS.flatMap((m) => m.items.map((item) => item.id))
);
