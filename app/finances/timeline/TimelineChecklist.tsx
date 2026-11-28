"use client";

import { useState, useTransition } from "react";
import { toggleFinancesTimelineItem } from "./actions";
import type { TimelineMonth } from "@/lib/finances-timeline-data";

export default function TimelineChecklist({
  months,
  initialChecked,
  isLoggedIn,
}: {
  months: TimelineMonth[];
  initialChecked: Record<string, boolean>;
  isLoggedIn: boolean;
}) {
  const [checked, setChecked] = useState(initialChecked);
  const [, startTransition] = useTransition();

  function handleToggle(itemId: string) {
    const next = !checked[itemId];
    setChecked((prev) => ({ ...prev, [itemId]: next }));

    // Logged-out visitors can still click through the checklist —
    // it just stays local to this page load, same as before this
    // feature existed. Only logged-in students get it saved.
    if (!isLoggedIn) return;

    startTransition(async () => {
      const result = await toggleFinancesTimelineItem(itemId, next);
      if (result?.error) {
        // Revert the optimistic update if the save failed.
        setChecked((prev) => ({ ...prev, [itemId]: !next }));
      }
    });
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {months.map(({ month, items }) => (
        <div
          key={month}
          className="flex flex-col gap-3 rounded-lg border border-black/[.08] bg-background p-5 dark:border-white/[.145] dark:bg-zinc-900"
        >
          <span className="font-semibold text-black dark:text-zinc-50">
            {month}
          </span>
          {items.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {items.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={!!checked[item.id]}
                    onChange={() => handleToggle(item.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#71be41]"
                  />
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <span className="w-fit rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              Coming soon
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
