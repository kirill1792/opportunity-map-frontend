const OPPORTUNITY_TYPE_LABELS: Record<string, string> = {
  internship: "Internship",
  hackathon: "Hackathon",
  research: "Research",
  research_program: "Research program",
  summer_school: "Summer school",
  grant: "Grant",
  competition: "Competition",
  open_source: "Open source",
  open_source_project: "Open-source project",
  course: "Course",
  conference: "Conference",
  junior_job: "Junior job",
  trainee_program: "Trainee program",
};

const OPPORTUNITY_FORMAT_LABELS: Record<string, string> = {
  online: "Online",
  offline: "Offline",
  hybrid: "Hybrid",
};

const OPPORTUNITY_LEVEL_LABELS: Record<string, string> = {
  any: "Any level",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const OPPORTUNITY_TYPE_ICONS: Record<string, string> = {
  internship: "💼",
  hackathon: "⚡",
  research: "🔬",
  research_program: "🔬",
  summer_school: "☀️",
  grant: "🎓",
  competition: "🏆",
  open_source: "⌘",
  open_source_project: "⌘",
  course: "📚",
  conference: "🎤",
  junior_job: "💻",
  trainee_program: "🚀",
};

function humanizeValue(value: string): string {
  return value
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getOpportunityTypeLabel(type: string): string {
  return OPPORTUNITY_TYPE_LABELS[type] ?? humanizeValue(type);
}

export function getOpportunityFormatLabel(format: string): string {
  return OPPORTUNITY_FORMAT_LABELS[format] ?? humanizeValue(format);
}

export function getOpportunityLevelLabel(level: string): string {
  return OPPORTUNITY_LEVEL_LABELS[level] ?? humanizeValue(level);
}

export function getOpportunityFallbackIcon(type: string): string {
  return OPPORTUNITY_TYPE_ICONS[type] ?? "✦";
}

export function formatOpportunityDate(value: string | null): string | null {
  if (!value) {
    return null;
  }

  const datePart = value.slice(0, 10);
  const [year, month, day] = datePart.split("-").map(Number);

  if (!year || !month || !day) {
    return value;
  }

  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
