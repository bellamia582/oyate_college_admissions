import Link from "next/link";

const EXPERIENCE_TYPES = [
  {
    title: "Jobs",
    description:
      "Part-time or summer work, such as retail, food service, or tutoring. Colleges value paid work, especially if you work to support yourself or your family.",
  },
  {
    title: "Internships",
    description:
      "Short-term roles at a company, nonprofit, or government office where you learn about a field. Many are unpaid or part-time for high school students.",
  },
  {
    title: "Summer Programs",
    description:
      "Academic or career-focused programs run by colleges and organizations. Many free programs exist for students from low-income or first-generation backgrounds.",
  },
  {
    title: "Research",
    description:
      "Working with a teacher, professor, or lab on a research project, often in science or social science.",
  },
  {
    title: "Volunteering",
    description: "Unpaid work for a cause or organization in your community.",
  },
  {
    title: "Certifications and Online Courses",
    description:
      "Credentials in areas like coding, first aid, or design that show a specific skill.",
  },
];

const FINDING_OPPORTUNITIES = [
  {
    title: "Your School Counselor",
    description:
      "Often knows about local programs, internships, and scholarships.",
  },
  {
    title: "Local Organizations",
    description:
      "Libraries, community centers, hospitals, and nonprofits often take student volunteers and interns.",
  },
  {
    title: "Colleges and Universities",
    description: "Many offer free or low-cost summer programs and pre-college courses.",
  },
  {
    title: "Reaching Out Directly",
    description:
      "A short, polite email to a business or professor explaining your interest can lead to an opportunity.",
  },
];

const PROFESSIONAL_SKILLS = [
  {
    title: "Resume",
    description:
      "A one-page summary of your experience, skills, and achievements. Some colleges and scholarships ask for one.",
  },
  {
    title: "Professional Email",
    description: "Use an address based on your name for applications and outreach.",
  },
  {
    title: "Networking",
    description:
      "Building relationships with teachers, mentors, and supervisors who can give advice or write recommendations.",
  },
  {
    title: "Interview Skills",
    description:
      "Practice answering common questions, such as why you're interested in a school or role.",
  },
];

export default function ProfessionalDevelopmentPage() {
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
          Professional Development
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-white">
          Professional development means building skills and experience
          outside the classroom that prepare you for college and a future
          career. Colleges look at how you spend your time beyond school,
          and these experiences can strengthen your activities list, essays,
          and recommendations.
        </p>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          What Professional Development Involves
        </h2>
        <h3 className="text-xl font-semibold text-white">
          Types of Experiences
        </h3>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {EXPERIENCE_TYPES.map((item) => (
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
        <h2 className="text-2xl font-semibold text-white">
          How to Find Opportunities
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {FINDING_OPPORTUNITIES.map((item) => (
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
          Building Your Professional Skills
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {PROFESSIONAL_SKILLS.map((item) => (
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

      <section className="flex w-full flex-col items-center gap-4 bg-[#2a99cf] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          How It Fits Into Your Application
        </h2>
        <p className="max-w-2xl text-lg leading-8 text-white">
          Colleges care more about depth and commitment than the number of
          activities. A long-term job or one meaningful internship often
          stands out more than a long list of short experiences. Describe
          what you did and what you learned in your activities list, and
          consider writing about a meaningful experience in your essays.
        </p>
      </section>
    </>
  );
}
