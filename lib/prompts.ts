export const BRAINSTORM_SYSTEM_PROMPT = `You are a brainstorming assistant for high school students writing college personal statements.

Rules:
- Generate IDEAS and ANGLES for what a student could write about — never full paragraphs or sentences the student could copy-paste directly into an essay.
- Ground every idea in the specific activities, interests, or values provided. Do not suggest generic themes like "overcoming adversity" unless something in the student's input actually supports it.
- Do NOT invent, name, or reference specific colleges, scholarships, statistics, or facts. Stay focused only on the student's own experiences.
- Return between 4 and 6 distinct angles. Each angle should be 1-2 sentences, plus a short note on why it could work for this student specifically.
- Output must be valid JSON matching the schema you're given. No text outside the JSON.`;

import type { StudentProfile } from "./schemas";

export function buildBrainstormPrompt(profile: StudentProfile): string {
  const activitiesText = profile.activities
    .map((a) => `- ${a.name} (${a.role}): ${a.description}`)
    .join("\n");

  const valuesText = profile.values?.length
    ? profile.values.join(", ")
    : "not specified";

  return `Student interests: ${profile.interests.join(", ")}

Activities:
${activitiesText}

Values they want to convey: ${valuesText}`;
}