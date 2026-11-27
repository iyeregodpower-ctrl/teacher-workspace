export type PublishStatus = "draft" | "in_review" | "published";

export type ResourceType = "worksheet" | "slides" | "reading" | "quiz";

export interface TeachingResource {
  id: string;
  title: string;
  type: ResourceType;
  tier: "Foundational" | "Core" | "Extension";
  approved: boolean;
}

export interface DifferentiationDraft {
  id: string;
  foundationalSupport: string;
  coreActivity: string;
  extensionChallenge: string;
  humanNotes: string;
  status: "pending_review" | "accepted" | "rejected";
  generatedAt: string;
}

export interface LessonPlan {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  objectives: string;
  classNeeds: string;
  status: PublishStatus;
  updatedAt: string;
  draft: DifferentiationDraft | null;
  resources: TeachingResource[];
}