import { StudentProfileSchema, BrainstormOutputSchema } from "@/lib/schemas";
import { buildBrainstormPrompt } from "@/lib/prompts";
import { callGemini } from "@/lib/gemini";

export async function POST(request: Request) {
  const body = await request.json();

  const parsed = StudentProfileSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid student profile", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const userPrompt = buildBrainstormPrompt(parsed.data);

  try {
    const rawText = await callGemini(userPrompt);
    const rawOutput = JSON.parse(rawText);

    const outputParsed = BrainstormOutputSchema.safeParse(rawOutput);
    if (!outputParsed.success) {
      console.error("Gemini output failed schema validation:", outputParsed.error.flatten());
      return Response.json(
        { error: "AI returned an unexpected format. Please try again." },
        { status: 502 }
      );
    }

    return Response.json(outputParsed.data);
  } catch (err) {
    console.error("Brainstorm route error:", err);
    return Response.json(
      { error: "Something went wrong generating ideas. Please try again." },
      { status: 500 }
    );
  }
}