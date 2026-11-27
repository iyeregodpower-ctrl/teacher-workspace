import { NextResponse } from "next/server";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText, Output } from "ai";
import { z } from "zod";

const differentiationSchema = z.object({
  foundationalSupport: z.string().min(10),
  coreActivity: z.string().min(10),
  extensionChallenge: z.string().min(10),
  humanNotes: z.string().min(5),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = String(body?.title ?? "").trim();
    const classLevel = String(body?.classLevel ?? "").trim();
    const objectives = String(body?.objectives ?? "").trim();
    const classNeeds = String(body?.classNeeds ?? "").trim();

    if (!objectives && !title) {
      return NextResponse.json(
        { error: "Please provide a lesson title or learning objectives." },
        { status: 400 }
      );
    }

    if (process.env.GEMINI_API_KEY) {
      const google = createGoogleGenerativeAI({
        apiKey: process.env.GEMINI_API_KEY,
      });
      const modelId = (process.env.GEMINI_MODEL ?? "gemini-2.5-flash").replace(
        /^models\//,
        ""
      );

      const { output } = await generateText({
        model: google(modelId),
        output: Output.object({
          schema: differentiationSchema,
        }),
        prompt: `Create a practical, classroom-ready differentiation draft for a teacher.
Lesson Title: ${title || "Untitled Lesson"}
Class Level: ${classLevel || "General"}
Learning Objectives: ${objectives}
Class Needs: ${classNeeds || "Mixed abilities"}

Return concise, actionable text for foundationalSupport, coreActivity, extensionChallenge, and humanNotes (reminding the teacher to review and approve before publishing).`,
      });

      return NextResponse.json({ draft: output });
    }

    return NextResponse.json({
      draft: {
        foundationalSupport: `Scaffold "${title || "the lesson"}" with a visual concept map, key terms checklist, and worked example tailored to: ${classNeeds || "foundational learners"}.`,
        coreActivity: `Run a structured partner task aligned to "${objectives || "core objectives"}" where pairs complete a shared summary and check misconceptions together.`,
        extensionChallenge: `Give advanced students an open-ended transfer scenario applying "${title || "these concepts"}" to a real-world problem and defend their steps.`,
        humanNotes:
          "Generated in fallback mode (no GEMINI_API_KEY set). Review and edit before accepting for publication.",
      },
    });
  } catch (error) {
    console.error("Differentiation route error:", error);
    return NextResponse.json(
      { error: "Could not generate differentiation draft." },
      { status: 500 }
    );
  }
}