import type { ReactNode } from "react";
import type { FeatureFigure } from "@/data/features";
import { INSIGHT_FIGURES } from "./figures";

const FIGURES: Record<FeatureFigure, () => ReactNode> = {
	...INSIGHT_FIGURES,
};

/** One drawn sample, by its name in the page's data. */
export function Figure({ name }: { name: FeatureFigure }) {
	const Drawn = FIGURES[name];
	return <Drawn />;
}
