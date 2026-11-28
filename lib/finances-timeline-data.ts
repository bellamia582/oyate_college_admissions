export type TimelineItem = { id: string; label: string };
export type TimelineMonth = { month: string; items: TimelineItem[] };

// Each item has a hand-written, stable id — not a positional index.
// These ids are what gets saved to the database per student, so they
// must stay the same even if an item's wording changes or the list
// gets reordered later; only rename an id if you intend to orphan
// everyone's existing saved progress for that item.
//
// All ids here are prefixed "fin-" so they can never collide with the
// College Application timeline's ids ("aug-", "sep-", etc.) — both
// timelines save their checkboxes into the same timeline_progress
// table, keyed only by item_id.
export const FINANCES_TIMELINE_MONTHS: TimelineMonth[] = [
  { month: "July", items: [
    { id: "fin-dream-act-opens", label: "July 1st: DREAM Act Application Open" },
  ] },
  { month: "August", items: [
    { id: "fin-august-stem-deadline", label: "August 16st: NYS STEM Incentive Program (2027-2028) Deadline" },
    { id: "fin-august-excelsior-deadline", label: "August 31st: Excelsior Scholarship (2026-2027) Deadline" },
    { id: "fin-august-eta-deadline", label: "August 31st: Enhanced Tuition Award (ETA) (2026-2027) Deadline" },
  ] },
  { month: "September", items: [
    { id: "fin-sep-fafsa-opens", label: "September 23st: FAFSA (2027-2028) Open" },
  ] },
  { month: "October", items: [
    { id: "fin-oct-css-opens", label: "October 1st: CSS (2027-2028) Open" },
    { id: "fin-oct-tap-opens", label: "October 1st: Tuition Assistance Program (TAP) (2027-2028) Open" },
    { id: "fin-oct-stem-opens", label: "October 1st: NYS STEM Incentive Program (2027-2028) Open" },
    { id: "fin-oct-fafsa-deadline", label: "Complete FAFSA for Early Decision/Action 1" },
  ] },
  { month: "November", items: [
    { id: "fin-nov-college-deadline", label: "Projected Month of College-Specific Financial-Aid Priority Deadline" },
  ] },
  { month: "December", items: [
    { id: "fin-dec-college-deadline", label: "Projected Month of College-Specific and SUNY Financial-Aid Priority Deadline" },
    { id: "fin-dec-finaid-offer", label: "Projected Month of Financial Aid Offer from Early Decision/Action 1" },
  ] },
  { month: "January", items: [
    { id: "fin-jan-fafsa-deadline", label: "Complete FAFSA for Regular Decision and Early Decision/Action 2" },
    { id: "fin-jan-college-deadline", label: "Projected Month of College-Specific and SUNY Financial-Aid Priority Deadline" },
  ] },
  { month: "February", items: [
    { id: "fin-feb-college-deadline", label: "Projected Month of College-Specific and SUNY Financial-Aid Priority Deadline" },
    { id: "fin-feb-finaid-offer", label: "Projected Month of Financial Aid Offer from Early Decision/Action 2" },
  ] },
  { month: "March", items: [
    { id: "fin-march-finaid-offer", label: "Projected Month of Financial Aid Offer from Regular Decision" },
    { id: "fin-march-cuny-deadline", label: "Projected Month of CUNY Financial-Aid Priority Deadline" },
  ] },
  { month: "April", items: [
    { id: "fin-april-finaid-review", label: "Review Financial Aid Offers" },
    { id: "fin-april-finaid-office", label: "Contact College Financial Aid Office for Questions and Concerns" },
    { id: "fin-april-cuny-deadline", label: "Projected Month of CUNY Financial-Aid Priority Deadline" },
  ] },
  { month: "May", items: [
    { id: "fin-may-excelsior-opens", label: "Projected Month Excelsior Scholarship (2027-2028) Opens" },
    { id: "fin-may-eta-opens", label: "Projected Month Enhanced Tuition Award (ETA) (2027-2028) Opens" },
    { id: "fin-may-cuny-deadline", label: "Projected Month of CUNY Financial-Aid Priority Deadline" },
  ] },
  { month: "June", items: [
    { id: "fin-june-fafsa-deadline", label: "June 30th: FAFSA (2027-2028) Deadline" },
    { id: "fin-june-tap-deadline", label: "June 30th: Tuition Assistance Program (TAP) (2027-2028) Deadline" },

  ] },
];

export const ALL_FINANCES_TIMELINE_ITEM_IDS = new Set(
  FINANCES_TIMELINE_MONTHS.flatMap((m) => m.items.map((item) => item.id))
);
