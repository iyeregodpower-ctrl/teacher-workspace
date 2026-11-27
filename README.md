# AI-Assisted Teacher Workspace (TeacherStudio AI)

**Live Demo:** [https://teacher-workspace-theta.vercel.app/]  
**Presentation Slides (PDF):** [View Capstone Presentation PDF](./docs/TeacherStudio-AI-Presentation.pdf) *(replace with your Google Drive / PDF link)*  
**Colour Palette:** [Coolors Workspace Palette — Indigo `#4F46E5`, Slate `#0F172A`, Emerald `#059669`, Sky `#0284C7`, Amber `#D97706`]

---

## Problem Statement
Teachers routinely spend hours adapting single lesson plans to meet diverse classroom needs—from learners requiring foundational visual scaffolding to students ready for higher-order inquiry extensions. Unchecked AI generation, however, creates the risk of inaccurate or unaligned lesson activities reaching students without educator oversight.

## Solution & Core Features
**TeacherStudio AI** is an **AI-Assisted Teacher Workspace** built for the **FlexiSAF Internship Programme (Frontend — Advanced Track)** that streamlines differentiated lesson planning while enforcing **safe human-in-the-loop approval** before publication:

1. **Lesson Blueprint & Class Context Editor:** Authors lesson titles, grade levels, subject areas, learning objectives, and learner diversity notes, with one-click sample lesson presets.
2. **AI Differentiation Studio (Editable Drafts):** Calls a server-side Gemini endpoint (`/api/differentiate`) with strict Zod schema validation to generate tiered plans (**Foundational Support**, **Core Class Activity**, and **Extension Challenge**) plus a teacher verification note. Drafts default to `PENDING REVIEW`, and editing any field automatically resets approval until re-confirmed.
3. **Classroom Resource Organizer:** Organizes slides, worksheets, readings, and quizzes by tier with filtering and classroom-readiness toggles.
4. **Release Gate & Publishing Workflow:** Blocks lesson publication until three explicit checks are met: defined objectives, teacher-approved AI draft, and at least one ready classroom resource.

---

## Tech Stack
* **Framework:** Next.js 16 (App Router) & React 19
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **AI & Validation:** Vercel AI SDK (`ai`, `@ai-sdk/google`), Google Gemini (`gemini-2.5-flash`), and Zod schema validation
* **Persistence & Deployment:** Browser `localStorage` state persistence and Vercel hosting

---

## Architectural & Design Decisions
* **Human-in-the-Loop Safety Gate:** AI output is never auto-published. Any manual edit to generated differentiation tiers transitions the draft back to `PENDING REVIEW`, locking the **Publish Lesson Plan** button until the teacher explicitly clicks **Approve & Accept Draft**.
* **Schema-Validated AI Outputs + Graceful Fallback:** `/api/differentiate` validates structured JSON output with Zod (`foundationalSupport`, `coreActivity`, `extensionChallenge`, `humanNotes`) and includes a deterministic fallback response if `GEMINI_API_KEY` is absent during offline evaluation.
* **Tier-Coded Visual Hierarchy:** Distinct color accents (Sky for Foundational, Indigo for Core, Violet for Extension, Amber for Safeguard Notes) let teachers scan differentiation levels immediately.

---

## Tested Core Flows
* **Flow 1 — Generate & Review Draft:** Edit lesson objectives/class needs → click **Generate Differentiation Draft** → confirm tiered suggestions appear in `PENDING REVIEW` while **Publish Lesson Plan** remains disabled.
* **Flow 2 — Human Edit & Approval Gate:** Modify text in any tier → verify status stays `PENDING REVIEW` → click **Approve & Accept Draft** → verify the release checklist turns green and unlocks **Publish Lesson Plan**.
* **Flow 3 — Resource Filtering & Persistence:** Add a new resource, filter by tier (`Foundational` / `Core` / `Extension`), mark it `✓ Ready`, and refresh the page to confirm state persists in `localStorage`.
* **Flow 4 — Responsive Layout:** Verified clean single-column stacking on mobile viewports (`375px`) and two-column split layout on desktop (`1280px+`).

---

## Running Locally
1. **Clone the repository:**
   ```bash
   git clone (https://github.com/iyeregodspower/teacher-workspace.git)
   cd teacher-workspace