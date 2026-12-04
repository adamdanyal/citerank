import type { FeatureGraphicKey } from "@/data/features";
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
