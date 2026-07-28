import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/program-info", label: "Program Info" },
  { href: "/college-application", label: "College Application" },
  { href: "/finances", label: "Finances" },
  { href: "/testing", label: "Testing" },
  { href: "/professional-development", label: "Professional Development" },
];

export default function NavBar() {
  return (
    <nav className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 border-b border-black/[.08] bg-white px-6 py-4 sm:px-16 dark:border-white/[.145] dark:bg-black">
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
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <Link
        href="/login"
        className="ml-auto text-sm font-medium text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        Log In
      </Link>
    </nav>
  );
}
