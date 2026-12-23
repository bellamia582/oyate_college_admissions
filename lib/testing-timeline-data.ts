export type TimelineItem = { id: string; label: string };
export type TimelineMonth = { month: string; items: TimelineItem[] };

// Each item has a hand-written, stable id — not a positional index.
// These ids are what gets saved to the database per student, so they
// must stay the same even if an item's wording changes or the list
// gets reordered later; only rename an id if you intend to orphan
// everyone's existing saved progress for that item.
//
// All ids here are prefixed "test-" so they can never collide with the
// College Application timeline's ids ("aug-", "sep-", etc.) or the
// Finances timeline's ids ("fin-") — all three timelines save their
// checkboxes into the same timeline_progress table, keyed only by
// item_id.
export const TESTING_TIMELINE_MONTHS: TimelineMonth[] = [
  { month: "August", items: [] },
  { month: "September", items: [] },
  { month: "October", items: [] },
  { month: "November", items: [] },
  { month: "December", items: [] },
  {
    month: "January",
    items: [
      {
        id: "test-jan-act-reg-feb27",
        label: "January 22nd: ACT Registration Deadline (for February 27th Test)",
      },
    ],
  },
  {
    month: "February",
    items: [
      {
        id: "test-feb-act-late-reg-feb27",
        label: "February 9th: ACT Late Registration Deadline (for February 27th Test)",
      },
      {
        id: "test-feb-sat-reg-mar6",
        label: "February 19th: SAT Registration Deadline (for March 6th Test)",
      },
      {
        id: "test-feb-sat-late-reg-mar6",
        label: "February 23rd: SAT Late Registration Deadline (for March 6th Test)",
      },
      { id: "test-feb-act-test-date", label: "February 27th: ACT Test Date" },
    ],
  },
  {
    month: "March",
    items: [
      { id: "test-mar-sat-test-date", label: "March 6th: SAT Test Date" },
      {
        id: "test-mar-act-reg-apr10",
        label: "March 5th: ACT Registration Deadline (for April 10th Test)",
      },
      {
        id: "test-mar-act-late-reg-apr10",
        label: "March 23rd: ACT Late Registration Deadline (for April 10th Test)",
      },
    ],
  },
  {
    month: "April",
    items: [
      {
        id: "test-apr-sat-reg-may1",
        label: "April 16th: SAT Registration Deadline (for May 1st Test)",
      },
      {
        id: "test-apr-sat-late-reg-may1",
        label: "April 20th: SAT Late Registration Deadline (for May 1st Test)",
      },
      { id: "test-apr-act-test-date", label: "April 10th: ACT Test Date" },
    ],
  },
  {
    month: "May",
    items: [
      { id: "test-may-sat-test-date", label: "May 1st: SAT Test Date" },
      {
        id: "test-may-act-reg-jun12",
        label: "May 7th: ACT Registration Deadline (for June 12th Test)",
      },
      {
        id: "test-may-sat-reg-jun5",
        label: "May 21st: SAT Registration Deadline (for June 5th Test)",
      },
      {
        id: "test-may-sat-late-reg-jun5",
        label: "May 25th: SAT Late Registration Deadline (for June 5th Test)",
      },
      {
        id: "test-may-act-late-reg-jun12",
        label: "May 25th: ACT Late Registration Deadline (for June 12th Test)",
      },
    ],
  },
  {
    month: "June",
    items: [
      {
        id: "test-jun-act-reg-jul10",
        label: "June 4th: ACT Registration Deadline (for July 10th Test)",
      },
      { id: "test-jun-sat-test-date", label: "June 5th: SAT Test Date" },
      { id: "test-jun-act-test-date", label: "June 12th: ACT Test Date" },
      {
        id: "test-jun-act-late-reg-jul10",
        label: "June 22nd: ACT Late Registration Deadline (for July 10th Test)",
      },
    ],
  },
  {
    month: "July",
    items: [{ id: "test-jul-act-test-date", label: "July 10th: ACT Test Date" }],
  },
];

export const ALL_TESTING_TIMELINE_ITEM_IDS = new Set(
  TESTING_TIMELINE_MONTHS.flatMap((m) => m.items.map((item) => item.id))
);
