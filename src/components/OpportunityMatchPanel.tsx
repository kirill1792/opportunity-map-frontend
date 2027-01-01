import {
    useId,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";
import { Link } from "react-router-dom";

import { SKILL_OPTIONS } from "../constants/profileOptions";
import type {
    MatchCategory,
    MatchedSkill,
    MatchingResult,
    MissingSkill,
} from "../types/opportunity";

type OpportunityMatchPanelProps = {
    match: MatchingResult | null;
    deadline: string | null;
    hasUser: boolean;
};

type CategoryMeta = {
    label: string;
    description: string;
    icon: string;
    tone: "ready" | "almost" | "future" | "weak";
};

const CATEGORY_META: Record<MatchCategory, CategoryMeta> = {
    ready_now: {
        label: "Ready now",
        description: "Your profile is a strong match",
        icon: "✓",
        tone: "ready",
    },
    almost_ready: {
        label: "Almost ready",
        description: "Some preparation could strengthen your application",
        icon: "↗",
        tone: "almost",
    },
    long_term: {
        label: "Long-term goal",
        description: "Use this opportunity as a guide for your development",
        icon: "◎",
        tone: "future",
    },
    not_recommended: {
        label: "Not recommended right now",
        description: "Review the requirements and restrictions before applying",
        icon: "!",
        tone: "weak",
    },
};

const SCORE_LABELS: Array<{
    key: keyof Pick<
        MatchingResult,
        | "skill_score"
        | "interest_score"
        | "level_score"
        | "format_score"
        | "deadline_score"
        | "goal_score"
        | "effort_score"
    >;
    label: string;
}> = [
    { key: "skill_score", label: "Skills" },
    { key: "interest_score", label: "Interests" },
    { key: "level_score", label: "Experience" },
    { key: "format_score", label: "Format" },
    { key: "deadline_score", label: "Deadline" },
    { key: "goal_score", label: "Goals" },
    { key: "effort_score", label: "Workload" },
];

const SKILL_LABELS = new Map(
    SKILL_OPTIONS.map((option) => [option.value, option.label]),
);

function clampScore(score: number): number {
    return Math.min(100, Math.max(0, Math.round(score)));
}

function getSkillLabel(skill: string): string {
    return (
        SKILL_LABELS.get(skill as (typeof SKILL_OPTIONS)[number]["value"]) ??
        skill
            .replaceAll("_", " ")
            .replace(/(^|\s)\S/g, (letter) => letter.toUpperCase())
    );
}

function getDayWord(days: number): string {
    return Math.abs(days) === 1 ? "day" : "days";
}

function formatDeadlineDate(deadline: string | null): string | null {
    if (!deadline) {
        return null;
    }

    const date = new Date(deadline);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}

function getDeadlineCopy(
    daysLeft: number | null,
    deadline: string | null,
): { eyebrow: string; value: string } {
    if (daysLeft !== null) {
        if (daysLeft < 0) {
            return { eyebrow: "Deadline", value: "Passed" };
        }

        if (daysLeft === 0) {
            return { eyebrow: "Deadline", value: "Today" };
        }

        return {
            eyebrow: "Time remaining",
            value: `${daysLeft} ${getDayWord(daysLeft)}`,
        };
    }

    return {
        eyebrow: "Deadline",
        value: formatDeadlineDate(deadline) ?? "Not specified",
    };
}

function InsightCard({
                         title,
                         icon,
                         tone,
                         items,
                         emptyText,
                     }: {
    title: string;
    icon: string;
    tone: "positive" | "warning";
    items: string[];
    emptyText: string;
}) {
    const visibleItems = items.length > 0 ? items : [emptyText];

    return (
        <section className={`match-insight-card match-insight-${tone}`}>
            <div className="match-section-heading">
        <span className="match-section-icon" aria-hidden="true">
          {icon}
        </span>
                <h3>{title}</h3>
            </div>
            <ul className="match-insight-list">
                {visibleItems.map((item, index) => (
                    <li key={`${item}-${index}`}>
                        <span aria-hidden="true">{tone === "positive" ? "✓" : "!"}</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function MatchedSkillChip({ skill }: { skill: MatchedSkill }) {
    return (
        <div className="match-skill-chip match-skill-complete">
      <span className="match-skill-mark" aria-hidden="true">
        ✓
      </span>
            <span>
        <strong>{getSkillLabel(skill.skill)}</strong>
        <small>
          Your level: {skill.current_level}, required: {skill.required_level}
        </small>
      </span>
        </div>
    );
}

function MissingSkillRow({
                             skill,
                             niceToHave = false,
                         }: {
    skill: MissingSkill;
    niceToHave?: boolean;
}) {
    const currentProgress = Math.min(
        100,
        Math.round((skill.current_level / skill.required_level) * 100),
    );
    const style = {
        "--skill-progress": `${currentProgress}%`,
    } as CSSProperties;

    return (
        <div className={`match-skill-gap${niceToHave ? " is-optional" : ""}`}>
            <div className="match-skill-gap-copy">
                <div>
                    <strong>{getSkillLabel(skill.skill)}</strong>
                    {niceToHave && <span>Nice to have</span>}
                </div>
                <span>
          {skill.current_level} → {skill.required_level}
        </span>
            </div>
            <div className="match-skill-progress" aria-hidden="true">
                <span style={style} />
            </div>
        </div>
    );
}

function MatchSection({
                          title,
                          subtitle,
                          children,
                      }: {
    title: string;
    subtitle: string;
    children: ReactNode;
}) {
    return (
        <section className="match-detail-section">
            <div className="match-detail-section-heading">
                <h3>{title}</h3>
                <p>{subtitle}</p>
            </div>
            {children}
        </section>
    );
}

export function OpportunityMatchPanel({
                                          match,
                                          deadline,
                                          hasUser,
                                      }: OpportunityMatchPanelProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const detailsId = useId();

    if (!match) {
        return (
            <section className="opportunity-match-panel match-empty-state">
                <div className="match-empty-icon" aria-hidden="true">
                    ✦
                </div>
                <div className="match-empty-copy">
                    <span className="match-kicker">Personal match</span>
                    <h2>
                        {hasUser
                            ? "Create a profile to see your match"
                            : "Find out how well this opportunity fits you"}
                    </h2>
                    <p>
                        We compare your skills, interests, goals and available time,
                        then suggest steps to take before applying.
                    </p>
                </div>
                <Link
                    className="match-empty-action"
                    to={hasUser ? "/create-profile" : "/login"}
                >
                    {hasUser ? "Create profile" : "Sign in to see your match"}
                    <span aria-hidden="true">→</span>
                </Link>
            </section>
        );
    }

    const category = CATEGORY_META[match.category];
    const score = clampScore(match.total_score);
    const deadlineCopy = getDeadlineCopy(match.days_left, deadline);
    const scoreStyle = {
        "--match-angle": `${score * 3.6}deg`,
    } as CSSProperties;
    const availableScores = SCORE_LABELS.flatMap(({ key, label }) => {
        const value = match[key];
        return value === null ? [] : [{ key, label, value: clampScore(value) }];
    });
    const hasSkillData =
        match.matched_skills.length > 0 ||
        match.missing_skills.length > 0 ||
        match.nice_missing_skills.length > 0;
    const eligibilityCopy =
        match.eligibility_status === "eligible"
            ? "Basic eligibility requirements met"
            : match.eligibility_status === "ineligible"
                ? "Eligibility restrictions apply"
                : "Review eligibility requirements manually";

    return (
        <section
            className={`opportunity-match-panel match-tone-${category.tone}${
                isExpanded ? " is-expanded" : ""
            }`}
        >
            <button
                className="match-summary-button"
                type="button"
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                onClick={() => setIsExpanded((current) => !current)}
            >
        <span className="match-score-group">
          <span className="match-score-ring" style={scoreStyle}>
            <strong>{score}%</strong>
          </span>
          <span className="match-summary-copy">
            <span className="match-kicker">Personal match</span>
            <strong>Match Score</strong>
          </span>
        </span>

                <span className="match-summary-status">
          <span className="match-status-icon" aria-hidden="true">
            {category.icon}
          </span>
          <span>
            <small>Your match</small>
            <strong>{category.label}</strong>
            <span>{category.description}</span>
          </span>
        </span>

                <span
                    className={`match-summary-deadline${
                        match.is_urgent ? " is-urgent" : ""
                    }`}
                >
          <small>{deadlineCopy.eyebrow}</small>
          <strong>{deadlineCopy.value}</strong>
                    {match.is_urgent && <span>Apply soon</span>}
        </span>

                <span className="match-summary-action">
          {isExpanded ? "Hide details" : "View details"}
                    <span className="match-chevron" aria-hidden="true">
            ↓
          </span>
        </span>
            </button>

            <div className="match-expanded-content" id={detailsId} hidden={!isExpanded}>
                <div className="match-expanded-intro">
                    <div>
                        <span className="match-kicker">Recommendation breakdown</span>
                        <h2>How this opportunity matches your profile</h2>
                    </div>
                    <span
                        className={`match-eligibility match-eligibility-${match.eligibility_status}`}
                    >
            <span aria-hidden="true" />
                        {eligibilityCopy}
          </span>
                </div>

                <div className="match-insights-grid">
                    <InsightCard
                        title="Why it fits"
                        icon="✦"
                        tone="positive"
                        items={match.reasons}
                        emptyText="No clear advantages yet. Review the skills and next steps below."
                    />
                    <InsightCard
                        title="Things to consider"
                        icon="!"
                        tone="warning"
                        items={match.warnings}
                        emptyText="No major concerns identified."
                    />
                </div>

                {hasSkillData && (
                    <MatchSection
                        title="Your skills"
                        subtitle="Which requirements you meet and what you can improve"
                    >
                        <div className="match-skills-layout">
                            {match.matched_skills.length > 0 && (
                                <div className="match-skill-column">
                                    <h4>Matched skills</h4>
                                    <div className="match-skill-stack">
                                        {match.matched_skills.map((skill) => (
                                            <MatchedSkillChip
                                                key={`${skill.requirement}-${skill.skill}`}
                                                skill={skill}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {(match.missing_skills.length > 0 ||
                                match.nice_missing_skills.length > 0) && (
                                <div className="match-skill-column">
                                    <h4>Skills to improve</h4>
                                    <div className="match-skill-stack">
                                        {match.missing_skills.map((skill) => (
                                            <MissingSkillRow
                                                key={`required-${skill.skill}`}
                                                skill={skill}
                                            />
                                        ))}
                                        {match.nice_missing_skills.map((skill) => (
                                            <MissingSkillRow
                                                key={`optional-${skill.skill}`}
                                                skill={skill}
                                                niceToHave
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </MatchSection>
                )}

                {match.next_steps.length > 0 && (
                    <MatchSection
                        title="Next steps"
                        subtitle="A short plan to help you prepare your application"
                    >
                        <ol className="match-next-steps">
                            {match.next_steps.map((step, index) => (
                                <li key={`${step}-${index}`}>
                                    <span>{index + 1}</span>
                                    <p>{step}</p>
                                </li>
                            ))}
                        </ol>
                    </MatchSection>
                )}

                {availableScores.length > 0 && (
                    <MatchSection
                        title="Score breakdown"
                        subtitle="Each factor is scored separately; unavailable factors do not lower your score"
                    >
                        <div className="match-score-breakdown">
                            {availableScores.map(({ key, label, value }) => {
                                const style = {
                                    "--score-progress": `${value}%`,
                                } as CSSProperties;

                                return (
                                    <div className="match-score-row" key={key}>
                                        <div>
                                            <span>{label}</span>
                                            <strong>{value}%</strong>
                                        </div>
                                        <div className="match-score-track" aria-hidden="true">
                                            <span style={style} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </MatchSection>
                )}
            </div>
        </section>
    );
}
