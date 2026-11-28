"use server";

import { createClient } from "@/lib/supabase/server";
import { ToggleTimelineItemSchema } from "@/lib/schemas";
import { ALL_FINANCES_TIMELINE_ITEM_IDS } from "@/lib/finances-timeline-data";

// Only itemId + checked ever come from the client — the identity of
// *who* is saving progress is always re-derived server-side from the
// session, never trusted from the caller. Even a forged request can
// only ever write rows under the caller's own user_id (Row Level
// Security enforces that again at the database layer).
export async function toggleFinancesTimelineItem(itemId: string, checked: boolean) {
  const parsed = ToggleTimelineItemSchema.safeParse({ itemId, checked });
  if (!parsed.success) {
    return { error: "Invalid request." };
  }
  if (!ALL_FINANCES_TIMELINE_ITEM_IDS.has(parsed.data.itemId)) {
    return { error: "Unknown checklist item." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "You must be logged in to save progress." };
  }

  const { error } = await supabase.from("timeline_progress").upsert(
    {
      user_id: user.id,
      item_id: parsed.data.itemId,
      checked: parsed.data.checked,
    },
    { onConflict: "user_id,item_id" }
  );

  if (error) {
    console.error("toggleFinancesTimelineItem error:", error);
    return { error: "Could not save your progress. Please try again." };
  }

  return { success: true };
}
