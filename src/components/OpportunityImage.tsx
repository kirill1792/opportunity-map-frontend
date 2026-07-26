import { useEffect, useState } from "react";

import { getOpportunityFallbackIcon } from "../constants/opportunityPresentation";

type OpportunityImageProps = {
  imageUrl: string | null;
  opportunityType: string;
  title: string;
  className?: string;
};

export function OpportunityImage({
  imageUrl,
  opportunityType,
  title,
  className = "",
}: OpportunityImageProps) {
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [imageUrl]);

  if (!imageUrl || hasImageError) {
    return (
      <div
        className={`opportunity-image-fallback ${className}`.trim()}
        aria-label={`No image for ${title}`}
        role="img"
      >
        <span aria-hidden="true">
          {getOpportunityFallbackIcon(opportunityType)}
        </span>
      </div>
    );
  }

  return (
    <img
      className={`opportunity-image ${className}`.trim()}
      src={imageUrl}
      alt={title}
      loading="lazy"
      onError={() => setHasImageError(true)}
    />
  );
}
