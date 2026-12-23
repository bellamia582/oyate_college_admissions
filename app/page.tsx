import Image from "next/image";
import Link from "next/link";
import { Roboto_Mono, Nunito } from "next/font/google";

const robotoMono = Roboto_Mono({ subsets: ["latin"] });
const nunito = Nunito({ subsets: ["latin"] });

const RESOURCE_SECTIONS = [
  { title: "College Application Timeline", description: "Key dates and deadlines, mapped out" },
  { title: "How to Pick a College", description: "Reach, target, and safety categories explained" },
  { title: "Finances", description: "Timeline and checklist for documents to fill and submit" },
  { title: "Scholarships", description: "Curated list of scholarships relevant to demographics" },
  { title: "Standardized Testing", description: "Signing up, test dates, and how to prepare" },
  { title: "Professional Development", description: "Building a resume and a LinkedIn" },
];

// One node per RESOURCE_SECTIONS entry, arranged in a hexagon (percentage
// coordinates within the web container) so they read as a network.
const WEB_NODES = [
  { x: 50, y: 10 },
  { x: 84.64, y: 30 },
  { x: 84.64, y: 70 },
  { x: 50, y: 90 },
  { x: 15.36, y: 70 },
  { x: 15.36, y: 30 },
];

const WEB_CENTER = { x: 50, y: 50 };

// Placeholder testimonials — swap the quote/name for a real student's
// once you have one, and swap the silhouette icon in the front face
// below for an actual <Image src="..."> of them.
const TESTIMONIALS = [
  {
    name: "Student A",
    quote: "Oyate helped me believe I could actually get into my dream school.",
  },
  {
    name: "Student B",
    quote: "__",
  },
  {
    name: "Student C",
    quote: "__",
  },
];

