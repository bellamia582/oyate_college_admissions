import Link from "next/link";

export default function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16 sm:px-16">
      <Link
        href="/"
        className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        ← Back to home
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
        {title}
      </h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
      <span className="w-fit rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
        Coming soon
      </span>
    </main>
  );
}
