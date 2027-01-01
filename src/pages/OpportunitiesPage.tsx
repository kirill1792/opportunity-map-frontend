import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getOpportunities } from "../api/opportunityApi";
import { OpportunityCard } from "../components/OpportunityCard";
import type { Opportunity } from "../types/opportunity";

export function OpportunitiesPage() {
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadOpportunities() {
      try {
        setIsLoading(true);
        setError("");
        const loadedOpportunities = await getOpportunities();

        if (!isCancelled) {
          setOpportunities(loadedOpportunities);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load opportunities",
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadOpportunities();

    return () => {
      isCancelled = true;
    };
  }, []);

  function handleBack() {
    const hasProfile = Boolean(localStorage.getItem("user_id"));
    navigate(hasProfile ? "/profile" : "/login");
  }

  return (
    <main className="page-shell catalog-shell">
      <section className="catalog-container">
        <header className="catalog-header">
          <div>
            <button className="back-link" type="button" onClick={handleBack}>
              {localStorage.getItem("user_id") ? "← Profile" : "Sign in"}
            </button>
            <div className="hero-badge">Opportunity catalog</div>
            <h1 className="catalog-title">Find your next opportunity</h1>
            <p className="page-subtitle catalog-subtitle">
              Explore internships, hackathons, research programs and other
              activities collected for students.
            </p>
          </div>

          {!isLoading && !error && (
            <div className="catalog-count">
              <strong>{opportunities.length}</strong>
              <span>
                {opportunities.length === 1 ? "opportunity" : "opportunities"}
              </span>
            </div>
          )}
        </header>

        {isLoading && (
          <div className="catalog-state-card" role="status">
            <div className="loading-spinner" aria-hidden="true" />
            <h2>Loading opportunities...</h2>
            <p>The catalog is being fetched from the backend.</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="catalog-state-card catalog-state-error" role="alert">
            <h2>Could not load the catalog</h2>
            <p>{error}</p>
            <button
              className="button primary small"
              type="button"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && opportunities.length === 0 && (
          <div className="catalog-state-card">
            <h2>No active opportunities yet</h2>
            <p>Add the first opportunity through Swagger or an HTTP request.</p>
          </div>
        )}

        {!isLoading && !error && opportunities.length > 0 && (
          <div className="opportunity-grid">
            {opportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
