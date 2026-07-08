import React from "react";
import { useWindowSize } from "~/hooks/useWindowSize";
import IOSPhotos from "~/components/ios/IOSPhotos";
import { mockupProjects } from "~/data/portfolioData";

export default function Mockup() {
  const { isMobile } = useWindowSize();

  // Desktop: Mount 3D Museum via iframe (TomPast gallery with instant load)
  if (!isMobile) {
    return (
      <iframe
        src="/3d-gallery/index.html"
        className="w-full h-full border-0"
        title="3D Mockup Gallery"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    );
  }

  // Mobile: Show iOS Photos grid with mockup projects only
  return <IOSPhotos projectsData={mockupProjects} />;
}
