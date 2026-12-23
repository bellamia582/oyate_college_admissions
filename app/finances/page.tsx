import Link from "next/link";

const COLLEGE_COSTS = [
  {
    title: "Tuition and Fees",
    description: "What you pay for classes and campus services.",
  },
  {
    title: "Housing and Food",
    description: "A dorm or apartment and a meal plan.",
  },
  {
    title: "Books and Supplies",
    description: "Textbooks, a laptop, and course materials.",
  },
  {
    title: "Personal and Travel Expenses",
    description: "Transportation, phone, and everyday costs.",
  },
];

const AID_TYPES = [
  {
    title: "Grants",
    description:
      "Money you don't repay, usually based on financial need. Examples include the federal Pell Grant, state grants, and grants from colleges themselves.",
  },
  {
    title: "Scholarships",
    description:
      "Money you don't repay, awarded for things like academics, talent, community involvement, or background. They come from colleges and from outside organizations.",
  },
  {
    title: "Work-Study",
    description:
      "A program that lets you earn money for college costs through a part-time job, usually on campus.",
  },
  {
    title: "Loans",
    description:
      "Money you borrow and must repay with interest. Federal student loans usually have lower interest rates and more flexible repayment terms than private loans.",
  },
];

const DOCUMENTS_NEEDED = [
  {
    title: "Social Security Numbers",
    description: "For you and for your parents, if they have them.",
  },
  {
    title: "Proof of Citizenship or Eligible Noncitizen Status",
    description:
      "An Alien Registration Number or other documents, if you aren't a U.S. citizen.",
  },
  {
    title: "W-2 Forms and Other Income Records",
    description:
      "Documents showing wages and income, including untaxed income such as child support.",
  },
  {
    title: "Bank Statements and Records of Assets",
    description:
      "Balances in checking and savings accounts, plus investments, businesses, or property other than your home.",
  },
  {
    title: "Federal Tax Returns",
    description:
      "Your family's tax returns from two years before the school year you're applying for. The FAFSA can transfer most of this information directly from the IRS, but keep copies on hand.",
  },
];

const AID_APPLICATIONS = [
  {
    title: "FAFSA",
    description:
      "Free Application for Federal Student Aid is the main form colleges and the government use to decide how much aid you qualify for. It asks about your family's income and assets, and it opens each fall.",
  },
  {
    title: "CSS Profile",
    description:
      "An additional form that some private colleges use to award their own aid.",
  },
  {
    title: "Scholarship Applications",
    description:
      "Separate applications, often with essays, that you submit to each scholarship provider.",
  },
];

export default function FinancesPage() {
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

      {/* Full-bleed color bands — each one's own content is still kept
          to a readable max-width and centered within it. */}

      <section className="flex w-full flex-col items-center gap-4 bg-[#2a99cf] px-6 py-16 text-center sm:px-16">
        <h1 className="text-3xl font-semibold text-white">Finances</h1>
        <p className="max-w-2xl text-lg leading-8 text-white">
          The cost of college goes beyond tuition, and most students don&apos;t
          pay the full listed price. Financial aid covers part of the cost,
          and understanding how it works helps you compare schools and plan
          ahead.
        </p>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          What Paying for College Involves
        </h2>

        <div className="flex w-full max-w-4xl flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-xl font-semibold text-white">
              What College Costs
            </h3>
            <p className="max-w-2xl text-lg leading-8 text-white">
              The Cost of Attendance (COA) is a college&apos;s estimate of the
              total cost of one year. It includes:
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {COLLEGE_COSTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center gap-1 rounded-lg bg-white p-5 text-center"
              >
                <span className="font-semibold text-black">{item.title}</span>
                <span className="text-sm leading-6 text-zinc-600">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white">
            The COA is the &ldquo;sticker price.&rdquo; What you actually pay
            is the net price, which is the COA minus any grants and
            scholarships you receive.
          </p>
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#2a99cf] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          Types of Financial Aid
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {AID_TYPES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-1 rounded-lg bg-white p-5 text-center"
            >
              <span className="font-semibold text-black">{item.title}</span>
              <span className="text-sm leading-6 text-zinc-600">
                {item.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          How to Apply for Aid
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {AID_APPLICATIONS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-1 rounded-lg bg-white p-5 text-center"
            >
              <span className="font-semibold text-black">{item.title}</span>
              <span className="text-sm leading-6 text-zinc-600">
                {item.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#2a99cf] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">Documents Needed</h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {DOCUMENTS_NEEDED.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-1 rounded-lg bg-white p-5 text-center"
            >
              <span className="font-semibold text-black">{item.title}</span>
              <span className="text-sm leading-6 text-zinc-600">
                {item.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Switched from blue to green here so the alternating pattern
          still holds now that "Documents Needed" (blue) was inserted
          before it. */}
      <section className="flex w-full flex-col items-center gap-4 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">Comparing Offers</h2>
        <p className="max-w-2xl text-lg leading-8 text-white">
          Each college that admits you will send a financial aid offer that
          lists the aid you&apos;re eligible for. Offers can vary widely from
          school to school, so compare them by net price and by how much of
          the aid is loans, not just by the total amount of aid.
        </p>
      </section>
    </>
  );
}
