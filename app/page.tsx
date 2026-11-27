"use client";

import { useEffect, useState } from "react";
import { INITIAL_LESSON_PLAN, SAMPLE_LESSONS } from "@/lib/sample-data";
import {
  DifferentiationDraft,
  LessonPlan,
  ResourceType,
} from "@/lib/types";
import { LessonEditor } from "@/components/LessonEditor";
import { AiDraftReview } from "@/components/AiDraftReview";
import { ResourceOrganizer } from "@/components/ResourceOrganizer";
import { PublishBar } from "@/components/PublishBar";

const STORAGE_KEY = "fip_teacher_workspace_v1";

export default function TeacherWorkspacePage() {
  const [lesson, setLesson] = useState<LessonPlan>(INITIAL_LESSON_PLAN);
  const [isGenerating, setIsGenerating] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setLesson(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lesson));
    } catch {
      // Ignore storage errors
    }
  }, [lesson]);

  const patchLesson = (patch: Partial<LessonPlan>) => {
    setLesson((prev) => ({
      ...prev,
      ...patch,
      updatedAt: new Date().toISOString().slice(0, 10),
    }));
  };

  const handleSelectSample = (sampleId: string) => {
    const found = SAMPLE_LESSONS.find((s) => s.id === sampleId);
    if (found) {
      setLesson(found);
      setFeedbackBanner(`Loaded sample lesson: "${found.title}".`);
    }
  };

  const handleResetDemo = () => {
    setLesson(INITIAL_LESSON_PLAN);
    localStorage.removeItem(STORAGE_KEY);
    setFeedbackBanner("Workspace reset to default sample lesson.");
  };

  const handleGenerateDraft = async () => {
    setIsGenerating(true);
    setFeedbackBanner(null);
    try {
      const res = await fetch("/api/differentiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: lesson.title,
          classLevel: lesson.classLevel,
          objectives: lesson.objectives,
          classNeeds: lesson.classNeeds,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.draft) {
        setFeedbackBanner(data.error || "Unable to generate draft.");
        return;
      }

      const nextDraft: DifferentiationDraft = {
        id: `draft-${Date.now()}`,
        foundationalSupport: data.draft.foundationalSupport,
        coreActivity: data.draft.coreActivity,
        extensionChallenge: data.draft.extensionChallenge,
        humanNotes: data.draft.humanNotes,
        status: "pending_review",
        generatedAt: new Date().toISOString(),
      };

      setLesson((prev) => ({
        ...prev,
        status: "in_review",
        draft: nextDraft,
      }));
      setFeedbackBanner(
        "New AI differentiation draft created. Review, edit if needed, and approve before publishing."
      );
    } catch {
      setFeedbackBanner("Network error while generating draft.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUpdateDraft = (patch: Partial<DifferentiationDraft>) => {
    setLesson((prev) =>
      prev.draft ? { ...prev, draft: { ...prev.draft, ...patch } } : prev
    );
  };

  const handleAcceptDraft = () => {
    setLesson((prev) =>
      prev.draft
        ? { ...prev, draft: { ...prev.draft, status: "accepted" } }
        : prev
    );
    setFeedbackBanner(
      "AI differentiation draft approved. Publishing workflow is now unlocked."
    );
  };

  const handleRejectDraft = () => {
    setLesson((prev) =>
      prev.draft
        ? {
            ...prev,
            draft: { ...prev.draft, status: "rejected" },
            status: "in_review",
          }
        : prev
    );
    setFeedbackBanner("Draft rejected. Edit or regenerate a fresh plan.");
  };

  const handleAddResource = (
    title: string,
    type: ResourceType,
    tier: "Foundational" | "Core" | "Extension"
  ) => {
    setLesson((prev) => ({
      ...prev,
      resources: [
        ...prev.resources,
        {
          id: `res-${Date.now()}`,
          title,
          type,
          tier,
          approved: false,
        },
      ],
    }));
  };

  const handleToggleApproved = (id: string) => {
    setLesson((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === id ? { ...r, approved: !r.approved } : r
      ),
    }));
  };

  const handleDeleteResource = (id: string) => {
    setLesson((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id),
    }));
  };

  const handlePublish = () => {
    setLesson((prev) => ({ ...prev, status: "published" }));
    setFeedbackBanner(
      "Lesson plan published with human-approved AI differentiation."
    );
  };

  const handleRevertToReview = () => {
    setLesson((prev) => ({ ...prev, status: "in_review" }));
    setFeedbackBanner("Lesson moved back to review.");
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900">
      {/* Top SaaS Navigation Bar */}
      <nav className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
              TW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base text-slate-900">
                  TeacherStudio AI
                </span>
                <span className="hidden md:inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Human-in-the-Loop
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                AI-Assisted Lesson Differentiation & Publishing Workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Load Sample Lesson"
              value={lesson.id}
              onChange={(e) => handleSelectSample(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              {SAMPLE_LESSONS.map((s) => (
                <option key={s.id} value={s.id}>
                  Sample: {s.subject}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleResetDemo}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {feedbackBanner && (
          <div className="rounded-xl bg-indigo-600 text-white px-4 py-3 text-xs font-medium shadow-sm flex items-center justify-between">
            <span>{feedbackBanner}</span>
            <button
              type="button"
              onClick={() => setFeedbackBanner(null)}
              className="text-white/80 hover:text-white font-bold px-2 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Authoring & Resources */}
          <div className="lg:col-span-6 space-y-6">
            <LessonEditor
              lesson={lesson}
              onChange={patchLesson}
              onGenerateDraft={handleGenerateDraft}
              isGenerating={isGenerating}
            />
            <ResourceOrganizer
              resources={lesson.resources}
              onAddResource={handleAddResource}
              onToggleApproved={handleToggleApproved}
              onDeleteResource={handleDeleteResource}
            />
          </div>

          {/* Right Column: AI Review & Release Gate */}
          <div className="lg:col-span-6 space-y-6">
            <AiDraftReview
              draft={lesson.draft}
              onUpdateDraft={handleUpdateDraft}
              onAcceptDraft={handleAcceptDraft}
              onRejectDraft={handleRejectDraft}
              onGenerateDraft={handleGenerateDraft}
              isGenerating={isGenerating}
            />
            <PublishBar
              lesson={lesson}
              onPublish={handlePublish}
              onRevertToReview={handleRevertToReview}
            />
          </div>
        </div>
      </main>
    </div>
  );
}