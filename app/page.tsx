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
    <div className="flex flex-col flex-1 items-center bg-background font-sans dark:bg-black">
      <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
        {/* Image + dark tint are clipped together, so the carved-out
            area shows the page's own beige background underneath —
            not a dark-tinted patch. */}
        <div
          className="absolute inset-0"
          style={{
            clipPath:
              "polygon(0% 0%, 100% 0%, 100% 100%, 100.00% 100.00%, 99.76% 97.55%, 99.04% 95.12%, 97.85% 92.74%, 96.19% 90.43%, 94.10% 88.22%, 91.57% 86.11%, 88.65% 84.14%, 85.36% 82.32%, 81.72% 80.67%, 77.78% 79.21%, 73.57% 77.95%, 69.13% 76.90%, 64.51% 76.08%, 59.75% 75.48%, 54.90% 75.12%, 50.00% 75.00%, 45.10% 75.12%, 40.25% 75.48%, 35.49% 76.08%, 30.87% 76.90%, 26.43% 77.95%, 22.22% 79.21%, 18.28% 80.67%, 14.64% 82.32%, 11.35% 84.14%, 8.43% 86.11%, 5.90% 88.22%, 3.81% 90.43%, 2.15% 92.74%, 0.96% 95.12%, 0.24% 97.55%, 0.00% 100.00%, 0% 100%)",
          }}
        >
          <Image
            src="/homepage_green.png"
            alt="Graduates in caps and gowns facing a campus building"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        </div>
        {/* Positioned by percentage (not padding) so it tracks the
            arc's peak — which sits at 25% of the section's height —
            regardless of viewport size. */}
        <div
          className="absolute inset-x-0 mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 text-center sm:px-16 sm:text-left"
          style={{ bottom: "32%" }}
        >
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Oyate College Access Program
          </h1>
          <p className="text-lg leading-8 text-zinc-200">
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
        <div className="flex flex-1 flex-col justify-center gap-4 bg-background p-8 dark:bg-zinc-900 sm:p-16">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">
            Starting the College Process?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Learn more about our college access program
          </p>
          <Link
            href="/program-info"
            className="flex h-11 w-fit items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-[#efe6d6] dark:text-black dark:hover:bg-[#e0d5bd]"
          >
            Program Info
          </Link>
        </div>
      </section>
    </div>
  );
}
