"use client";

import { useState } from "react";
import { ResourceType, TeachingResource } from "@/lib/types";

interface ResourceOrganizerProps {
  resources: TeachingResource[];
  onAddResource: (
    title: string,
    type: ResourceType,
    tier: TeachingResource["tier"]
  ) => void;
  onToggleApproved: (id: string) => void;
  onDeleteResource: (id: string) => void;
}

const TYPE_ICONS: Record<ResourceType, string> = {
  slides: "📊",
  worksheet: "📝",
  reading: "📖",
  quiz: "✅",
};

export function ResourceOrganizer({
  resources,
  onAddResource,
  onToggleApproved,
  onDeleteResource,
}: ResourceOrganizerProps) {
  const [filterTier, setFilterTier] = useState<string>("All");
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState<ResourceType>("worksheet");
  const [newTier, setNewTier] = useState<TeachingResource["tier"]>("Core");

  const visibleResources =
    filterTier === "All"
      ? resources
      : resources.filter((r) => r.tier === filterTier);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddResource(newTitle.trim(), newType, newTier);
    setNewTitle("");
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
            3
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Classroom Resource Organizer
            </h2>
            <p className="text-xs text-slate-500">
              Filter materials by tier and mark classroom readiness.
            </p>
          </div>
        </div>

        <div className="flex gap-1 bg-slate-200/70 p-1 rounded-xl">
          {["All", "Foundational", "Core", "Extension"].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setFilterTier(tier)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                filterTier === tier
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <ul className="space-y-2">
          {visibleResources.map((res) => (
            <li
              key={res.id}
              className="p-3 rounded-xl border border-slate-200/80 hover:border-slate-300 bg-slate-50/30 flex items-center justify-between gap-3 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-base">{TYPE_ICONS[res.type]}</span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">
                    {res.title}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {res.type.toUpperCase()} • {res.tier} Tier
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleApproved(res.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    res.approved
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {res.approved ? "✓ Ready" : "Needs Check"}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteResource(res.id)}
                  title="Remove resource"
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 pt-1">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Add teaching material (e.g., Exit Ticket Quiz)..."
            className="flex-1 min-w-[180px] rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as ResourceType)}
            className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs bg-white text-slate-700"
          >
            <option value="worksheet">Worksheet</option>
            <option value="slides">Slides</option>
            <option value="reading">Reading</option>
            <option value="quiz">Quiz</option>
          </select>
          <select
            value={newTier}
            onChange={(e) =>
              setNewTier(e.target.value as TeachingResource["tier"])
            }
            className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs bg-white text-slate-700"
          >
            <option value="Foundational">Foundational</option>
            <option value="Core">Core</option>
            <option value="Extension">Extension</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
          >
            + Add Resource
          </button>
        </form>
      </div>
    </section>
  );
}