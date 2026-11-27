"use client";

import { LessonPlan } from "@/lib/types";

interface PublishBarProps {
  lesson: LessonPlan;
  onPublish: () => void;
  onRevertToReview: () => void;
}

export function PublishBar({
  lesson,
  onPublish,
  onRevertToReview,
}: PublishBarProps) {
  const hasTitleAndObjectives =
    lesson.title.trim().length > 0 && lesson.objectives.trim().length > 0;
  const draftAccepted = lesson.draft?.status === "accepted";
  const hasReadyResource = lesson.resources.some((r) => r.approved);
  const canPublish = hasTitleAndObjectives && draftAccepted && hasReadyResource;

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
            4
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Release Gate & Publishing Workflow
            </h2>
            <p className="text-xs text-slate-500">
              Enforces human approval before classroom release.
            </p>
          </div>
        </div>

        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${
            lesson.status === "published"
              ? "bg-emerald-600 text-white"
              : "bg-slate-200/80 text-slate-800"
          }`}
        >
          {lesson.status === "published" ? "● PUBLISHED" : "● IN REVIEW"}
        </span>
      </div>

      <div className="p-6 space-y-4">
        <div className="space-y-2 bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <span>{hasTitleAndObjectives ? "✅" : "⬜"}</span>
            <span>Lesson title and learning objectives defined</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <span>{draftAccepted ? "✅" : "⬜"}</span>
            <span>AI differentiation draft reviewed and accepted by teacher</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <span>{hasReadyResource ? "✅" : "⬜"}</span>
            <span>At least one classroom resource marked Ready</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-500">
            {lesson.status === "published"
              ? "Live for students and co-teachers."
              : canPublish
                ? "All approval gates satisfied."
                : "Complete all 3 checks above to unlock publishing."}
          </span>

          {lesson.status === "published" ? (
            <button
              type="button"
              onClick={onRevertToReview}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              Move Back to Review
            </button>
          ) : (
            <button
              type="button"
              disabled={!canPublish}
              onClick={onPublish}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-sm hover:bg-indigo-700 disabled:opacity-40 transition cursor-pointer"
            >
              Publish Lesson Plan
            </button>
          )}
        </div>
      </div>
    </section>
  );
}