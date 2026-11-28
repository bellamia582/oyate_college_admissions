import Link from "next/link";
import { createClient, getCurrentUser } from "@/lib/supabase/server";
import { FINANCES_TIMELINE_MONTHS } from "@/lib/finances-timeline-data";
import TimelineChecklist from "./TimelineChecklist";

export default async function FinancesTimelinePage() {
  const user = await getCurrentUser();

  let initialChecked: Record<string, boolean> = {};
  if (user) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("timeline_progress")
      .select("item_id, checked")
      .eq("user_id", user.id);

    initialChecked = Object.fromEntries(
      (data ?? [])
        .filter((row) => row.checked)
        .map((row) => [row.item_id, true])
    );
  }

  return (
    <main className="flex w-full flex-1 flex-col gap-6 px-6 py-16 sm:px-12">
      <Link
        href="/"
        className="text-sm text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        ← Back to home
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Timeline
      </h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Key financial aid dates and deadlines, mapped out month by month.
      </p>
      {!user && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          <Link href="/login" className="underline hover:text-black dark:hover:text-zinc-50">
            Log in
          </Link>{" "}
          to save your progress across visits.
        </p>
      )}
      <TimelineChecklist
        months={FINANCES_TIMELINE_MONTHS}
        initialChecked={initialChecked}
        isLoggedIn={!!user}
      />
    </main>
  );
}
