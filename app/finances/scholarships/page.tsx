import Link from "next/link";

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "website", label: "Website" },
  { key: "description", label: "Description" },
  { key: "schoolRestriction", label: "School Restriction?" },
  { key: "usCitizen", label: "US Citizen Accepted? (Y/N)" },
  { key: "daca", label: "DACA Status Accepted? (Y/N)" },
  { key: "ssn", label: "Social Security Number Required? (Y/N)" },
  { key: "nysResidency", label: "NYS Residency Required? (Y/N)" },
  { key: "itemsNeeded", label: "Items Needed" },
  { key: "gpa", label: "GPA Requirement? (Y/N)" },
  { key: "essay", label: "Essay? (Y/N)" },
  { key: "dueDates", label: "Due Date(s)" },
  { key: "enrollment", label: "Enrollment Requirements" },
  { key: "other", label: "Other" },
] as const;

type Scholarship = Record<(typeof COLUMNS)[number]["key"], string>;

// For rows still being researched: any column not given is left empty.
function partialRow(
  fields: Pick<Scholarship, "name"> & Partial<Scholarship>,
): Scholarship {
  const row = {} as Scholarship;
  for (const col of COLUMNS) row[col.key] = "";
  return { ...row, ...fields };
}

const SCHOLARSHIPS: Scholarship[] = [
  {
    name: "The Dream",
    website: "https://www.thedream.us/",
    description:
      "This is a private scholarship fund for students attending public institutions.",
    schoolRestriction:
      'You must attend a "partner" school - see the list: https://www.thedream.us/scholarships/national-scholarship/national-partner-colleges-list/',
    usCitizen: "N",
    daca: "Applications are open to first generation immigrant students with or without DACA or TPS who came to the U.S. before the age of 16 and before Nov. 1, 2020.",
    ssn: "N",
    nysResidency: "See partner schools list",
    itemsNeeded:
      "You must be eligible for in-state tuition at the college you wish to attend. You must graduate from a US high school OR earn a HS equivalency.",
    gpa: "2.5",
    essay:
      "See the Application Guide: https://www.thedream.us/wp-content/uploads/2025/10/2026-27-TheDream.US-National-Application-Guide.pdf",
    dueDates: "2/28/26",
    enrollment:
      "Intend to enroll full-time in an associate or bachelor’s degree program at a Partner College in your state in the Fall of 2026 or Spring of 2027 and you must be eligible for in-state tuition at the college you wish to attend.",
    other:
      "Important Dates\n2026-27 National Scholarship Round:\n\nOpens: November 1, 2025\nCloses: February 28, 2026\nNotifications: Late April 2026",
  },
  {
    name: "Hispanic Scholarship Fund (HSF)",
    website: "https://www.hsf.net/",
    description:
      "Open to students of any race who identify as having Hispanic heritage.",
    schoolRestriction: "n/a",
    usCitizen: "Y",
    daca: "Y",
    ssn: "U.S. citizen, permanent legal resident, or DACA",
    nysResidency: "N",
    itemsNeeded:
      "Submit the FAFSA or state-based financial aid forms (if applicable)",
    gpa: "Minimum of 3.0 GPA on a 4.0 scale (or equivalent) for high school students, minimum of 2.5 GPA on a 4.0 scale (or equivalent) for college and graduate students",
    essay: "Y",
    dueDates: "Open in January, close on or about Feb 13, 2026",
    enrollment:
      "Plan to enroll full-time in an accredited, public or not-for-profit, four-year university, or graduate school, in the US",
    other:
      "HSF offers a series of bilingual information sessions for middle and high school students and parents. Register here for the January 24 session: https://hsf.zoom.us/webinar/register/WN_E76vXAucSw2PCWkhjLcSag#/registration",
  },
  {
    name: "UNCF (United Negro College Fund)",
    website: "https://uncf.org/",
    description:
      "Scholarships and job opportunities at HBCUs (Historically Black Colleges and Universities) and other partner colleges. You must check the scholarship database every month for funding opportunities and new due dates. Opportunities for incoming freshman AND students already enrolled.",
    schoolRestriction: "TBD",
    usCitizen: "TBD",
    daca: "TBD",
    ssn: "TBD",
    nysResidency: "TBD",
    itemsNeeded: "TBD",
    gpa: "Sometimes, depending on the scholarship.",
    essay: "TBD",
    dueDates: "TBD",
    enrollment: "TBD",
    other:
      "Current Opportunity due December: Justice Scholarship for College Juniors and Seniors. Students who want to attend law school will get priority: https://opportunities.uncf.org/s/program-landing-page?id=a2iVJ00000enk7VYAQ\n\nUNCF also offers a FREE Community Webinar Series that provides information on scholarship and fellowship opportunities. Sign up here: https://uncf.org/pages/uncf-offers-free-webinars-highlighting-scholarships",
  },
  {
    name: "HESC (Higher Education Services Corporation)",
    website: "https://hesc.ny.gov/",
    description:
      "HESC offers multiple scholarship opportunity programs, including TAP and the Excelsior Scholarship",
    schoolRestriction: "You must be a NY resident and attend school in NY",
    usCitizen: "Y",
    daca: "Y",
    ssn: "N",
    nysResidency: "Y",
    itemsNeeded: "TBD",
    gpa: "Various - some are need-based. Check each opportunity for specifics",
    essay: "TBD",
    dueDates: "TBD",
    enrollment: "TBD",
    other:
      "Here is a list of upcoming virtual information sessions on financial aid in NYS: https://linktr.ee/HESC?utm_source=linktree_profile_share&ltsid=129e6f4c-3edc-4602-aff0-36670f2f2304",
  },
  {
    name: "The Mall at Bay Plaza",
    website: "https://mallatbayplaza.com/scholarship",
    description:
      "Three scholarships will be awarded. Each scholarship awarded will be $3,000 annually (not to exceed $12,000 over four consecutive years).\n\nIT’S AS EASY AS 1, 2, 3!\n\nSee the Criteria and Guidelines below to make sure you qualify\nWrite a one-page essay explaining “Why Entrepreneurship is Important to You”\nSubmit your essay and transcript by April 1, 2025 to Apply@BronxESFC.com",
    schoolRestriction:
      "No, but students should express interest in business or entrepreneurship",
    usCitizen: "Y",
    daca: "Y",
    ssn: "N",
    nysResidency: "Bronx residency required",
    itemsNeeded: "",
    gpa: "3.0",
    essay:
      "Students should submit a transcript and a one-page essay explaining “Why Entrepreneurship is Important to You” to Apply@BronxESFC.com",
    dueDates: "April 1",
    enrollment:
      "Students must be accepted into an accredited, 4-year college or university",
    other:
      "Graduating high school seniors who have been accepted into an accredited four-year college or university with a 3.0 or higher grade-point average. Consideration will be given to academic achievement, financial need, the student’s community service record, and recommendations from teachers, guidance counselors, and/or principals.",
  },
  {
    name: "Stonewall Foundation Scholarships",
    website: "https://www.stonewallfoundation.org/scholarships",
    description:
      "Scholarship availability for current college students (LGBTQ) and HS seniors who identify as Lesbian",
    schoolRestriction: "No",
    usCitizen: "Y",
    daca: "TBD",
    ssn: "TBD",
    nysResidency: "TBD",
    itemsNeeded: "TBD",
    gpa: "TBD",
    essay: "TBD",
    dueDates: "TBD",
    enrollment: "TBD",
    other: "Scholarships for 2026-27 will open in “early 2026”",
  },
  {
    name: "Sallie Mae $2,000 No Essay Scholarship",
    website: "https://www.sallie.com/scholarships/no-essay",
    description:
      "This is a monthly sweepstakes for a $2000 scholarship. You must reapply every month. https://www.sallie.com/scholarships/no-essay",
    schoolRestriction: "US",
    usCitizen: "Y",
    daca: "Legal US Residents only",
    ssn: "Legal US Residents only",
    nysResidency: "N: Legal US Residents only",
    itemsNeeded: "N/A",
    gpa: "N",
    essay: "N",
    dueDates: "1/31/2026 and every month-end thereafter!",
    enrollment:
      "HS Junior or Senior, or enrolled college student in a US accredited institution",
    other: "You can reapply every month",
  },
  {
    name: "Red Thread Foundation for Women",
    website: "https://redthreadwomen.org/about/apply/how-to-apply/",
    description:
      "Applications open Feb. 2 2026. They only review the first 100 applications. Applicants may be from anywhere in the world and first generation college students entering their freshman year.",
    schoolRestriction: "TBD",
    usCitizen: "Any Citizenship/Immigration status accepted",
    daca: "Any Citizenship/Immigration status accepted",
    ssn: "Any Citizenship/Immigration status accepted",
    nysResidency: "Any Citizenship/Immigration status accepted",
    itemsNeeded: "TBD",
    gpa: "TBD",
    essay: "Yes",
    dueDates: "TBD",
    enrollment: "TBD",
    other: "TBD",
  },
  partialRow({
    name: "Jack Kent Cooke Foundation",
    website: "https://www.jkcf.org/our-grants/",
  }),
  partialRow({
    name: "The Christian Connector",
  }),
  partialRow({
    name: "FAFSA (Free Application for Federal Student Aid)",
    website: "https://studentaid.gov/h/apply-for-aid/fafsa",
  }),
  partialRow({
    name: "BIPOC Scholarship - Ackerman Institute for the Family",
    website:
      "https://www.ackerman.org/training/core-curriculum/bipoc-scholarship-application/",
  }),
  partialRow({
    name: "International Student Services Association (ISSA)",
    website:
      "https://internationalstudentsvc.org/college-planning-resources/scholarship-financial-aid-resources/list-of-scholarship/",
  }),
  partialRow({
    name: "Point Foundation",
    website: "https://pointfoundation.org/",
    description: "LGBTQIA",
  }),
  partialRow({
    name: "Hispanic Heritage Foundation (HHF)",
    website: "https://hispanicheritage.org/programs/leadership/",
    description:
      "Gold, Silver, and Bronze recipients are selected in each category and receive a one-time grant to fund their college education or to fund a community service effort that tackles a social issue, and then one national Awardee is selected in each of the categories.",
  }),
  partialRow({
    name: "NYS STEM Incentive Program (HESC)",
    website:
      "https://hesc.ny.gov/find-aid/nys-grants-scholarships/nys-science-technology-engineering-and-mathematics-stem-incentive",
    description:
      "Tuition award for students who graduate in the top 10% of their NYS high school class & pursue a degree in STEM at SUNY or CUNY.",
  }),
  partialRow({
    name: "Chicano Organizing and Research in Education (CORE)",
    website: "https://ca-core.org/scholarship/",
    description:
      "16th Annual Que Llueva Café Scholarship ($1,000)\nDeadline: Friday, March 6, 2026, 11:59pm (Eastern Time)",
  }),
  partialRow({
    name: "Congressional Black Caucus Foundation (CBCF)",
    website: "https://www.cbcfinc.org/programs/scholarships/",
  }),
];

