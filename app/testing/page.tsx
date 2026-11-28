import Link from "next/link";

const MAIN_TESTS = [
  {
    title: "SAT",
    description:
      "A digital test with two sections, Reading and Writing, and Math. It takes about 2 hours and 15 minutes and is scored from 400 to 1600. It's adaptive, which means the difficulty of the second part of each section depends on how you did on the first part.",
  },
  {
    title: "ACT",
    description:
      "Three required sections, English, Math, and Reading, which take about 2 hours. It's scored from 1 to 36. Science and Writing are optional sections and don't count toward your main composite score.",
  },
];

const TESTING_POLICIES = [
  {
    title: "Test-Required",
    description: "You must submit an SAT or ACT score.",
  },
  {
    title: "Test-Optional",
    description:
      "You choose whether to submit scores. If you don't, the college won't count it against you.",
  },
  {
    title: "Test-Blind",
    description: "The college won't look at scores even if you send them.",
  },
];

const SENDING_SCORES = [
  {
    title: "Score Choice",
    description: "You can usually pick which test dates to send.",
  },
  {
    title: "Superscoring",
    description:
      "Some colleges combine your best section scores from different test dates into one higher score.",
  },
  {
    title: "Fee Waivers",
    description:
      "If test fees are a barrier, you may qualify for waivers that cover registration and score reports. Ask your school counselor.",
  },
];

export default function TestingPage() {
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
          Standardized Testing
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-white">
          Many colleges look at SAT or ACT scores along with your grades,
          essays, and activities. Testing policies differ from school to
          school, so knowing your options helps you decide whether to test,
          which test to take, and whether to send your scores.
        </p>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          What Standardized Testing Involves
        </h2>

        <div className="flex w-full max-w-4xl flex-col items-center gap-6">
          <h3 className="text-xl font-semibold text-white">
            The Two Main Tests
          </h3>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {MAIN_TESTS.map((item) => (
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
            Colleges accept both tests equally, so pick the one that suits
            you better. Taking a free practice test of each is the easiest
            way to decide.
          </p>
        </div>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#2a99cf] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          College Testing Policies
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {TESTING_POLICIES.map((item) => (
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
          Policies change often, so check each college&apos;s admissions
          website before you apply.
        </p>
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-[#71be41] px-6 py-16 text-center sm:px-16">
        <h2 className="text-2xl font-semibold text-white">
          Sending Your Scores
        </h2>
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {SENDING_SCORES.map((item) => (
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
          If your scores fall at or above the middle range of a college&apos;s
          admitted students, sending them usually helps. If they fall below
          that range and the college is test-optional, your application may
          be stronger without them.
        </p>
      </section>
    </>
  );
}
