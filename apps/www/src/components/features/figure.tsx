import type { ReactNode } from "react";
import type { FeatureFigure } from "@/data/features";
import { INSIGHT_FIGURES } from "./figures";
import { ACTION_FIGURES } from "./figures-actions";
import { AGENT_FIGURES } from "./figures-agents";
import { AUDIT_FIGURES } from "./figures-audit";
import { CHAT_FIGURES } from "./figures-chat";
import { CITATION_FIGURES } from "./figures-citations";
import { CONTENT_FIGURES } from "./figures-content";
import { FANOUT_FIGURES } from "./figures-fanout";
import { IDEA_FIGURES } from "./figures-ideas";
import { INTEL_FIGURES } from "./figures-intel";
import { MENTION_FIGURES } from "./figures-mentions";
import { PLAN_FIGURES } from "./figures-plan";
import { PROMPT_FIGURES } from "./figures-prompts";
import { SHOPPING_FIGURES } from "./figures-shopping";
import { TRAFFIC_FIGURES } from "./figures-traffic";

const FIGURES: Record<FeatureFigure, () => ReactNode> = {
	...INSIGHT_FIGURES,
	...CITATION_FIGURES,
	...ACTION_FIGURES,
	...CONTENT_FIGURES,
	...MENTION_FIGURES,
	...PROMPT_FIGURES,
	...TRAFFIC_FIGURES,
	...CHAT_FIGURES,
	...AGENT_FIGURES,
	...SHOPPING_FIGURES,
	...AUDIT_FIGURES,
	...INTEL_FIGURES,
	...PLAN_FIGURES,
	...IDEA_FIGURES,
	...FANOUT_FIGURES,
};

/** One drawn sample, by its name in the page's data. */
export function Figure({ name }: { name: FeatureFigure }) {
	const Drawn = FIGURES[name];
	return <Drawn />;
}
