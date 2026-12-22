import { createFileRoute } from "@tanstack/react-router";
import { productFeatures } from "@/data/features";
import {
	CUSTOM_PLAN,
	ENTRY_PLAN,
	firstCheckTools,
	planTools,
	STARTER_PLAN,
	TOOL_COUNT,
	TOP_PLAN,
	toolNames,
	usd,
} from "@/data/product";
import { GLOSSARY_PATH } from "@/lib/glossary-paths";
import { SITE_URL } from "@/lib/seo";

const featureLinks = productFeatures
	.map((f) => `  - [${f.name}](${SITE_URL}/features/${f.slug}): ${f.summary}`)
	.join("\n");

// Curated llms.txt for the marketing site, following the llmstxt.org convention:
// an H1, a one-paragraph summary, a short positioning blurb, then sections of
// annotated links. The full text of the documentation lives at /llms-full.txt.
const llmsTxt = `# CiteRank.com

> CiteRank.com is an AI visibility tracker. Track how AI answer engines like ${toolNames(planTools(TOP_PLAN))} talk about your brand: monitor mentions and sentiment, analyze citations, and benchmark competitors. Because CiteRank.com keeps every answer in full and bills month to month, you can check every number and you're never locked in.

CiteRank.com is answer engine optimization (AEO), also called generative engine optimization (GEO), without the black box. On a schedule, it runs your prompts across the AI tools you choose, then measures how often your brand appears, how the answers describe it, which competitors show up alongside it, and which sources the models cite. The methodology is documented and every answer is kept in full, so each number is something you can independently verify. It then lists what to do next. CiteRank.com is a trading name of Danx Digital Limited, registered in the United Kingdom, and was founded by Adam Danyal and Julia Danyal. Plans: ${ENTRY_PLAN.name} ${usd(ENTRY_PLAN.monthlyUsd)}/month (${toolNames(planTools(ENTRY_PLAN))}, checked every 7 days, to look at only), ${STARTER_PLAN.name} ${usd(STARTER_PLAN.monthlyUsd)}/month and ${TOP_PLAN.name} ${usd(TOP_PLAN.monthlyUsd)}/month (checked every day, with AI agents that write and update pages), and custom plans from ${usd(CUSTOM_PLAN.fromMonthlyUsd)}/month. Every account starts with one free first check and no card. No trial: billed monthly or yearly from the first day, cancel any time.

## Product

- [CiteRank.com](${SITE_URL}/): Know how AI talks about your brand: track visibility across ${TOOL_COUNT} AI tools, monitor mentions, analyze citations, and benchmark competitors.
- [Platform](${SITE_URL}/platform): The whole product in one page: tracking, analytics, a ranked list of work, and AI agents.
- [Why CiteRank.com](${SITE_URL}/why-citerank): What the product measures, what it does about it, and how to check both yourself.
- [How we collect AI answers](${SITE_URL}/ai-visibility-methodology): Where the answers come from, how often they are asked, and how the visibility score is built.
- [From data to done](${SITE_URL}/actionable-ai-visibility): How a change in the answers becomes a ranked task, a draft and an approved fix.
- [Measured results](${SITE_URL}/ai-visibility-results): How AI answers link to visits, revenue and deals, the KPIs you can set goals for, and how a change is measured against prompts left alone.
- [Cost calculator](${SITE_URL}/ai-visibility-cost-calculator): What one AI answer costs for your number of questions and AI tools.
- [Platform](${SITE_URL}/platform): Visibility dashboard, per-prompt and per-model tracking, share of voice, sentiment analysis, query fan-out, citation analysis, ranked opportunities, prompt management, full responses, and long-term trends.
${featureLinks}
- [Pricing](${SITE_URL}/pricing): Three self-serve plans from ${usd(ENTRY_PLAN.monthlyUsd)}/month after a free first check with no card, add-ons, and custom plans from ${usd(CUSTOM_PLAN.fromMonthlyUsd)}/month.
- [Free AI visibility report](${SITE_URL}/free-ai-visibility-report): A free report, read online in the account, of how ${toolNames(firstCheckTools())} answer up to ${ENTRY_PLAN.prompts} buyer questions about a company: how often they name it, who they name instead and which sites they cite. No card.
- [About](${SITE_URL}/about): Company facts, founders, pricing, contract terms, and how the team works.
- [Support](${SITE_URL}/support): How to reach the team by chat or email, plus the LinkedIn community.

## Documentation

- [Documentation](${SITE_URL}/docs.md): Introduction to CiteRank.com, the AI visibility tracker.
- [Quick Start](${SITE_URL}/docs/getting-started.md): Sign up, choose a plan, add your brand, and read your first AI visibility results.
- [User Guide](${SITE_URL}/docs/user-guide.md): A complete walkthrough, from first login to daily visibility tracking, prompts, citations, competitors, and reports.
- [API Reference](${SITE_URL}/docs/api.md): The metrics API, webhooks and how to sign requests.
- [MCP Server](${SITE_URL}/docs/api/mcp.md): Connect Claude, ChatGPT or another AI app to your CiteRank.com data over the Model Context Protocol.
- [llms-full.txt](${SITE_URL}/llms-full.txt): The full text of all CiteRank.com documentation in a single file.

## Resources

- [AI Visibility Tool Directory](${SITE_URL}/ai-visibility-tools): Compare 100+ AI visibility and answer engine optimization tools, with a feature matrix, pricing, and head-to-head comparisons with CiteRank.com.
- [Answer Engine Optimization](${SITE_URL}/answer-engine-optimization): What AEO is, how it differs from SEO, how AI answer engines decide what to cite, and what to measure.
- [Generative Engine Optimization](${SITE_URL}/generative-engine-optimization): What GEO means, how it differs from SEO and AEO, what the research says works, and how to measure it.
- [AI Search Guides](${SITE_URL}/ai-search): How ChatGPT, Perplexity, Google AI Overviews, and other AI tools choose what to cite.
- [Comparisons](${SITE_URL}/compare): CiteRank.com beside other AI visibility tools, from facts read on each tool's own site with the date they were checked.
- [Integrations](${SITE_URL}/integration): What CiteRank.com connects to: CMS, analytics, stores, Slack, HubSpot, webhooks and the MCP server.
- [Solutions](${SITE_URL}/solutions): How each team uses CiteRank.com, and the jobs it is used for.
- [Industries](${SITE_URL}/industries): What buyers ask AI in 12 industries, and how to be named in the answers.
- [Blog](${SITE_URL}/blog): Research on how AI answer engines choose and cite sources.
- [AI Visibility Glossary](${SITE_URL}${GLOSSARY_PATH}): Definitions of the terms used in AI search.
- [AI Search Statistics](${SITE_URL}/statistics): Sourced statistics on AI search.

## Optional

- [X / Twitter](https://x.com/tryciterank): Product updates and AI visibility insights.
- [LinkedIn](https://www.linkedin.com/company/citerank): Company updates from CiteRank.com.
`;

export const Route = createFileRoute("/llms.txt")({
	server: {
		handlers: {
			GET() {
				return new Response(llmsTxt, {
					headers: { "Content-Type": "text/plain; charset=utf-8" },
				});
			},
		},
	},
});
