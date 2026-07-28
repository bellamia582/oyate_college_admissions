import Image from "next/image";

const RESOURCE_SECTIONS = [
  { title: "College Application Timeline", description: "Key dates and deadlines, mapped out." },
  { title: "How to Pick a College", description: "Reach, target, and safety categories explained." },
  { title: "Finances", description: "Timeline, checklist, and scholarships to apply to." },
  { title: "ACT", description: "Signing up, test dates, and how to prepare." },
  { title: "Professional Development", description: "Building a LinkedIn and a resume." },
  { title: "Housekeeping", description: "Our newsletter, and scheduling time with Nan." },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <section className="relative flex h-[70vh] min-h-[420px] w-full items-end justify-center overflow-hidden">
        <Image
          src="/homepage_green.png"
          alt="Graduates in caps and gowns facing a campus building"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="relative flex w-full max-w-3xl flex-col gap-4 px-6 pb-12 text-center sm:px-16 sm:text-left">
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Oyate College Access Program
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-200">
            The goal in this program is to provide each of you with as much
            individual assistance as possible and help you with all aspects
            of the college admissions process from beginning to end!
          </p>
        </div>
      </section>

      <main className="flex w-full max-w-3xl flex-1 flex-col gap-16 px-6 py-16 sm:px-16">
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            Everything You Need to Know
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {RESOURCE_SECTIONS.map((section) => (
              <button
                key={section.title}
                type="button"
                disabled
                className="flex flex-col gap-1 rounded-lg border border-black/[.08] bg-white p-5 text-left transition-colors disabled:cursor-not-allowed dark:border-white/[.145] dark:bg-zinc-900"
              >
                <span className="font-medium text-black dark:text-zinc-50">
                  {section.title}
                </span>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  {section.description}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
