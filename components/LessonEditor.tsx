"use client";

import { LessonPlan } from "@/lib/types";

interface LessonEditorProps {
  lesson: LessonPlan;
  onChange: (patch: Partial<LessonPlan>) => void;
  onGenerateDraft: () => void;
  isGenerating: boolean;
}

export function LessonEditor({
  lesson,
  onChange,
  onGenerateDraft,
  isGenerating,
}: LessonEditorProps) {
  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
            1
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Lesson Blueprint & Class Context
            </h2>
            <p className="text-xs text-slate-500">
              Define objectives and learner diversity to ground AI differentiation.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGenerateDraft}
          disabled={isGenerating}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-sm hover:bg-indigo-700 disabled:opacity-50 transition flex items-center gap-1.5 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Generating Draft...
            </>
          ) : (
            <>✨ Generate Differentiation Draft</>
          )}
        </button>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Lesson Title
            </label>
            <input
              type="text"
              value={lesson.title}
              onChange={(e) => onChange({ title: e.target.value })}
              placeholder="e.g., Photosynthesis & Energy Transfer"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Grade / Class Level
            </label>
            <input
              type="text"
              value={lesson.classLevel}
              onChange={(e) => onChange({ classLevel: e.target.value })}
              placeholder="e.g., JSS 2 / Grade 8"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Subject Area
          </label>
          <input
            type="text"
            value={lesson.subject}
            onChange={(e) => onChange({ subject: e.target.value })}
            placeholder="e.g., Basic Science & Biology"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Learning Objectives
          </label>
          <textarea
            rows={3}
            value={lesson.objectives}
            onChange={(e) => onChange({ objectives: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Class Needs & Learner Diversity
          </label>
          <textarea
            rows={3}
            value={lesson.classNeeds}
            onChange={(e) => onChange({ classNeeds: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
          />
        </div>
      </div>
    </section>
  );
}