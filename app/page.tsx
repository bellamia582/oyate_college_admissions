import Image from "next/image";
import Link from "next/link";

const RESOURCE_SECTIONS = [
  { title: "College Application Timeline", description: "Key dates and deadlines, mapped out" },
  { title: "How to Pick a College", description: "Reach, target, and safety categories explained" },
  { title: "Finances", description: "Timeline and checklist for documents to fill and submit" },
  { title: "Scholarships", description: "Curated list of scholarships relevant to demographics" },
  { title: "Standardized Testing", description: "Signing up, test dates, and how to prepare" },
  { title: "Professional Development", description: "Building a resume and a LinkedIn" },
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
          sizes="100vw"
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

      <main className="flex w-full flex-1 flex-col gap-16 px-6 py-16 sm:px-24">
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
            Everything You Need From...
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {RESOURCE_SECTIONS.map((section) => (
              <div key={section.title} className="group [perspective:1000px]">
                <div className="relative aspect-[7/2] w-full cursor-default transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  <div className="absolute inset-0 flex items-center justify-center rounded-[50%] bg-[#71be41] px-12 text-center [backface-visibility:hidden]">
                    <span className="text-xl font-semibold text-white">
                      {section.title}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center rounded-[50%] bg-[#4f852e] px-12 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-lg text-white">
                      {section.description}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <section className="flex w-full flex-col sm:flex-row">
        <div className="relative w-full aspect-[640/446] sm:h-auto sm:flex-1">
          <Image
            src="/oyate_program_group_picture.png"
            alt="Students reviewing program information"
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-4 bg-white p-8 dark:bg-zinc-900 sm:p-16">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">
            Starting the College Process?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Learn more about our college access program
          </p>
          <Link
            href="/program-info"
            className="flex h-11 w-fit items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Program Info
          </Link>
        </div>
      </section>
    </div>
  );
}
