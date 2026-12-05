import type { ReactNode } from "react";
import type { FeatureFigure } from "@/data/features";
import { INSIGHT_FIGURES } from "./figures";
import { ACTION_FIGURES } from "./figures-actions";
import { CITATION_FIGURES } from "./figures-citations";

const FIGURES: Record<FeatureFigure, () => ReactNode> = {
	...INSIGHT_FIGURES,
	...CITATION_FIGURES,
	...ACTION_FIGURES,
};

/** One drawn sample, by its name in the page's data. */
export function Figure({ name }: { name: FeatureFigure }) {
	const Drawn = FIGURES[name];
	return <Drawn />;
}