// Triangle: one on top, two on the bottom.
const TESTIMONIAL_NODES = [
  { x: 50, y: 20 },
  { x: 22, y: 80 },
  { x: 78, y: 80 },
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
              "polygon(0% 0%, 100% 0%, 100% 100%, 100.00% 100.00%, 99.76% 98.82%, 99.04% 97.66%, 97.85% 96.52%, 96.19% 95.41%, 94.10% 94.34%, 91.57% 93.33%, 88.65% 92.39%, 85.36% 91.51%, 81.72% 90.72%, 77.78% 90.02%, 73.57% 89.42%, 69.13% 88.91%, 64.51% 88.52%, 59.75% 88.23%, 54.90% 88.06%, 50.00% 88.00%, 45.10% 88.06%, 40.25% 88.23%, 35.49% 88.52%, 30.87% 88.91%, 26.43% 89.42%, 22.22% 90.02%, 18.28% 90.72%, 14.64% 91.51%, 11.35% 92.39%, 8.43% 93.33%, 5.90% 94.34%, 3.81% 95.41%, 2.15% 96.52%, 0.96% 97.66%, 0.24% 98.82%, 0.00% 100.00%, 0% 100%)",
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
            arc's peak — which sits at 12% of the section's height —
            regardless of viewport size. */}
        <div
          className="absolute inset-x-0 mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 text-center sm:px-16 sm:text-left"
          style={{ bottom: "18%" }}
        >
          <h1
            className={`${robotoMono.className} text-4xl font-semibold tracking-tight text-white`}
          >
            Oyate College Access Program
          </h1>
          <p className={`${robotoMono.className} text-lg leading-8 text-zinc-200`}>
            The goal in this program is to provide each of you with as much
            individual assistance as possible and help you with all aspects
            of the college admissions process from beginning to end!
          </p>
        </div>
      </section>

      <main className="flex w-full flex-1 flex-col gap-16 px-6 py-16 sm:px-24">
        <section className="flex flex-col gap-6">
          <h2 className={`${nunito.className} text-4xl font-semibold text-black dark:text-zinc-50`}>
            <span className="border-b-4 border-[#71be41]">Everything You</span>
            {" Need From..."}
          </h2>
          <div className="relative mx-auto h-[460px] w-full max-w-4xl sm:h-[680px]">
            {/* One spoke per node, all meeting at the center point —
                that's what reads as a web radiating outward. */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {WEB_NODES.map((node, i) => (
                <line
                  key={i}
                  x1={node.x}
                  y1={node.y}
                  x2={WEB_CENTER.x}
                  y2={WEB_CENTER.y}
                  stroke="#71be41"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />
              ))}
            </svg>
            {RESOURCE_SECTIONS.map((section, i) => {
              const node = WEB_NODES[i];
              return (
                <div
                  key={section.title}
                  className="group absolute z-10 [perspective:1000px]"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="relative h-28 w-28 cursor-default transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] sm:h-48 sm:w-48">
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[#71be41] p-3 text-center shadow-md [backface-visibility:hidden]">
                      <span className={`${nunito.className} text-xs font-bold leading-tight text-white sm:text-base`}>
                        {section.title}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[#4f852e] p-3 text-center shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <span className={`${nunito.className} text-[11px] font-semibold leading-tight text-white sm:text-sm`}>
                        {section.description}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 1-inch-wide (w-24 = 6rem = 96px), thin divider centered in the
          gap via equal padding above and below it. */}
      <div className="flex w-full justify-center py-8">
        <div className="h-1 w-24 rounded-full bg-[#2a99cf]" />
      </div>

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

      {/* 1-inch-wide (w-24 = 6rem = 96px), thin divider centered in the
          gap via equal padding above and below it. */}
      <div className="flex w-full justify-center py-8">
        <div className="h-1 w-24 rounded-full bg-[#2a99cf]" />
      </div>

      {/* Three equal columns: headline + name, the photo, then a
          placeholder third column. All three share the same width and
          height — the photo uses object-cover so it fills its column
          completely rather than leaving empty space. */}
      <section className="flex w-full flex-col sm:flex-row sm:h-[420px]">
        <div className="flex flex-1 flex-col justify-center gap-4 bg-background p-8 dark:bg-zinc-900 sm:p-12">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">
            Meet the Program Director
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">Nan Eileen Mead</p>
        </div>
        <div className="relative w-full flex-1 aspect-[640/446] overflow-hidden rounded-lg sm:h-auto sm:aspect-auto">
          <Image
            src="/program-director.png"
            alt="The program director"
            fill
            sizes="(min-width: 640px) 33vw, 100vw"
            className="rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-background p-8 dark:bg-zinc-900 sm:p-12">
          <p className="text-zinc-600 dark:text-zinc-400">Coming soon</p>
        </div>
      </section>

      {/* 1-inch-wide (w-24 = 6rem = 96px), thin divider centered in the
          gap via equal padding above and below it. */}
      <div className="flex w-full justify-center py-8">
        <div className="h-1 w-24 rounded-full bg-[#2a99cf]" />
      </div>

      <section className="flex w-full flex-col items-center gap-6 bg-background px-6 py-16 dark:bg-black sm:px-16">
        <h2 className={`${nunito.className} text-3xl font-semibold text-black dark:text-zinc-50`}>
          Hear From Our Students
        </h2>
        <div className="relative mx-auto h-[380px] w-full max-w-2xl sm:h-[440px]">
          {TESTIMONIALS.map((student, i) => {
            const node = TESTIMONIAL_NODES[i];
            return (
              <div
                key={student.name}
                className="group absolute"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* This div's actual width/height grow on hover — using
                    vmin (percent of the smaller viewport dimension) so
                    "most of the page" scales with the real viewport,
                    not a fixed multiplier of the small starting size.
                    group-hover:z-50 lifts it above the rest of the page
                    while it's expanded. */}
                <div className="relative h-24 w-24 [perspective:1000px] transition-all duration-500 group-hover:z-50 group-hover:h-[70vmin] group-hover:w-[70vmin] sm:h-36 sm:w-36">
                  <div className="absolute inset-0 cursor-default transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    {/* Front: blank profile picture placeholder. Replace
                        this SVG with <Image src="/students/name.jpg" fill
                        className="object-cover" /> once a real photo is
                        ready — the rounded-full + overflow-hidden wrapper
                        already in place will crop it into a circle. */}
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full bg-zinc-200 shadow-md [backface-visibility:hidden] dark:bg-zinc-700">
                      <svg viewBox="0 0 100 100" className="h-16 w-16 transition-all duration-500 group-hover:h-32 group-hover:w-32 sm:h-20 sm:w-20">
                        <circle cx="50" cy="38" r="18" className="fill-zinc-400 dark:fill-zinc-500" />
                        <path
                          d="M15 95c0-19.33 15.67-35 35-35s35 15.67 35 35"
                          className="fill-zinc-400 dark:fill-zinc-500"
                        />
                      </svg>
                    </div>
                    {/* Back: quote, revealed on hover */}
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[#71be41] p-4 text-center shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)] group-hover:p-16">
                      <span className={`${nunito.className} text-[11px] font-semibold italic leading-tight text-white transition-all duration-500 group-hover:text-2xl sm:text-sm`}>
                        &ldquo;{student.quote}&rdquo;
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
