"use client";

import { DifferentiationDraft } from "@/lib/types";

interface AiDraftReviewProps {
  draft: DifferentiationDraft | null;
  onUpdateDraft: (patch: Partial<DifferentiationDraft>) => void;
  onAcceptDraft: () => void;
  onRejectDraft: () => void;
  onGenerateDraft: () => void;
  isGenerating: boolean;
}

export function AiDraftReview({
  draft,
  onUpdateDraft,
  onAcceptDraft,
  onRejectDraft,
  onGenerateDraft,
  isGenerating,
}: AiDraftReviewProps) {
  if (!draft) {
    return (
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
            2
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              AI Differentiation Studio
            </h2>
            <p className="text-xs text-slate-500">
              Human-in-the-loop review before classroom use
            </p>
          </div>
        </div>

        <div className="p-8 text-center space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center text-lg">
            ✨
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            No Differentiation Draft Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Generate a tiered differentiation draft from your lesson objectives and class needs. Every suggestion remains editable until you explicitly approve it.
          </p>
          <button
            type="button"
            onClick={onGenerateDraft}
            disabled={isGenerating}
            className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isGenerating ? "Generating Draft..." : "Generate First Draft"}
          </button>
        </div>
      </section>
    );
  }

  const badgeConfig =
    draft.status === "accepted"
      ? {
          label: "✓ APPROVED BY TEACHER",
          classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
        }
      : draft.status === "rejected"
        ? {
            label: "✕ REJECTED",
            classes: "bg-rose-50 text-rose-700 border-rose-200",
          }
        : {
            label: "⏳ PENDING TEACHER REVIEW",
            classes: "bg-amber-50 text-amber-800 border-amber-200",
          };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
            2
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              AI Differentiation Studio (Editable Draft)
            </h2>
            <p className="text-xs text-slate-500">
              Edit any tier directly; publishing stays locked until approved.
            </p>
          </div>
        </div>

        <span
          className={`text-[11px] font-bold px-3 py-1 rounded-full border ${badgeConfig.classes}`}
        >
          {badgeConfig.label}
        </span>
      </div>

      <div className="p-6 space-y-4">
        <div className="rounded-xl border border-sky-200/80 bg-sky-50/40 p-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-sky-900">
              Tier 1 • Foundational Support
            </span>
            <span className="text-[11px] text-sky-700">Scaffolding & Visuals</span>
          </div>
          <textarea
            rows={3}
            value={draft.foundationalSupport}
            onChange={(e) =>
              onUpdateDraft({
                foundationalSupport: e.target.value,
                status: "pending_review",
              })
            }
            className="w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
          />
        </div>

        <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-indigo-900">
              Tier 2 • Core Class Activity
            </span>
            <span className="text-[11px] text-indigo-700">On-Grade Mastery</span>
          </div>
          <textarea
            rows={3}
            value={draft.coreActivity}
            onChange={(e) =>
              onUpdateDraft({
                coreActivity: e.target.value,
                status: "pending_review",
              })
            }
            className="w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        <div className="rounded-xl border border-violet-200/80 bg-violet-50/40 p-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-violet-900">
              Tier 3 • Extension Challenge
            </span>
            <span className="text-[11px] text-violet-700">Higher-Order Inquiry</span>
          </div>
          <textarea
            rows={3}
            value={draft.extensionChallenge}
            onChange={(e) =>
              onUpdateDraft({
                extensionChallenge: e.target.value,
                status: "pending_review",
              })
            }
            className="w-full rounded-lg border border-violet-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          />
        </div>

        <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5">
          <label className="block text-xs font-bold text-amber-900 mb-1">
            🛡️ Teacher Safeguard & Verification Note
          </label>
          <input
            type="text"
            value={draft.humanNotes}
            onChange={(e) => onUpdateDraft({ humanNotes: e.target.value })}
            className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] text-slate-400">
            Editing resets approval status until re-confirmed.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRejectDraft}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              Reject Draft
            </button>
            <button
              type="button"
              onClick={onAcceptDraft}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-sm hover:bg-emerald-700 transition cursor-pointer"
            >
              ✓ Approve & Accept Draft
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}