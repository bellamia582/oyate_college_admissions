import Link from "next/link";

export default function ProgramInfoPage() {
  return (
    <>
      <main className="flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16 sm:px-16">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to home
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Program Info
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Learn how Oyate&apos;s program works and how to pick a college
          that&apos;s right for you. Overview of the Program
        </p>
      </main>

      <section className="w-full border-4 border-[#2a99cf] bg-[#71be41] px-6 py-10 sm:px-16">
        <p className="mx-auto max-w-3xl text-center text-lg leading-8 font-medium text-white">
          Mission Statement
        </p>
      </section>

      <section className="w-full border-4 border-[#2a99cf] bg-[#71be41] px-6 py-10 sm:px-16">
        <p className="mx-auto max-w-3xl text-center text-lg leading-8 font-medium text-white">
          What We Offer
        </p>
      </section>

      <section className="w-full border-4 border-[#2a99cf] bg-[#71be41] px-6 py-10 sm:px-16">
        <p className="mx-auto max-w-3xl text-center text-lg leading-8 font-medium text-white">
          How to Apply
        </p>
      </section>
    </>
  );
}
