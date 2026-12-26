import { useState } from "react";

import { article, videos } from "../../data/portfolio";
import { useReveal } from "../../hooks/use-reveal";
import { productionSectionContent } from "./production-section.content";

export function useProductionSection() {
  const sectionRef = useReveal<HTMLElement>();
  const featured = videos.items.find((item) => item.id === videos.featuredId) ?? videos.items[0]!;
  const [activeId, setActiveId] = useState(featured.youtubeId);
  const [playing, setPlaying] = useState(false);
  const active = videos.items.find((item) => item.youtubeId === activeId) ?? featured;

  const selectVideo = (youtubeId: string) => {
    setActiveId(youtubeId);
    setPlaying(true);
  };

  return {
    sectionRef,
    content: productionSectionContent,
    article,
    items: videos.items,
    active,
    playing,
    selectVideo,
    startPlaying: () => setPlaying(true),
  };
}
