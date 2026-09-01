import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getOpportunity } from "../api/opportunityApi";
import { OpportunityImage } from "../components/OpportunityImage";
import { OpportunityMatchPanel } from "../components/OpportunityMatchPanel";
import {
  formatOpportunityDate,
  getOpportunityFormatLabel,
  getOpportunityLevelLabel,
  getOpportunityTypeLabel,
} from "../constants/opportunityPresentation";
import type { Opportunity } from "../types/opportunity";

type DetailItemProps = {
  label: string;
  value: string | null;
};

function DetailItem({ label, value }: DetailItemProps) {
  if (!value) {
    return null;
  }

  return (
      <div className="opportunity-detail-item">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
  );
}

function SkillList({
                     title,
                     skills,
                   }: {
  title: string;
  skills: Record<string, number>;
}) {
  const entries = Object.entries(skills);

  if (entries.length === 0) {
    return null;
  }

  return (
      <section className="opportunity-detail-section">
        <h2>{title}</h2>
        <div className="opportunity-skill-list">
          {entries.map(([skill, level]) => (
              <div className="opportunity-skill-row" key={skill}>
                <span>{skill}</span>
                <strong>{level}/5</strong>
              </div>
          ))}
        </div>
      </section>
  );
}

export function OpportunityDetailsPage() {
  const navigate = useNavigate();
  const { opportunityId } = useParams();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;
    const numericOpportunityId = Number(opportunityId);

    if (!Number.isInteger(numericOpportunityId) || numericOpportunityId <= 0) {
      setError("Invalid opportunity ID");
      setIsLoading(false);
      return () => {
        isCancelled = true;
      };
    }

    async function loadOpportunity() {
      try {
        setIsLoading(true);
        setError("");
        const loadedOpportunity = await getOpportunity(
            numericOpportunityId,
            localStorage.getItem("user_id"),
        );

        if (!isCancelled) {
          setOpportunity(loadedOpportunity);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(
              err instanceof Error
                  ? err.message
                  : "Failed to load opportunity",
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadOpportunity();

    return () => {
      isCancelled = true;
    };
  }, [opportunityId]);

  if (isLoading) {
    return (
        <main className="page-shell catalog-shell">
          <section className="catalog-container">
            <div className="catalog-state-card" role="status">
              <div className="loading-spinner" aria-hidden="true" />
              <h2>Loading opportunity...</h2>
            </div>
          </section>
        </main>
    );
  }

  if (error || !opportunity) {
    return (
        <main className="page-shell catalog-shell">
          <section className="catalog-container">
            <button
                className="back-link"
                type="button"
                onClick={() => navigate("/opportunities")}
            >
              ← Back to catalog
            </button>
            <div className="catalog-state-card catalog-state-error" role="alert">
              <h2>Opportunity not found</h2>
              <p>{error || "This opportunity is unavailable."}</p>
            </div>
          </section>
        </main>
    );
  }

  const deadline = formatOpportunityDate(opportunity.deadline);
  const startDate = formatOpportunityDate(opportunity.start_date);
  const endDate = formatOpportunityDate(opportunity.end_date);
  const paidLabel =
      opportunity.is_paid === null
          ? null
          : opportunity.is_paid
              ? "Paid"
              : "Unpaid";

  return (
      <main className="page-shell catalog-shell">
        <article className="catalog-container opportunity-detail-card">
          <button
              className="back-link"
              type="button"
              onClick={() => navigate("/opportunities")}
          >
            ← Back to catalog
          </button>

          <div className="opportunity-detail-hero">
            <OpportunityImage
                className="opportunity-detail-image"
                imageUrl={opportunity.image_url}
                opportunityType={opportunity.type}
                title={opportunity.title}
            />

            <div className="opportunity-detail-intro">
              <div className="opportunity-card-badges">
              <span className="opportunity-badge opportunity-badge-primary">
                {getOpportunityTypeLabel(opportunity.type)}
              </span>
                <span className="opportunity-badge">
                {getOpportunityFormatLabel(opportunity.format)}
              </span>
                <span className="opportunity-badge">
                {getOpportunityLevelLabel(opportunity.level)}
              </span>
              </div>

              <h1 className="opportunity-detail-title">{opportunity.title}</h1>

              {deadline && (
                  <p className="opportunity-detail-deadline">
                    Application deadline: <strong>{deadline}</strong>
                  </p>
              )}

              <a
                  className="button primary opportunity-source-link"
                  href={opportunity.source_url}
                  target="_blank"
                  rel="noreferrer"
              >
                Open official page
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>

          <div className="opportunity-detail-layout">
            <div className="opportunity-detail-main">
              <section className="opportunity-detail-section">
                <h2>About this opportunity</h2>
                <p className="opportunity-detail-description">
                  {opportunity.description || "No description has been added yet."}
                </p>
              </section>

              {opportunity.eligibility && (
                  <section className="opportunity-detail-section">
                    <h2>Eligibility</h2>
                    <p className="opportunity-detail-description">
                      {opportunity.eligibility}
                    </p>
                  </section>
              )}

              <SkillList
                  title="Required skills"
                  skills={opportunity.required_skills}
              />
              <SkillList
                  title="Nice-to-have skills"
                  skills={opportunity.nice_to_have_skills}
              />

              {opportunity.tags.length > 0 && (
                  <section className="opportunity-detail-section">
                    <h2>Tags</h2>
                    <div className="readonly-chip-grid">
                      {opportunity.tags.map((tag) => (
                          <span className="readonly-chip" key={tag}>
                      {tag}
                    </span>
                      ))}
                    </div>
                  </section>
              )}

              <OpportunityMatchPanel
                  match={opportunity.match}
                  deadline={opportunity.deadline}
                  hasUser={Boolean(localStorage.getItem("user_id"))}
              />
            </div>

            <aside className="opportunity-detail-sidebar">
              <h2>Key information</h2>
              <div className="opportunity-detail-info-grid">
                <DetailItem label="Field" value={opportunity.field} />
                <DetailItem label="Location" value={opportunity.location} />
                <DetailItem label="Language" value={opportunity.language} />
                <DetailItem label="Compensation" value={paidLabel} />
                <DetailItem
                    label="Estimated effort"
                    value={
                      opportunity.estimated_effort === null
                          ? null
                          : `${opportunity.estimated_effort} hours/week`
                    }
                />
                <DetailItem label="Start date" value={startDate} />
                <DetailItem label="End date" value={endDate} />
                <DetailItem label="Deadline" value={deadline} />
              </div>
            </aside>
          </div>
        </article>
      </main>
  );
}
