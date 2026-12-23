import Link from "next/link";

export default function SigningUpPage() {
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
          Signing Up
        </h1>
      </div>

      {/* Same boxed-card pattern as the Program Info page: each section
          is its own rounded card at 3/4 page width, alternating which
          side it favors and alternating brand green/blue, with the
          headline underlined rather than boxed. */}

      <div className="flex w-full justify-start">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#71be41] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            How to Sign Up for the SAT and ACT
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white">
            Most colleges accept either the SAT or the ACT and have no
            preference between them. Many students take a practice test of
            each, then register for the one they score better on. You can
            register for either test online, and the steps are similar.
          </p>
        </section>
      </div>

      <div className="flex w-full justify-end">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#2a99cf] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Before You Register
          </h2>
          <ul className="ml-5 flex max-w-2xl list-disc flex-col gap-2 text-lg leading-8 text-white">
            <li>
              <span className="font-semibold">Choose a test date:</span> pick
              a date at least a few months before your earliest college
              deadline so you have time to retake the test if needed. Most
              students first test in the spring of junior year.
            </li>
            <li>
              <span className="font-semibold">Check the deadlines:</span>{" "}
              each test date has a regular registration deadline and a later
              deadline that costs an extra fee. Registering early also makes
              it more likely you&apos;ll get a nearby test center.
            </li>
            <li>
              <span className="font-semibold">Ask about fee waivers:</span>{" "}
              if your family has limited income, your school counselor can
              give you a fee waiver that covers the registration cost.
            </li>
            <li>
              <span className="font-semibold">
                Ask about school-day testing:
              </span>{" "}
              some high schools and states offer the SAT or ACT during the
              school day for free. Check with your counselor before paying
              to test on a weekend.
            </li>
          </ul>
        </section>
      </div>

      <div className="flex w-full justify-start">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#71be41] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Registering for the SAT
          </h2>
          <ul className="ml-5 flex max-w-2xl list-disc flex-col gap-2 text-lg leading-8 text-white">
            <li>Create a free College Board account at sat.org/register.</li>
            <li>Choose a test date and test center.</li>
            <li>
              Upload a photo of yourself that meets College Board&apos;s
              requirements.
            </li>
            <li>
              Pay the fee or enter your fee waiver code. The fee is $68 for
              2026–27 test dates.
            </li>
          </ul>
          <p className="max-w-2xl text-lg leading-8 text-white">
            The SAT is taken on a computer or tablet using the Bluebook app.
            If you don&apos;t have a device, you can borrow one from College
            Board. If you&apos;ll borrow a testing device from College Board,
            choose a test date at least 30 days away.
          </p>
        </section>
      </div>

      <div className="flex w-full justify-end">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#2a99cf] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            Registering for the ACT
          </h2>
          <ul className="ml-5 flex max-w-2xl list-disc flex-col gap-2 text-lg leading-8 text-white">
            <li>Create a free MyACT account at act.org.</li>
            <li>
              Choose a test date, a test center, and whether you&apos;ll test
              on paper or online.
            </li>
            <li>
              Decide whether to add the optional sections. The ACT has three
              required sections (English, math, and reading) plus two
              optional sections in writing and science. Check whether any of
              your colleges require the optional sections before you skip
              them.
            </li>
            <li>Upload a photo. A registration without a photo can be canceled.</li>
            <li>
              Pay the fee or enter your fee waiver code. The core ACT is $70,
              ACT + Science is $75, and ACT + Writing is $95.
            </li>
          </ul>
        </section>
      </div>

      <div className="flex w-full justify-start">
        <section className="flex w-full flex-col gap-4 rounded-lg bg-[#71be41] p-8 md:w-3/4">
          <h2 className="text-2xl font-semibold text-white underline decoration-2 underline-offset-4">
            After You Register
          </h2>
          <ul className="ml-5 flex max-w-2xl list-disc flex-col gap-2 text-lg leading-8 text-white">
            <li>
              <span className="font-semibold">
                Print or save your admission ticket.
              </span>{" "}
              You&apos;ll need it on test day, along with a valid photo ID.
            </li>
            <li>
              <span className="font-semibold">Send your scores.</span> Both
              tests let you send scores to a few colleges for free when you
              register. Sending scores after that costs a fee.
            </li>
            <li>
              <span className="font-semibold">
                Request accommodations early.
              </span>{" "}
              If you have a documented disability, work with your school
              counselor to request testing accommodations well before your
              test date.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
