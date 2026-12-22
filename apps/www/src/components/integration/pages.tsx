import { PageShell } from "@/components/citerank/v2/shell";
import { ClosingBand } from "@/components/site-page-kit";
import { type Integration, type IntegrationCard, NOT_CONNECTED } from "@/data/integrations";
import { GrowthScene } from "./growth";
import { IntegrationMarks } from "./marks";
import { Article, DetailHero, GridSection, IndexHero, MoreIntegrations, NotConnectedSection } from "./parts";

const FROM = "marketing-page-cta";

/*
 * One integration's page, in order: its mark and what it is, its own text as
 * an article (what it does, the steps, its facts at a glance, its questions),
 * the other integrations, what winning a question brings with the start button, and
 * the sign-up.
 */
export function IntegrationPage({ integration, others }: { integration: Integration; others: IntegrationCard[] }) {
	return (
		<PageShell>
			<IntegrationMarks />
			<DetailHero integration={integration} from={FROM} />
			<Article integration={integration} />
			<MoreIntegrations cards={others} />
			<GrowthScene line={integration.closing.title} text={integration.closing.text} from={FROM} />
			<ClosingBand from={FROM} />
		</PageShell>
	);
}

/*
 * The index, in order: the offer over the marks of what it connects to, a
 * card for each integration, what is not connected yet and how to ask for it,
 * and the sign-up.
 */
export function IntegrationIndexPage({ cards }: { cards: IntegrationCard[] }) {
	return (
		<PageShell>
			<IntegrationMarks />
			<IndexHero cards={cards} />
			<GridSection title="Connect your tools to your AI visibility data" cards={cards} />
			<NotConnectedSection items={NOT_CONNECTED} />
			<ClosingBand from={FROM} />
		</PageShell>
	);
}
