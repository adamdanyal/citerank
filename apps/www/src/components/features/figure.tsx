import type { ReactNode } from "react";
import type { FeatureFigure } from "@/data/features";
import { INSIGHT_FIGURES } from "./figures";
import { ACTION_FIGURES } from "./figures-actions";
import { CITATION_FIGURES } from "./figures-citations";
import { CONTENT_FIGURES } from "./figures-content";
import { MENTION_FIGURES } from "./figures-mentions";
import { PROMPT_FIGURES } from "./figures-prompts";
import { TRAFFIC_FIGURES } from "./figures-traffic";

const FIGURES: Record<FeatureFigure, () => ReactNode> = {
	...INSIGHT_FIGURES,
	...CITATION_FIGURES,
	...ACTION_FIGURES,
	...CONTENT_FIGURES,
	...MENTION_FIGURES,
	...PROMPT_FIGURES,
	...TRAFFIC_FIGURES,
};

/** One drawn sample, by its name in the page's data. */
export function Figure({ name }: { name: FeatureFigure }) {
	const Drawn = FIGURES[name];
	return <Drawn />;
}
