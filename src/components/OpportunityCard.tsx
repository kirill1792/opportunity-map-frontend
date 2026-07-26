import { Link } from "react-router-dom";

import {
  formatOpportunityDate,
  getOpportunityFormatLabel,
  getOpportunityTypeLabel,
} from "../constants/opportunityPresentation";
import type { Opportunity } from "../types/opportunity";
import { OpportunityImage } from "./OpportunityImage";

type OpportunityCardProps = {
  opportunity: Opportunity;
};

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const deadline = formatOpportunityDate(opportunity.deadline);

  return (
    <article className="opportunity-card">
      <OpportunityImage
        className="opportunity-card-image"
        imageUrl={opportunity.image_url}
        opportunityType={opportunity.type}
        title={opportunity.title}
      />

      <div className="opportunity-card-content">
        <div className="opportunity-card-badges">
          <span className="opportunity-badge opportunity-badge-primary">
            {getOpportunityTypeLabel(opportunity.type)}
          </span>
          <span className="opportunity-badge">
            {getOpportunityFormatLabel(opportunity.format)}
          </span>
        </div>

        <h2 className="opportunity-card-title">{opportunity.title}</h2>

        <p className="opportunity-card-description">
          {opportunity.description || "More details will be added soon."}
        </p>

        <div className="opportunity-card-footer">
          <span className={deadline ? "deadline-text" : "deadline-text muted"}>
            {deadline ? `Deadline: ${deadline}` : "Deadline not specified"}
          </span>

          <Link
            className="opportunity-card-link"
            to={`/opportunities/${opportunity.id}`}
          >
            View details
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
