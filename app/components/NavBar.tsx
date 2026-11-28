import Image from "next/image";
import Link from "next/link";
import { Roboto_Mono } from "next/font/google";
import { signOut } from "@/lib/actions/auth";

const robotoMono = Roboto_Mono({ subsets: ["latin"] });

const NAV_LINKS = [
  {
    href: "/program-info",
    label: "Program Info",
    items: [
      { href: "/program-info/schedule-help", label: "Schedule Help" },
      { href: "/program-info/newsletter", label: "Newsletter" },
    ],
  },
  {
    href: "/college-application",
    label: "College Application",
    items: [
      { href: "/college-application/timeline", label: "Timeline" },
      { href: "/college-application/picking-colleges", label: "Picking Colleges" },
    ],
  },
  {
    href: "/finances",
    label: "Finances",
    items: [
      { href: "/finances/timeline", label: "Timeline" },
      { href: "/finances/checklist", label: "Everything You Need to Know" },
      { href: "/finances/scholarships", label: "Scholarships to Apply To" },
    ],
  },
  {
    href: "/testing",
    label: "Standardized Testing",
    items: [
      { href: "/testing/signing-up", label: "Signing Up" },
      { href: "/testing/timeline", label: "Timeline" },
      { href: "/testing/how-to-prepare", label: "How to Prepare" },
    ],
  },
  {
    href: "/professional-development",
    label: "Professional Development",
    items: [
      { href: "/professional-development/resume", label: "Resume" },
      { href: "/professional-development/linkedin", label: "LinkedIn" },
    ],
  },
];

export default function NavBar({ userEmail }: { userEmail: string | null }) {
  return (
    <nav
      className={`${robotoMono.className} relative z-20 flex w-full flex-wrap items-center gap-x-6 gap-y-2 border-b border-black/[.08] bg-background px-6 py-4 sm:px-16 dark:border-white/[.145] dark:bg-black`}
    >
      <Link href="/">
        <Image
          src="/oyate-group.png"
          alt="Oyate Group"
          width={360}
          height={100}
          className="h-8 w-auto"
          priority
        />
      </Link>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        {NAV_LINKS.map((link) => (
          <div key={link.href} className="group relative">
            <Link
              href={link.href}
              className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {link.label}
            </Link>
            <div className="invisible absolute left-0 top-full flex min-w-56 flex-col gap-1 rounded-lg border border-black/[.08] bg-background p-2 opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100 dark:border-white/[.145] dark:bg-zinc-900">
              {link.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      {userEmail ? (
        <div className="ml-auto flex items-center gap-4 text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">{userEmail}</span>
          <form action={signOut}>
            <button
              type="submit"
              className="font-medium text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Log Out
            </button>
          </form>
        </div>
      ) : (
        <Link
          href="/login"
          className="ml-auto text-sm font-medium text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          Log In
        </Link>
      )}
    </nav>
  );
}
