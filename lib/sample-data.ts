import { LessonPlan } from "./types";

export const SAMPLE_LESSONS: LessonPlan[] = [
  {
    id: "lesson-photosynthesis-101",
    title: "Photosynthesis & Energy Transfer in Plants",
    subject: "Basic Science & Biology",
    classLevel: "JSS 2 / Grade 8",
    objectives:
      "Students will explain how chloroplasts convert light energy into chemical energy, identify key inputs/outputs, and interpret simple experimental observations.",
    classNeeds:
      "Mixed reading levels, 6 learners needing visual diagrams and step-by-step scaffolding, and 4 advanced learners ready for inquiry extension.",
    status: "in_review",
    updatedAt: "2026-11-27",
    draft: {
      id: "draft-init-1",
      foundationalSupport:
        "Provide a labeled diagram of a leaf cross-section with a 4-word vocabulary bank (chlorophyll, sunlight, glucose, oxygen) and guided fill-in prompts.",
      coreActivity:
        "Group lab observation comparing light vs. shaded leaf disks, followed by a structured summary table of inputs and outputs.",
      extensionChallenge:
        "Have learners design a short test predicting how low light intensity or high temperature affects photosynthetic rate and justify their reasoning.",
      humanNotes:
        "Teacher must verify diagram labels match the current workbook edition before accepting.",
      status: "pending_review",
      generatedAt: "2026-11-27T18:00:00.000Z",
    },
    resources: [
      {
        id: "res-1",
        title: "Leaf Structure & Light Reaction Slide Deck",
        type: "slides",
        tier: "Core",
        approved: true,
      },
      {
        id: "res-2",
        title: "Guided Vocabulary & Visual Diagram Sheet",
        type: "worksheet",
        tier: "Foundational",
        approved: true,
      },
      {
        id: "res-3",
        title: "Rate-Limiting Factors Inquiry Brief",
        type: "reading",
        tier: "Extension",
        approved: false,
      },
    ],
  },
  {
    id: "lesson-linear-equations-201",
    title: "Solving Linear Equations with One Variable",
    subject: "Mathematics",
    classLevel: "JSS 3 / Grade 9",
    objectives:
      "Students will isolate variables using inverse operations, verify solutions by substitution, and model word problems algebraically.",
    classNeeds:
      "5 students struggle with negative integers, majority need structured step-by-step worked examples, and 5 students need multi-step word problem challenges.",
    status: "in_review",
    updatedAt: "2026-11-27",
    draft: null,
    resources: [
      {
        id: "res-math-1",
        title: "Balance Scale Visual Algebra Slides",
        type: "slides",
        tier: "Foundational",
        approved: true,
      },
      {
        id: "res-math-2",
        title: "10-Question Practice & Self-Check Exit Ticket",
        type: "quiz",
        tier: "Core",
        approved: true,
      },
    ],
  },
];

export const INITIAL_LESSON_PLAN: LessonPlan = SAMPLE_LESSONS[0];