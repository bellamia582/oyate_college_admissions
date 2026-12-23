import Link from "next/link";

export default function ProgramInfoPage() {
  return (
    <main className="flex w-full flex-1 flex-col gap-10 px-6 py-16 sm:px-12">
      <div className="flex max-w-3xl flex-col gap-6">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to home
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Program Info
        </h1>
      </div>

      {/* Each section below is a boxed card at 3/4 page width, alternating
          which side it favors: Our Intention + Application Process sit
          toward the left, Program Overview + Workshops toward the right.
          Boxes alternate brand green/blue, with the headline underlined
          rather than boxed so it still stands out against the color. */}

      <div className="flex w-full justify-start">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#71be41] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Our Intention
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white">
            Oyate&apos;s College Access program is an initiative for high school
            students in New York City, regardless of documentation status or
            socioeconomic standing, looking to take the college route. The
            intention is to support the youth of our city to higher levels of
            education through advice and workshops related to scholarships,
            financial aid and the college application. With Oyate Group
            resources, the program empowers students to take the college
            process in stride.
          </p>
        </section>
      </div>

      <div className="flex w-full justify-end">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#2a99cf] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Program Overview
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white">
            After founding the program in{" "}
            <span className="font-semibold text-white">[year]</span>, the
            College Access Program takes on a cohort of high school students
            and offers a plethora of resources that any participant can tap
            into, including:
          </p>
          <ul className="ml-5 flex max-w-2xl list-disc flex-col gap-2 text-lg leading-8 text-white">
            <li>Scholarship guidance</li>
            <li>Financial aid advising</li>
            <li>College application support</li>
            <li>Workshops throughout the year</li>
          </ul>
        </section>
      </div>

      <div className="flex w-full justify-start">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#71be41] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Application Process
          </h2>
          <span className="w-fit rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-black">
            Coming soon
          </span>
        </section>
      </div>

      <div className="flex w-full justify-end">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#2a99cf] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Workshops
          </h2>
          <span className="w-fit rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-black">
            Coming soon
          </span>
        </section>
      </div>
    </main>
  );
}
