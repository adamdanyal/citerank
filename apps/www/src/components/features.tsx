import type { FeatureGraphicKey } from "@/data/features";
import { type AppScreen, AppShot } from "./app-shot";
import { FeatureMock } from "./feature-graphics";

export function featurePath(slug: string) {
	return `/features/${slug}`;
}

/** A feature's screen. The container lets the screen lay itself out by the room it is given, not by the window's width. */
export function FeatureGraphic({
	graphic,
	tool,
	className = "",
}: {
	graphic: FeatureGraphicKey;
	tool?: string;
	className?: string;
}) {
	return (
		<div className={`@container min-w-0 ${className}`}>
			<FeatureMock graphic={graphic} tool={tool} />
		</div>
	);
}

const REAL_SCREEN: Partial<Record<FeatureGraphicKey, AppScreen>> = {
	workspace: "overview",
	prompts: "prompts",
	suggestions: "suggestions",
	"fan-out": "fanout",
	mentions: "mentions",
	citations: "citations",
	traffic: "traffic",
	shopping: "shopping",
	actions: "actions",
	audit: "audit",
	competitors: "competitors",
	opportunities: "content",
	editor: "editor",
	plan: "plan",
	chat: "chat",
	agents: "agents",
	skills: "skills",
};

/** The top of a feature's page: the app's own screen where one was photographed, the drawn one otherwise. */
export function FeatureScreen({ graphic, tool }: { graphic: FeatureGraphicKey; tool?: string }) {
	const screen = REAL_SCREEN[graphic];
	return screen ? (
		<AppShot screen={screen} shape="beside" priority wideOnly />
	) : (
		<FeatureGraphic graphic={graphic} tool={tool} />
	);
}
