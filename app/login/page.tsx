import Link from "next/link";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16 sm:px-16">
      <Link
        href="/"
        className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        ← Back to home
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Log In
      </h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Sign in to access your college list, essay ideation, and scholarships
        checklist.
      </p>
      <LoginForm />
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        No account?{" "}
        <Link
          href="/signup"
          className="underline hover:text-black dark:hover:text-zinc-50"
        >
          Sign up
        </Link>
      </p>
    </main>
  );
}
