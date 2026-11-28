import Link from "next/link";

const APPLICATION_PARTS = [
  {
    title: "Academic Record",
    description:
      "Your high school transcript, which shows your courses and grades. Colleges look at how well you did and how challenging your classes were.",
  },
  {
    title: "Test Scores",
    description:
      "SAT or ACT results. Some colleges require them, some make them optional, and some don't consider them.",
  },
  {
    title: "Activities List",
    description:
      "How you spend your time outside class, such as clubs, sports, jobs, volunteering, and family responsibilities.",
  },
  {
    title: "Personal Statement",
    description:
      "A roughly 650-word essay about an experience, idea, or part of your identity that matters to you.",
  },
  {
    title: "Supplemental Essays",
    description:
      "Shorter, school-specific essays, often asking why you're interested in that college or what you plan to study.",
  },
  {
    title: "Letters of Recommendation",
    description:
      "Letters from teachers and your school counselor describing your strengths and character.",
  },
  {
    title: "Application Fee",
    description:
      "Usually $50–$90 per school. Fee waivers are available for students who qualify.",
  },
];

export default function CollegeApplicationPage() {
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
        <h1 className="text-3xl font-semibold text-white">
          College Application
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-white">
          The college application process can be scary and intimidating, and
          so we want to be a resource for you, your questions, and your
          planning. Here is everything you need to know about this portion of
          the process.
        </p>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-2xl font-semibold text-white">
            What the College Application Involves
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white">
            A college application is how you show admissions officers who you
            are as a student and as a person. Most applications are
            submitted online through a platform like the Common App, which
            lets you apply to many schools with one form. A complete
            application usually includes:
          </p>
        </div>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {APPLICATION_PARTS.map((part) => (
            <div
              key={part.title}
              className="flex flex-col items-center gap-1 rounded-lg bg-white p-5 text-center"
            >
              <span className="font-semibold text-black">{part.title}</span>
              <span className="text-sm leading-6 text-zinc-600">
                {part.description}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