const ADDITIONAL_RESOURCES = [
  {
    title: "Immigrants Rising",
    url: "https://immigrantsrising.org/resource/list-of-scholarships-and-fellowships/",
    description:
      "There is a database of scholarship and fellowship opportunities. You can sort by State (though many are national opportunities) or by Immigration Status.",
  },
  {
    title: "Human Rights Campaign",
    url: "https://www.hrc.org/resources/scholarships",
    description:
      "There is a scholarship search tool. I recommend searching by State.",
  },
  {
    title: "Undocuprofessionals",
    url: "https://www.undocuprofessionals.net/",
    description:
      "Postings for internships and scholarships for the undocumented community.",
  },
  {
    title: "Common App Training Video",
    url: "https://www.youtube.com/watch?v=rM2x2j03haU",
    description:
      "This video provides instructions on how to complete the Common Application.",
  },
];

// Turns any URLs inside a cell's text into clickable links.
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/\S+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-[#2a99cf] underline hover:text-[#1f7aa6]"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function ScholarshipsPage() {
  return (
    <>
      <div className="w-full px-6 pt-16 text-center sm:px-16">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to home
        </Link>
      </div>

      <section className="flex w-full flex-col items-center gap-6 bg-[#2a99cf] px-6 py-16 sm:px-16">
        <h1 className="text-3xl font-semibold text-white">
          Recommended Scholarships
        </h1>

        <div className="w-full max-w-7xl overflow-x-auto rounded-lg bg-white">
          <table className="min-w-max border-collapse text-left text-sm text-zinc-700">
            <thead className="bg-[#71be41] text-white">
              <tr>
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className="w-56 min-w-56 px-4 py-3 align-bottom font-semibold"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SCHOLARSHIPS.map((s) => (
                <tr key={s.name} className="border-t border-zinc-200">
                  {COLUMNS.map((col) => (
                    <td
                      key={col.key}
                      className="w-56 min-w-56 whitespace-pre-line px-4 py-3 align-top leading-6"
                    >
                      <Linkified text={s[col.key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          Additional Resources
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {ADDITIONAL_RESOURCES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-2 rounded-lg bg-white p-5 text-center"
            >
              <span className="font-semibold text-black">{item.title}</span>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-sm text-[#2a99cf] underline hover:text-[#1f7aa6]"
              >
                {item.url}
              </a>
              <span className="text-sm leading-6 text-zinc-600">
                {item.description}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
