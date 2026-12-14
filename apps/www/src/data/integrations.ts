import type { AppScreen } from "@/components/app-shot";
import type { IndexCard } from "@/data/compare";
import { TOP_PLAN } from "@/data/product";
import type { Point } from "@/data/solutions";
import type { FaqItem } from "@/lib/faqs";

/*
 * The integration pages: one for each thing the product connects to today.
 * Every statement comes from the product's own help pages, and the plan named
 * is the plan that help page gives. A tool the product does not connect to yet
 * has no page here; NOT_CONNECTED names the ones people ask about.
 */

export type IntegrationGroup = "cms" | "analytics" | "stores" | "alerts" | "workflow";

export const GROUP_LABELS: Record<IntegrationGroup, string> = {
	cms: "CMS and publishing",
	analytics: "Search and analytics",
	stores: "Stores",
	alerts: "Alerts and CRM",
	workflow: "Workflow and AI assistants",
};

export interface GlanceRow {
	label: string;
	value: string;
}

export interface Integration {
	slug: string;
	name: string;
	group: IntegrationGroup;
	/** The page's h1. */
	title: string;
	metaTitle: string;
	metaDescription: string;
	lede: string;
	/** One sentence for the index card and the at-a-glance section. */
	summary: string;
	does: {
		title: string;
		cards: Point[];
		/** What is read through the connection, a line each, under the cards. */
		reads?: { lede: string; items: Point[] };
		/** One more head and its text, closing the section. */
		after?: Point;
	};
	flow: {
		title: string;
		lede: string;
		steps: Point[];
		/** The app screen pictured over the steps. */
		screen?: AppScreen;
		/** The clicks from the settings to a working connection, in order. */
		path?: string[];
		/** The help page with the whole set-up. */
		guide?: { label: string; href: string };
	};
	glance: GlanceRow[];
	faqs: FaqItem[];
	closing: { title: string; text: string };
}

const GROWTH = TOP_PLAN.name;
const EVERY_PLAN = "Every plan";
const WHO_CONNECTS: GlanceRow = { label: "Who can connect", value: "Admins and managers" };

const SHOPPING_CARD: Point = {
	title: "Your products in AI shopping answers",
	text: `On ${GROWTH}, see which of your products AI shopping answers show, and why some are missing.`,
};

const SHOPPING_STEP: Point = {
	title: "Read the results",
	text: `The product reports under Visibility use the catalog, on ${GROWTH}.`,
};

const SEND_STEP: Point = {
	title: "Send a page",
	text: "From the editor or the library, one page or up to 25 at once.",
};

export const integrations: Integration[] = [
	{
		slug: "wordpress",
		name: "WordPress",
		group: "cms",
		title: "Send pages to WordPress as drafts",
		metaTitle: "WordPress Integration: Send Pages as Drafts · CiteRank.com",
		metaDescription:
			"Connect a WordPress site to CiteRank.com with an Application Password. Pages from the content editor arrive as draft posts, and you publish them in WordPress.",
		lede: "Write a page in the content editor, send it to your WordPress site as a draft post, and publish it there when you are ready.",
		summary: "Pages from the content editor arrive in WordPress as draft posts.",
		does: {
			title: "What the WordPress connection does",
			cards: [
				{
					title: "Drafts, not live pages",
					text: "A page arrives in WordPress as a draft post. You publish it there when it is ready.",
				},
				{
					title: "One page or twenty-five",
					text: "Send a page from the editor, or tick up to 25 in the library and send them together.",
				},
				{
					title: "A sign-in you can limit",
					text: "The connection uses a WordPress Application Password. A separate user with the Author role is enough.",
				},
				{
					title: "Status in one place",
					text: "The library shows each page as sent, failed or published, with a link to the live page.",
				},
			],
		},
		flow: {
			title: "From the editor to a live page",
			lede: "Four steps, and the publish button stays in WordPress.",
			steps: [
				{ title: "Write the page", text: "Draft it in the content editor, by hand or with an agent." },
				{ title: "Send it", text: "Check the slug, meta title and meta description, then send to WordPress." },
				{
					title: "Finish in WordPress",
					text: "The page is a draft post. Add a featured image and categories there.",
				},
				{ title: "Publish", text: "Publish in WordPress. The library then shows the page as published." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.cms },
			{ label: "Connects", value: "One WordPress site for each brand" },
			{ label: "What is sent", value: "The page as a draft post, with its title and slug" },
			{ label: "What is left out", value: "The featured image, categories, meta title and structured data" },
			{ label: "Set-up", value: "An Application Password, and a site on https" },
			WHO_CONNECTS,
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Does CiteRank.com publish to WordPress by itself?",
				answer: `No. A send creates a draft post, and it stays a draft until you publish it in WordPress. On ${GROWTH}, an admin can let chosen agents publish without a click. That takes two switches, one for the workspace and one for the agent.`,
			},
			{
				question: "What does CiteRank.com need from my WordPress site?",
				answer:
					"It needs an Application Password for one WordPress user, and a site that runs on https. A separate user with the Author role is enough, because only drafts are written. Your own WordPress password is never asked for.",
			},
			{
				question: "What is left out when a page goes to WordPress?",
				answer:
					"The featured image, categories and structured data are not set by the send. Add the image and categories in WordPress, and the meta title and schema in your SEO plugin. Images inside the text keep their addresses.",
			},
		],
		closing: {
			title: "Send your first draft to WordPress",
			text: "Connect your site and keep the publish button where it is.",
		},
	},
	{
		slug: "webflow",
		name: "Webflow",
		group: "cms",
		title: "Send pages to a Webflow collection",
		metaTitle: "Webflow Integration: Send Pages to a Collection · CiteRank.com",
		metaDescription:
			"Connect a Webflow site to CiteRank.com with a site token, choose a collection and map its fields. Pages arrive as draft items, and you publish them in Webflow.",
		lede: "Connect a Webflow site with a site token, choose the collection your pages go to, and each page arrives as a draft item.",
		summary: "Pages from the content editor arrive in a Webflow collection as draft items.",
		does: {
			title: "What the Webflow connection does",
			cards: [
				{
					title: "Into your own collection",
					text: "Pick the collection, your blog's for example, and the field that takes the page content.",
				},
				{
					title: "Fields you map once",
					text: "The meta title, meta description, structured data and date each go to the field you choose.",
				},
				{
					title: "Drafts until you publish",
					text: "A page arrives as a draft item. A change to a published item goes live with your next Webflow publish.",
				},
				{
					title: "Take a page down",
					text: "A page published through CiteRank.com can be taken down from the library. It goes back to a draft in Webflow.",
				},
			],
		},
		flow: {
			title: "From the editor to your Webflow site",
			lede: "Map the fields once, then every page follows the same path.",
			steps: [
				{ title: "Connect the site", text: "Generate a site token in Webflow and paste it into the Webflow card." },
				{ title: "Map the fields", text: "Choose the collection, and the field for each part of the page." },
				SEND_STEP,
				{ title: "Publish in Webflow", text: "The library then shows the page as published, with its address." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.cms },
			{ label: "Connects", value: "One Webflow site and collection for each brand" },
			{ label: "What is sent", value: "The title and slug, the content, and the meta fields you map" },
			{ label: "What is left out", value: "Images are not sent, and tables become lists" },
			{ label: "Set-up", value: "A Webflow site token" },
			WHO_CONNECTS,
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Which Webflow fields does CiteRank.com fill?",
				answer:
					"The title and slug always go to the item's Name and Slug. You choose the field for the content, and if you like for the meta title, meta description, structured data and date. A required field we cannot fill must be made optional.",
			},
			{
				question: "Are images sent to Webflow?",
				answer:
					"No. Images are not sent, and a table in the page becomes a list in Webflow. Add the images to the item in Webflow after the page has arrived. An empty meta description is filled from the opening words of the page.",
			},
			{
				question: "Can one token reach several Webflow sites?",
				answer:
					"Yes. If the token reaches more than one site, you pick the site first and then the collection. Each brand connects a site of its own. Webflow shows a token only once, so paste it as soon as you have generated it.",
			},
		],
		closing: {
			title: "Send your first page to Webflow",
			text: "Connect a site, map the fields once, and publish from Webflow as you do now.",
		},
	},
	{
		slug: "framer",
		name: "Framer",
		group: "cms",
		title: "Send pages to your Framer CMS",
		metaTitle: "Framer Integration: Send Pages to Your CMS · CiteRank.com",
		metaDescription:
			"Connect a Framer project to CiteRank.com with a key and pick a collection. Pages from the content editor arrive in your Framer CMS, and you publish in Framer.",
		lede: "Connect a Framer project with a key, choose the collection, and pages from the content editor arrive in your Framer CMS.",
		summary: "Pages from the content editor arrive in a Framer collection.",
		does: {
			title: "What the Framer connection does",
			cards: [
				{
					title: "Into your Framer CMS",
					text: "Pick the collection your pages go to, then the fields for the title and the page content.",
				},
				{
					title: "Optional fields",
					text: "The meta title, meta description and structured data go to the fields you choose.",
				},
				{
					title: "Tables stay tables",
					text: "A table in the page arrives as a table. Images are not sent, so add them in Framer.",
				},
				{
					title: "You publish in Framer",
					text: "Framer publishes the whole site, so a page goes live with your next publish there.",
				},
			],
		},
		flow: {
			title: "From the editor to your Framer site",
			lede: "Map the fields once, then every page follows the same path.",
			steps: [
				{
					title: "Connect the project",
					text: "Make a key in the project's site settings, and paste it with the project address.",
				},
				{ title: "Map the fields", text: "Choose the collection, and the field for each part of the page." },
				SEND_STEP,
				{ title: "Publish in Framer", text: "The page goes live with your next publish of the site." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.cms },
			{ label: "Connects", value: "One Framer project and collection for each brand" },
			{ label: "What is sent", value: "The title, the content, and the meta fields you map" },
			{ label: "What is left out", value: "Images are not sent" },
			{ label: "Set-up", value: "A key from the project's site settings" },
			WHO_CONNECTS,
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "How does a page go live in Framer?",
				answer:
					"You publish it in Framer. Framer publishes the whole site at once, so a page you sent goes live with your next publish there. For the same reason a page cannot be taken down from CiteRank.com, only in Framer.",
			},
			{
				question: "What stops a send to Framer?",
				answer:
					"A slug that is already used in the collection stops the send, and so does a required field we cannot fill. Make that field optional in Framer first. The send dialog says what to fix before the page can go out.",
			},
			{
				question: "How do I remove the Framer connection?",
				answer:
					"Click Disconnect on the Framer card in the integration settings. Pages you have already sent stay in your Framer project. Framer does not let us revoke the key, so delete it in the project's site settings too.",
			},
		],
		closing: {
			title: "Send your first page to Framer",
			text: "Connect a project, pick a collection, and publish with your next Framer publish.",
		},
	},
	{
		slug: "wix",
		name: "Wix",
		group: "cms",
		title: "Send pages to your Wix blog as drafts",
		metaTitle: "Wix Integration: Send Pages to Your Blog as Drafts · CiteRank.com",
		metaDescription:
			"Connect a Wix site to CiteRank.com with an API key. Pages from the content editor arrive in the Wix Blog as draft posts, and you publish them in Wix.",
		lede: "Connect a Wix site with an API key, and pages from the content editor arrive in the Wix Blog as draft posts.",
		summary: "Pages from the content editor arrive in the Wix Blog as draft posts.",
		does: {
			title: "What the Wix connection does",
			cards: [
				{
					title: "Draft posts in the Wix Blog",
					text: "Each page becomes a draft post. You publish it in Wix when it is ready.",
				},
				{
					title: "A key with two permissions",
					text: "The site's owner makes an API key with Manage Blog and Manage Ricos Document.",
				},
				{
					title: "Send again without a copy",
					text: "Sending a page again updates the same post. A published post gets a new draft version in Wix.",
				},
				{
					title: "Take a page down",
					text: "A page published through CiteRank.com can be taken down from the library.",
				},
			],
		},
		flow: {
			title: "From the editor to your Wix blog",
			lede: "The site's owner makes the key, and the rest is a few clicks.",
			steps: [
				{ title: "Make the key", text: "In Wix, open the API Keys Manager and generate a key for the site." },
				{ title: "Connect", text: "Paste the site id and the key into the Wix card." },
				SEND_STEP,
				{ title: "Publish in Wix", text: "Add images in Wix, then publish the post." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.cms },
			{ label: "Connects", value: "One Wix site with the Wix Blog for each brand" },
			{ label: "What is sent", value: "The page as a draft blog post" },
			{ label: "What is left out", value: "Images, cover images and categories" },
			{ label: "Set-up", value: "An API key made by the site's owner" },
			WHO_CONNECTS,
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Does my Wix site need the Wix Blog?",
				answer:
					"Yes. Pages go to the Wix Blog as draft posts, so the site needs the Blog. A Blog that has no post yet cannot be connected. Write one post on it as the site's owner first, and then connect the site to CiteRank.com.",
			},
			{
				question: "Which permissions does the Wix API key need?",
				answer:
					"It needs two permissions: Manage Blog and Manage Ricos Document. The site's owner generates the key in the API Keys Manager, under Account Settings. Wix shows the key only once, so copy it as soon as it appears.",
			},
			{
				question: "Are images sent to Wix?",
				answer:
					"No. Images, cover images and categories are not sent to Wix. Sending a page again replaces the text of the post, so add your images in Wix after the last send. You publish the post yourself when it is ready.",
			},
		],
		closing: {
			title: "Send your first draft to Wix",
			text: "Connect your site's blog and publish each post in Wix when it is ready.",
		},
	},
	{
		slug: "google-search-console-gsc",
		name: "Google Search Console",
		group: "analytics",
		title: "Google Search Console beside your AI answers",
		metaTitle: "Google Search Console Integration · CiteRank.com",
		metaDescription:
			"Connect Google Search Console to CiteRank.com, read-only. See Google clicks, the pages where AI answers may be taking them, and queries you do not track yet.",
		lede: "Sign in with Google, pick a property for each brand, and see your Google clicks beside what AI tools say.",
		summary: "Google clicks and queries, read beside your AI answers.",
		does: {
			title: "What the Search Console connection does",
			cards: [
				{
					title: "Read-only access",
					text: "You sign in with Google, and CiteRank.com can only read. Nothing changes in Search Console.",
				},
				{
					title: "Clicks AI may be taking",
					text: "See your Google clicks, and the pages where AI answers may be taking them.",
				},
				{
					title: "Questions you do not track yet",
					text: "Google queries that bring you visitors and are not among your tracked questions.",
				},
				{
					title: "One account, or one for each brand",
					text: "A brand uses the workspace's Google account, another brand's, or one of its own, a client's for example.",
				},
			],
			reads: {
				lede: "Once a property is picked, Search Console data shows up in five places:",
				items: [
					{
						title: "Clicks and impressions",
						text: "For each tracked question, the Google queries that match it over the last 28 days.",
					},
					{
						title: "Pages losing clicks",
						text: "Pages where an AI answer may be taking the clicks Google used to send you.",
					},
					{
						title: "Queries you do not track",
						text: "Google queries that bring you visitors and are not among your tracked questions.",
					},
					{
						title: "Sources for a draft",
						text: "A page written in the content editor can use your Search Console queries as a source.",
					},
					{
						title: "Signals",
						text: "The Action Center raises signals from Search Console beside those from AI answers.",
					},
				],
			},
			after: {
				title: "Search demand beside AI answers",
				text: "Search Console shows what people type into Google and which of your pages they reach. CiteRank.com sets that beside what AI tools answer, so you know which questions to track and which pages to defend. Track your performance in Google Search and AI Overviews using the official API protocols and data standards defined on [developers.google.com](https://developers.google.com/webmaster-tools).",
			},
		},
		flow: {
			title: "Three steps to your first numbers",
			lede: "Google reports about two days late, so the first numbers follow that.",
			steps: [
				{ title: "Sign in with Google", text: "Approve read-only access in the window Google opens." },
				{ title: "Pick the property", text: "Choose the Search Console property for each brand." },
				{ title: "Read the numbers", text: "The first ones can take up to 48 hours to arrive." },
			],
			screen: "settings",
			path: ["Settings", "Integrations", "Google Search Console", "Connect", "Pick a property"],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.analytics },
			{ label: "Connects", value: "One Search Console property for each brand" },
			{ label: "Access", value: "Read-only" },
			{
				label: "What you see",
				value: "Google clicks, pages where AI may be taking them, and queries you do not track yet",
			},
			{ label: "First numbers", value: "Up to 48 hours" },
			WHO_CONNECTS,
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Can CiteRank.com change anything in Search Console?",
				answer:
					"No. Access is read-only, and you grant it by signing in with Google. You can disconnect a brand at any time, and the other brands keep their connection. The numbers that were already read stay in your reports.",
			},
			{
				question: "How long until Search Console numbers show?",
				answer:
					"It can take up to 48 hours after you connect. Google reports Search Console data about two days late, so the first numbers follow that delay. Pick the property for each brand first, because nothing is read until you do.",
			},
			{
				question: "Can each client use its own Google account?",
				answer:
					"Yes. Every brand starts with the workspace's Google account. A brand can instead use another brand's account or one of its own, a client's for example. Changing the account clears the property, so pick it again.",
			},
		],
		closing: {
			title: "Put Google clicks beside AI answers",
			text: "Sign in with Google and pick a property for each brand.",
		},
	},
	{
		slug: "google-analytics-ga4",
		name: "Google Analytics",
		group: "analytics",
		title: "Google Analytics for visits from AI",
		metaTitle: "Google Analytics Integration for AI Traffic · CiteRank.com",
		metaDescription:
			"Connect Google Analytics to CiteRank.com with read-only access. See engaged visits, key events and revenue from AI visitors, and AI's share of all your traffic.",
		lede: "Connect Google Analytics, pick a property for each brand, and see what visitors from AI tools do on your site.",
		summary: "Engaged visits, key events and revenue from AI visitors.",
		does: {
			title: "What the Google Analytics connection does",
			cards: [
				{
					title: "Read-only access",
					text: "You sign in with Google, and CiteRank.com can only read. Nothing changes in Google Analytics.",
				},
				{
					title: "Engaged visits and key events",
					text: "See which AI visits stayed, and how many reached one of your key events.",
				},
				{
					title: "Revenue and share of traffic",
					text: "Revenue from AI visits, and AI's share of all the traffic your site gets.",
				},
				{
					title: "History from the start",
					text: "Up to 14 months of history is read once you have picked a property.",
				},
			],
			reads: {
				lede: "What you see depends on what your property records. It can include:",
				items: [
					{
						title: "AI visits",
						text: "Sessions an AI tool sent, on the days the tracking snippet counted none.",
					},
					{
						title: "Engaged visits",
						text: "The AI visits that stayed, as Google Analytics counts engagement.",
					},
					{
						title: "Key events",
						text: "How many AI visits reached one of the key events you set up.",
					},
					{
						title: "Revenue",
						text: "Purchases and revenue from AI visits, once your property records the purchase event.",
					},
					{
						title: "Revenue per session",
						text: "What an AI visit is worth, beside a visit from Google search on the same days.",
					},
					{
						title: "AI's share of traffic",
						text: "AI visits as a part of all the traffic your site gets.",
					},
					{
						title: "Each AI tool",
						text: "Visits, engaged visits and key events for every AI tool that sent them.",
					},
					{
						title: "Pages with no AI visits",
						text: "Pages that get traffic in Google Analytics and none from AI tools.",
					},
				],
			},
			after: {
				title: "From visibility to revenue",
				text: "Visibility says how often AI tools name you. Google Analytics says what those visitors did next, so you can see which AI tools and pages bring sign-ups and sales.",
			},
		},
		flow: {
			title: "Three steps to your first numbers",
			lede: "The first numbers arrive in about 15 minutes.",
			steps: [
				{ title: "Sign in with Google", text: "Approve read-only access in the window Google opens." },
				{ title: "Pick the property", text: "Choose the Google Analytics property for each brand." },
				{ title: "Read the numbers", text: "History follows, and can take up to 24 hours." },
			],
			screen: "settings",
			path: ["Settings", "Integrations", "Google Analytics", "Connect", "Pick a property"],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.analytics },
			{ label: "Connects", value: "One Google Analytics property for each brand" },
			{ label: "Access", value: "Read-only" },
			{
				label: "What you see",
				value: "AI visits, engaged visits, key events, revenue and AI's share of traffic",
			},
			{ label: "First numbers", value: "About 15 minutes, and up to 24 hours for 14 months of history" },
			WHO_CONNECTS,
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "What does Google Analytics add to the tracking snippet?",
				answer:
					"It fills the days the snippet has no visits for, and adds engaged visits, key events, revenue and AI's share of all traffic. The snippet shows AI visits page by page as they happen. The two are meant to work together.",
			},
			{
				question: "How soon do Google Analytics numbers appear?",
				answer:
					"The first numbers arrive about 15 minutes after you pick a property. Up to 14 months of history follows, and that can take up to 24 hours. Access stays read-only, so nothing in your Google Analytics property is changed.",
			},
			{
				question: "Can each brand use a different property?",
				answer:
					"Yes, you pick one Google Analytics property for each brand. A brand can use the workspace's Google account, another brand's or its own. If Google shows no properties, connect again and tick every box Google shows.",
			},
		],
		closing: {
			title: "See what AI visitors do",
			text: "Sign in with Google, pick a property, and the first numbers arrive in about 15 minutes.",
		},
	},
	{
		slug: "cloro",
		name: "Cloro",
		group: "analytics",
		title: "Cloro collects the AI answers we track",
		metaTitle: "Cloro: How CiteRank.com Collects AI Answers · CiteRank.com",
		metaDescription:
			"CiteRank.com uses Cloro to ask AI tools your questions on their own websites and bring back each answer with its sources. It is built in, with nothing to connect.",
		lede: "CiteRank.com asks AI tools your questions the way a person does, on their own websites. Cloro is the service that does the asking for most of them.",
		summary: "The built-in service that asks AI tools your questions and brings back their answers.",
		does: {
			title: "What Cloro does for your tracking",
			cards: [
				{
					title: "Answers people see",
					text: "Questions are asked on the AI tools' own websites, not through a developer API.",
				},
				{
					title: "The answer and its sources",
					text: "Each answer comes back with the links it cites, so citations can be counted.",
				},
				{
					title: "Several AI tools",
					text: "ChatGPT, Gemini, Google AI Overviews, Google AI Mode and Bing AI Mode among them.",
				},
				{
					title: "Nothing to set up",
					text: "It is part of the product. There is no account to connect and no key to paste.",
				},
			],
		},
		flow: {
			title: "From your question to a tracked answer",
			lede: "It runs on its own once your questions are in.",
			steps: [
				{ title: "Add your questions", text: "Write them yourself or pick from the suggestions." },
				{ title: "The AI tools are asked", text: "Cloro asks each AI tool your plan tracks." },
				{ title: "The answers are read", text: "Mentions, citations and sentiment are taken from each answer." },
				{ title: "Read your results", text: "Visibility, mentions and citations fill in under each question." },
			],
		},
		glance: [
			{ label: "Kind", value: `${GROUP_LABELS.analytics}, built in` },
			{ label: "What it does", value: "Asks AI tools your questions and brings back each answer with its sources" },
			{ label: "What it receives", value: "Your tracked questions, never your name, email or billing details" },
			{ label: "Set-up", value: "None" },
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Why are AI answers collected through Cloro?",
				answer:
					"Many AI tools answer a person on their website differently from a developer API, or have no API at all. Cloro asks on the websites themselves, so the answer you track is close to the one your customers read.",
			},
			{
				question: "What does Cloro receive from my account?",
				answer:
					"It receives the questions you track, which are market research questions, not personal data. It never receives your name, email address or billing details. Cloro is named, with its role and location, on our list of subprocessors.",
			},
			{
				question: "What happens when an AI tool gives no answer?",
				answer:
					"Some questions get no answer on a given day, such as a Google search that shows no AI Overview. Nothing is stored for that tool on that day, and the question is asked again on the next run as usual.",
			},
		],
		closing: {
			title: "See what AI tools say about you",
			text: "Add your questions and the answers start coming in, with nothing to connect.",
		},
	},
	{
		slug: "data-for-seo",
		name: "DataForSEO",
		group: "analytics",
		title: "DataForSEO behind your search volumes",
		metaTitle: "DataForSEO: Search Volumes Behind Your Questions · CiteRank.com",
		metaDescription:
			"CiteRank.com reads monthly Google search figures from DataForSEO to estimate how often your tracked questions are asked in AI tools. Built in, with nothing to connect.",
		lede: "No AI tool says how often people ask it something. CiteRank.com estimates it from Google search figures, and DataForSEO is where those figures come from.",
		summary: "The built-in source of the Google search figures behind each question's volume.",
		does: {
			title: "What DataForSEO does for your questions",
			cards: [
				{
					title: "Google search figures",
					text: "Monthly Google searches for short keywords close to each of your questions.",
				},
				{
					title: "An estimate, shown as one",
					text: "Each AI search volume is a range, with a badge that says it is an estimate.",
				},
				{
					title: "A confidence for each",
					text: "High, medium or low, by how many keywords have data and how close they are.",
				},
				{
					title: "Nothing to set up",
					text: "It is part of the product. There is no account to connect and no key to paste.",
				},
			],
		},
		flow: {
			title: "From a question to its volume",
			lede: "It runs when a question's volume is analyzed.",
			steps: [
				{ title: "Pick the keywords", text: "Five short Google keywords are chosen for the question's category." },
				{ title: "Read their searches", text: "DataForSEO returns each keyword's monthly Google searches." },
				{
					title: "Estimate the AI share",
					text: "The middle figure times the share of searches that get an AI answer.",
				},
				{ title: "Read the range", text: "It shows in the Volume column and on the question's own page." },
			],
		},
		glance: [
			{ label: "Kind", value: `${GROUP_LABELS.analytics}, built in` },
			{ label: "What it gives", value: "Monthly Google search figures, from Google Ads data" },
			{ label: "What you see", value: "An estimated range of AI searches a month, with its confidence" },
			{ label: "What it receives", value: "Short keywords for your questions, never your name or email" },
			{ label: "Set-up", value: "None" },
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Is the AI search volume a count?",
				answer:
					"No. AI tools do not publish how often they are asked something, so every AI search volume is an estimate. It is shown as a range with an estimate badge, and the note beside it says how it was built.",
			},
			{
				question: "Is this a Google Keyword Planner connection?",
				answer:
					"No. The figures are Google Ads search volumes that DataForSEO supplies, the same kind of data Keyword Planner shows. You do not connect a Google Ads account, and nothing is read from yours. DataForSEO is on our subprocessor list.",
			},
			{
				question: "Can I get newer volumes?",
				answer:
					"Yes. Volumes older than six months count one confidence level lower, and Refresh Volumes on the Volumes tab of Prompts gets newer ones. A question with no volume yet is still tracked; only its volume waits for a check.",
			},
		],
		closing: {
			title: "Know which questions are worth it",
			text: "Track your questions and see how often each one is likely asked.",
		},
	},
	{
		slug: "tracking-snippet",
		name: "Tracking snippet",
		group: "analytics",
		title: "A tracking snippet for visits from AI",
		metaTitle: "Tracking Snippet for Visits From AI Assistants · CiteRank.com",
		metaDescription:
			"One snippet in your site's head shows which AI assistants send you visitors and the pages they land on. It sets no cookies and sends nothing for other visitors.",
		lede: "One snippet in your site's head shows which AI assistants send you visitors, and the pages they land on.",
		summary: "One snippet that counts visits from AI assistants, page by page.",
		does: {
			title: "What the tracking snippet does",
			cards: [
				{
					title: "Only visits from AI",
					text: "The snippet sends nothing for a visitor who did not come from an AI assistant.",
				},
				{
					title: "No cookies",
					text: "It sets no cookies, and the visitor's IP address is never stored.",
				},
				{
					title: "Page by page",
					text: "See each visit from AI as it happens, with the assistant that sent it and the page it landed on.",
				},
				{
					title: "Conversions, if you want them",
					text: "Turn conversions on to follow sign-ups, forms and orders from AI visits, with the visitor's consent.",
				},
			],
		},
		flow: {
			title: "Add it once, to every page",
			lede: "The page with the snippet fills in your own address and tracking code.",
			steps: [
				{ title: "Copy the snippet", text: "Or email it to your developer from the same page." },
				{ title: "Add it to every page", text: "Put it in the head, your 404 page included." },
				{ title: "Check it", text: "One click reads your home page and looks for the snippet." },
				{ title: "Read your AI traffic", text: "Visits show up as they happen, by assistant and by page." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.analytics },
			{ label: "Connects", value: "Your website" },
			{
				label: "What is sent",
				value: "For a visit from AI: the page, the referrer, the AI source, the browser, its language and screen size",
			},
			{ label: "Cookies", value: "None" },
			{ label: "Conversions", value: "Off until you turn them on" },
			{ label: "Set-up", value: "One snippet in the head of every page" },
			{ label: "Plans", value: `${EVERY_PLAN}; the AI bots report needs ${GROWTH}` },
		],
		faqs: [
			{
				question: "What does the snippet collect?",
				answer:
					"It sends nothing for a visitor who did not come from an AI assistant. For a visit from AI it sends the page address, the referrer, the AI source, the browser, its language and screen size. The IP address is never stored.",
			},
			{
				question: "Does the snippet set cookies?",
				answer:
					"No. It sets no cookies, and without conversions it stores nothing in the visitor's browser. Conversions are off until you turn them on for a brand. When you do, you choose whether to wait for the visitor's consent.",
			},
			{
				question: "Does the snippet show AI bots too?",
				answer: `No. The snippet counts people an AI assistant sent to your site. Which AI bots read your pages comes from your own server logs, from Cloudflare, Vercel or Fastly for example. That report is part of ${GROWTH}.`,
			},
		],
		closing: {
			title: "Count your visits from AI",
			text: "Add one snippet and see which AI assistants send you visitors.",
		},
	},
	{
		slug: "shopify",
		name: "Shopify",
		group: "stores",
		title: "Orders from AI visits and your Shopify catalog",
		metaTitle: "Shopify: Orders From AI Visits and Your Catalog · CiteRank.com",
		metaDescription:
			"CiteRank.com with a Shopify store: a custom pixel reports orders from AI visits, and a product feed or CSV brings in your catalog. No direct store connection yet.",
		lede: "See which AI assistants send shoppers who buy, and how AI shopping answers show your products. Orders come from a Shopify pixel and products from a feed or file, because a direct store connection is not available yet.",
		summary: "Orders from AI visits by pixel, and your catalog by feed or file.",
		does: {
			title: "What works with Shopify today",
			cards: [
				{
					title: "Orders from AI visits",
					text: "A Customer events pixel in Shopify reports the orders of visitors an AI assistant sent.",
				},
				{
					title: "Your catalog by feed or file",
					text: "Add your product feed's address, read every day, or upload a CSV export from your store.",
				},
				SHOPPING_CARD,
				{
					title: "Pages made for Shopify",
					text: "The content editor can export a page as a copy made for Shopify.",
				},
			],
		},
		flow: {
			title: "Set up a Shopify store",
			lede: "No app to install: a snippet, a pixel and a feed.",
			steps: [
				{ title: "Add the tracking snippet", text: "It counts the visits AI assistants send to your store." },
				{
					title: "Add the Shopify pixel",
					text: "Copy it from the brand's tracking settings into Shopify admin, as a custom pixel.",
				},
				{ title: "Add your catalog", text: "Paste your product feed's address, or upload a CSV export." },
				{ title: "Read the results", text: `Revenue from AI visits, and on ${GROWTH} your products in AI answers.` },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.stores },
			{ label: "Connects", value: "A Shopify store, through a pixel and a product feed" },
			{ label: "What is read", value: "Orders from AI visits, and your products, prices and stock" },
			{ label: "What you see", value: "Revenue from AI visits, and your products in AI shopping answers" },
			{ label: "Set-up", value: "A custom pixel in Shopify admin, and a feed address or a CSV file" },
			{ label: "Not available yet", value: "A connection that signs in to your Shopify store" },
			{ label: "Plans", value: `Orders on every plan; product reports on ${GROWTH}` },
		],
		faqs: [
			{
				question: "Does CiteRank.com connect to Shopify directly?",
				answer:
					"No. There is no sign-in to your Shopify store yet. Orders arrive through a Customer events pixel you add in Shopify admin, and products through a feed address or a CSV export. Both work without a store connection.",
			},
			{
				question: "How do Shopify orders reach CiteRank.com?",
				answer:
					"They arrive through a Customer events pixel. You copy it from the brand's tracking settings and add it in Shopify admin as a custom pixel. Orders from visitors an AI assistant sent then show as revenue from AI.",
			},
			{
				question: "Which plan shows my products in AI shopping answers?",
				answer: `${GROWTH} does. Its product reports show which of your products AI shopping answers display, and why some are missing. Orders from AI visits are counted on every plan, once the snippet and the pixel are in place.`,
			},
		],
		closing: {
			title: "See what AI visits sell",
			text: "Add the snippet and the pixel, and orders from AI visits start to show.",
		},
	},
	{
		slug: "woocommerce",
		name: "WooCommerce",
		group: "stores",
		title: "Connect your WooCommerce catalog",
		metaTitle: "WooCommerce Integration: Read-Only Catalog Sync · CiteRank.com",
		metaDescription:
			"Connect a WooCommerce store to CiteRank.com with a read-only REST API key. Its products, variations and categories feed the checks on AI shopping answers.",
		lede: "Connect a WooCommerce store with a read-only key, and its products feed the checks on AI shopping answers.",
		summary: "Your WooCommerce products, read with a read-only key.",
		does: {
			title: "What the WooCommerce connection does",
			cards: [
				{
					title: "Read-only by design",
					text: "The connection uses a WooCommerce REST API key made with Read access only.",
				},
				{
					title: "Products, variations and categories",
					text: "The catalog is read from the store itself, so there is no feed to keep up.",
				},
				SHOPPING_CARD,
				{
					title: "Sync when you need it",
					text: "Sync now reads the store again whenever you choose.",
				},
			],
		},
		flow: {
			title: "Connect a WooCommerce store",
			lede: "One key from your store, and its address.",
			steps: [
				{
					title: "Make a key",
					text: "In WooCommerce, open the REST API settings and create a key with Read access.",
				},
				{
					title: "Connect the store",
					text: "Enter the store's https address, the consumer key and the consumer secret.",
				},
				SHOPPING_STEP,
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.stores },
			{ label: "Connects", value: "A WooCommerce store, into a brand's product catalog" },
			{ label: "What is read", value: "Products, variations and categories" },
			{ label: "What is written", value: "Nothing" },
			{ label: "Set-up", value: "A consumer key and secret with Read access, and an https address" },
			WHO_CONNECTS,
			{ label: "Plans", value: `Product reports need ${GROWTH}` },
		],
		faqs: [
			{
				question: "Can CiteRank.com change anything in my WooCommerce store?",
				answer:
					"No. The key you create has Read access only, so the connection reads your store and cannot write to it. The secret is encrypted when you save it and is never shown again. You can remove the source at any time.",
			},
			{
				question: "What does my WooCommerce store need?",
				answer:
					"It needs an address that starts with https, and a REST API key with Read access. You create the key in WooCommerce, under Settings, Advanced, REST API. Then paste the consumer key and secret into the product catalog.",
			},
			{
				question: "What is the WooCommerce catalog used for?",
				answer: `It feeds the product reports that come with ${GROWTH}. They show which of your products AI shopping answers display, and why some are missing. The catalog brings your prices, stock and product pages into those checks.`,
			},
		],
		closing: {
			title: "Bring your WooCommerce catalog in",
			text: "Connect with a read-only key and your store's address.",
		},
	},
	{
		slug: "bigcommerce",
		name: "BigCommerce",
		group: "stores",
		title: "Connect your BigCommerce catalog",
		metaTitle: "BigCommerce Integration: Read-Only Catalog Sync · CiteRank.com",
		metaDescription:
			"Connect a BigCommerce store to CiteRank.com with a read-only API account. Its products, variants, images and categories feed the checks on AI shopping answers.",
		lede: "Connect a BigCommerce store with a read-only API account, and its products feed the checks on AI shopping answers.",
		summary: "Your BigCommerce products, read with a read-only API account.",
		does: {
			title: "What the BigCommerce connection does",
			cards: [
				{
					title: "Read-only access",
					text: "You create a store API account in BigCommerce with Products set to read-only.",
				},
				{
					title: "The whole visible catalog",
					text: "Visible products, variants, images and categories come into the brand's product catalog.",
				},
				{
					title: "Sync when you need it",
					text: "Sync now reads the store again. Products removed from the store leave the catalog.",
				},
				SHOPPING_CARD,
			],
		},
		flow: {
			title: "Connect a BigCommerce store",
			lede: "One API account from your store, and its address.",
			steps: [
				{
					title: "Create the API account",
					text: "In BigCommerce, with Products set to read-only. Note the store hash and the access token.",
				},
				{
					title: "Connect the store",
					text: "Enter the storefront address, the store hash and the access token.",
				},
				SHOPPING_STEP,
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.stores },
			{ label: "Connects", value: "A BigCommerce store, into a brand's product catalog" },
			{ label: "What is read", value: "Visible products, variants, images and categories" },
			{ label: "What is written", value: "Nothing" },
			{ label: "Set-up", value: "A store API account with Products set to read-only" },
			WHO_CONNECTS,
			{ label: "Plans", value: `Product reports need ${GROWTH}` },
		],
		faqs: [
			{
				question: "What access does CiteRank.com need in BigCommerce?",
				answer:
					"It needs a store API account with Products set to read-only. You also enter the store hash from its API path, and the access token. The public storefront address is asked for too, the one your shoppers use.",
			},
			{
				question: "How do I refresh the BigCommerce catalog?",
				answer:
					"Choose Sync now on the source in the product catalog, and the store is read again. Changes then appear on the matching products and variants. A product you removed from the store leaves the active catalog at the same time.",
			},
			{
				question: "Who can connect a BigCommerce store?",
				answer:
					"An admin or a manager with access to the brand can. The store connects from the product catalog, which opens from the BigCommerce card. If the sign-in is refused, check the token belongs to that store and can read products.",
			},
		],
		closing: {
			title: "Bring your BigCommerce catalog in",
			text: "Connect with a read-only API account and sync when you need to.",
		},
	},
	{
		slug: "product-feed",
		name: "Product feed",
		group: "stores",
		title: "Add your product feed or file",
		metaTitle: "Product Feed Integration: Your Catalog, Read Daily · CiteRank.com",
		metaDescription:
			"Give CiteRank.com your product feed's address, read every day, or upload a CSV or XML file. Google product feeds, Meta catalog CSVs and store CSV exports all work.",
		lede: "Give CiteRank.com your product feed's address, read every day, or upload a file once. Any store that can export its products works.",
		summary: "Your catalog from a feed address, read every day, or from a file.",
		does: {
			title: "What the product feed does",
			cards: [
				{
					title: "Read every day",
					text: "A feed address is read daily, so your prices and stock stay current.",
				},
				{
					title: "The formats you already have",
					text: "Google product feeds in XML, Meta catalog CSVs and CSV exports from a store all work.",
				},
				{
					title: "Or upload a file",
					text: "A CSV or XML file of up to 4 MB, for a one-off catalog. Upload again to refresh it.",
				},
				SHOPPING_CARD,
			],
		},
		flow: {
			title: "Add a catalog in three steps",
			lede: "Use the feed you already send to Google or Meta.",
			steps: [
				{ title: "Find your feed", text: "The address of your Google or Meta product feed, or a CSV export." },
				{ title: "Add it", text: "Paste the address into the product catalog, or upload the file." },
				SHOPPING_STEP,
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.stores },
			{ label: "Connects", value: "Any store with a product feed or an export" },
			{ label: "What is read", value: "Your products, with their prices, stock and pages" },
			{ label: "Formats", value: "Google product feed (XML), Meta catalog CSV, store CSV export" },
			{ label: "Refresh", value: "Every day for a feed address; on upload for a file" },
			WHO_CONNECTS,
			{ label: "Plans", value: `Product reports need ${GROWTH}` },
		],
		faqs: [
			{
				question: "Which product feed formats work?",
				answer:
					"Google product feeds in XML, Meta catalog CSVs and CSV exports from a store all work. A feed address is read every day. A file you upload can be CSV or XML, up to 4 MB, and a larger catalog needs its feed address.",
			},
			{
				question: "Should I add a feed address or upload a file?",
				answer:
					"Add a feed address where you have one. It is read every day, so your prices and stock stay current. An uploaded file stays as it was until you upload again, which suits a small catalog that rarely changes.",
			},
			{
				question: "Is there a limit on the number of products?",
				answer: `Yes. Each plan tracks up to a set number of products across all your brands. Products over the limit stay out of the catalog, and the source says how many there are. The product reports themselves are part of ${GROWTH}.`,
			},
		],
		closing: {
			title: "Add your product feed",
			text: "Paste the address of the feed you already have, and it is read every day.",
		},
	},
	{
		slug: "slack",
		name: "Slack",
		group: "alerts",
		title: "Daily numbers and alerts in Slack",
		metaTitle: "Slack Integration: Daily Numbers and Drop Alerts · CiteRank.com",
		metaDescription:
			"Connect a Slack channel for each brand. CiteRank.com posts the daily digest, an alert when visibility or citations drop, a suggested action and agent approvals.",
		lede: "Each brand posts to one Slack channel: its daily digest, an alert when visibility drops, and a message when an agent needs someone.",
		summary: "The daily digest, drop alerts and agent approvals in a Slack channel.",
		does: {
			title: "What the Slack connection does",
			cards: [
				{
					title: "The daily digest",
					text: "The same numbers, highlights and warnings as the digest email, in your channel.",
				},
				{
					title: "Drop alerts",
					text: "A message when visibility or citation rate falls more than its usual swing, at most once a week for each.",
				},
				{
					title: "One suggestion a day",
					text: "The action most of the brand's people were suggested that morning, with a link to open it.",
				},
				{
					title: "Approve from Slack",
					text: `On ${GROWTH}, approve or reject an agent's step with a button in the message.`,
				},
			],
		},
		flow: {
			title: "Connect a channel for a brand",
			lede: "Each kind of message has its own switch.",
			steps: [
				{ title: "Connect Slack", text: "Pick your workspace and allow the app." },
				{ title: "Pick a channel", text: "A private channel shows in the list once the app is invited to it." },
				{ title: "Send a test message", text: "Check it arrives before you rely on it." },
				{ title: "Choose what is posted", text: "The digest, drop alerts, suggestions and agent messages." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.alerts },
			{ label: "Connects", value: "One Slack channel for each brand" },
			{
				label: "What is sent",
				value: "The daily digest, drop alerts, one suggested action a day and agent messages",
			},
			{ label: "Approvals", value: `Approve or reject an agent's step from Slack, on ${GROWTH}` },
			{ label: "Set-up", value: "Sign in to Slack and pick a channel" },
			WHO_CONNECTS,
			{ label: "Plans", value: "Every paid plan" },
		],
		faqs: [
			{
				question: "What does CiteRank.com post in Slack?",
				answer:
					"It posts four kinds of message to the channel, each with its own switch. They are the daily digest, a drop alert, one suggested action a day and a note when an agent needs someone. Every message links back to the app.",
			},
			{
				question: "When is a drop alert sent?",
				answer:
					"After each daily run, the last 7 days are compared with the 7 days before. An alert goes out when visibility or the citation rate fell more than its usual swing. Each of the two is alerted on at most once a week.",
			},
			{
				question: "Who can approve an agent's step from Slack?",
				answer: `Only the person the agent is waiting for can, on ${GROWTH} and up. They are matched to their Slack account by the email they sign in with. Anyone else who clicks gets a note only they can see, and nothing changes.`,
			},
		],
		closing: {
			title: "Put your daily numbers in Slack",
			text: "Connect a channel for each brand and choose what is posted.",
		},
	},
	{
		slug: "hubspot",
		name: "HubSpot",
		group: "alerts",
		title: "HubSpot contacts and deals from AI answers",
		metaTitle: "HubSpot Integration: Deals From AI Answers · CiteRank.com",
		metaDescription: `Connect HubSpot to CiteRank.com on ${GROWTH}. Contacts who came from an AI answer are marked, their deals feed a pipeline report, and pages go to your blog as drafts.`,
		lede: `Connect HubSpot on ${GROWTH} to see which contacts and deals began with an AI answer, and to send pages to your HubSpot blog as drafts.`,
		summary: "Contacts and deals that began with an AI answer, and blog drafts.",
		does: {
			title: "What the HubSpot connection does",
			cards: [
				{
					title: "Contacts from AI answers",
					text: "Contacts who first came from an AI answer and then converted are marked in HubSpot.",
				},
				{
					title: "Pipeline from AI",
					text: "Those contacts and their deals are read for a report on the pipeline AI answers bring.",
				},
				{
					title: "Blog drafts",
					text: "Pages from the content editor go to a HubSpot blog as draft posts. You publish them in HubSpot.",
				},
				{
					title: "You choose what is written",
					text: "Each kind of write has its own switch, and turning one off stops it at once.",
				},
			],
		},
		flow: {
			title: "Connect HubSpot for a brand",
			lede: "You choose what may be written before you sign in.",
			steps: [
				{ title: "Choose what it may do", text: "Mark contacts, send blog drafts, or both." },
				{ title: "Sign in to HubSpot", text: "Approve the access in the window that opens." },
				{ title: "Pick a blog", text: "If you send drafts, choose the blog they go to." },
				{ title: "Read the pipeline", text: "Contacts and deals from AI answers show with your AI traffic." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.alerts },
			{ label: "Connects", value: "One HubSpot account for each brand, or one shared by several" },
			{ label: "What is written", value: "Six contact properties in a group of their own, and draft blog posts" },
			{ label: "What is read", value: "Contacts who came from an AI answer, and their deals" },
			{ label: "Never", value: "Deletes contacts or deals, publishes a page, or copies names and emails" },
			WHO_CONNECTS,
			{ label: "Plans", value: `${GROWTH} and above` },
		],
		faqs: [
			{
				question: "What does CiteRank.com write to HubSpot?",
				answer:
					"It writes only what you allow, with a switch for each kind. It can fill six contact properties, in a group of their own, on contacts who first came from an AI answer. It can also create draft posts on a HubSpot blog.",
			},
			{
				question: "What does CiteRank.com never do in HubSpot?",
				answer:
					"It never deletes contacts or deals, and it never changes your own properties. It never publishes a page, so blog drafts wait for you in HubSpot until you publish them. Names and emails are not copied into CiteRank.com.",
			},
			{
				question: "Which plan includes the HubSpot connection?",
				answer: `${GROWTH} and above include it. If your plan no longer includes HubSpot, the connection is paused and nothing is read or written. Brands can share one HubSpot account, and each still chooses what may be written.`,
			},
		],
		closing: {
			title: "Tie AI answers to your pipeline",
			text: `Connect HubSpot on ${GROWTH} and choose what may be written.`,
		},
	},
	{
		slug: "webhooks",
		name: "Webhooks",
		group: "workflow",
		title: "Webhooks for n8n, Make and Zapier",
		metaTitle: "Webhooks for n8n, Make and Zapier · CiteRank.com",
		metaDescription:
			"Send a brand's CiteRank.com events to a workflow tool by webhook: content opportunities, daily updates, action tasks and finished pages, with a secret key.",
		lede: "Each brand can send its events to a workflow tool by webhook: new content opportunities, daily updates, tasks and finished pages.",
		summary: "A brand's events sent to n8n, Make, Zapier or any tool that takes a webhook.",
		does: {
			title: "What webhooks do",
			cards: [
				{
					title: "One webhook for each brand",
					text: "Each brand has its own address and its own secret key.",
				},
				{
					title: "You choose the events",
					text: "Content opportunities, daily digest updates, Action Center tasks and content pages.",
				},
				{
					title: "Pages to any CMS",
					text: "Send a finished page to your workflow, and the workflow creates the post in your CMS.",
				},
				{
					title: "A test event",
					text: "Check the connection before you rely on it. Each event is delivered once.",
				},
			],
		},
		flow: {
			title: "Connect a workflow to a brand",
			lede: "Use an https address, so the secret is protected on the way.",
			steps: [
				{ title: "Start a workflow", text: "Give it a webhook trigger in your workflow tool, and copy its address." },
				{ title: "Save it for the brand", text: "Paste the address, choose the events and set a secret key." },
				{ title: "Send a test event", text: "Check the workflow received it." },
				{ title: "Build the rest", text: "The workflow decides what happens next, a post in your CMS for example." },
			],
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.workflow },
			{ label: "Connects", value: "Any tool that receives a webhook, such as n8n, Make or Zapier" },
			{
				label: "What is sent",
				value: "Content opportunities, daily digest updates, Action Center tasks and content pages",
			},
			{ label: "Security", value: "A secret key for each brand" },
			{ label: "Delivery", value: "Each event once, with no retry" },
			{ label: "Set-up", value: "A webhook address from your workflow tool" },
			{ label: "Plans", value: EVERY_PLAN },
		],
		faqs: [
			{
				question: "Which events can a webhook receive?",
				answer:
					"It can receive content opportunities, daily digest updates, Action Center tasks and content pages, plus a test event. You choose the ones a workflow should get, brand by brand. Content pages are off until you tick them.",
			},
			{
				question: "Is a failed delivery sent again?",
				answer:
					"No. Each event is delivered once, and a page sent to your workflow is not retried by itself. Check the run history of your workflow if one did not arrive. A page that failed can be sent again from the library.",
			},
			{
				question: "Do webhooks work with Zapier and Make?",
				answer:
					"Yes. They work with any tool that can receive a webhook, and n8n, Make and Zapier all can. Your workflow then creates the post in your CMS. It also decides whether the post lands as a draft or goes live at once.",
			},
		],
		closing: {
			title: "Send your events to a workflow",
			text: "Give each brand a webhook address and choose the events it gets.",
		},
	},
	{
		slug: "mcp-server",
		name: "MCP server and API",
		group: "workflow",
		title: "Ask Claude or ChatGPT about your AI visibility",
		metaTitle: "MCP Server and API: Ask Claude or ChatGPT · CiteRank.com",
		metaDescription:
			"CiteRank.com has an MCP server and an API. Connect Claude or ChatGPT by signing in, or Cursor and VS Code with a key, and ask about your visibility in plain words.",
		lede: "CiteRank.com has an MCP server and an API, so the AI assistant you already use can read your numbers and answer in plain words.",
		summary: "Your visibility data inside Claude, ChatGPT, Cursor and other AI apps.",
		does: {
			title: "What the MCP server does",
			cards: [
				{
					title: "Nothing to install",
					text: "Claude and ChatGPT connect by signing in. Cursor, VS Code and other apps use an API key.",
				},
				{
					title: "Ask in plain words",
					text: "Your visibility on one AI tool, your top competitors this month, or why sentiment dropped.",
				},
				{
					title: "Read, or read and change",
					text: `Let an app only read, or let it make the changes you ask for. Changes need ${GROWTH}.`,
				},
				{
					title: "Your role, your brands",
					text: "A key or an app acts as the person who made it, with their role and their brands.",
				},
			],
			after: {
				title: "For developers and data teams",
				text: "The Metrics API reads the same figures over HTTPS, for your own dashboards and scripts. It is on every plan.",
			},
		},
		flow: {
			title: "Connect an AI assistant",
			lede: "It takes one address, and no key for Claude or ChatGPT.",
			steps: [
				{ title: "Copy the server address", text: "It is in the settings, beside your API keys." },
				{ title: "Add it to your assistant", text: "As a connector in Claude or ChatGPT, or with a key elsewhere." },
				{ title: "Allow the app", text: "Choose read only, or the changes you ask for." },
				{ title: "Ask a question", text: "Start by asking it to list your brands." },
			],
			guide: { label: "Read the MCP server guide", href: "/docs/api/mcp" },
		},
		glance: [
			{ label: "Kind", value: GROUP_LABELS.workflow },
			{ label: "Connects", value: "Claude, ChatGPT, Cursor, VS Code and other MCP apps" },
			{
				label: "What it can read",
				value:
					"Visibility, mentions, citations, questions, AI traffic, reports, content, site audits and the Action Center",
			},
			{ label: "Changes", value: `On ${GROWTH} and above, and only when you ask` },
			{ label: "During the trial", value: "Apps connect with an API key; signing in starts with a paid plan" },
			{ label: "Limit", value: "120 requests a minute for each key or app" },
			{ label: "Never", value: "Sends a page to your CMS through MCP" },
			{ label: "Plans", value: `Reading on every plan; changes on ${GROWTH}` },
		],
		faqs: [
			{
				question: "Which AI assistants can connect?",
				answer:
					"Claude and ChatGPT connect by signing in to CiteRank.com, with no key. Cursor, VS Code and other MCP apps connect with an API key that you create in the settings. There is nothing to install, only a server address to paste.",
			},
			{
				question: "Can an AI assistant change my data?",
				answer: `Only if you allow it, and only on ${GROWTH} or above. On a lower plan an assistant reads, and a request to change something is refused with the reason. You can also connect an app so that it only reads your data.`,
			},
			{
				question: "Is there a limit on requests?",
				answer:
					"Yes. Each key, and each app you connected by signing in, may make 120 requests a minute. Over the limit a request is refused before anything runs. An app you have not used for 30 days is disconnected on its own.",
			},
		],
		closing: {
			title: "Ask your assistant about your brand",
			text: "Connect Claude or ChatGPT by signing in, with nothing to install.",
		},
	},
];

export function integrationPath(integration: Integration): string {
	return `/integration/${integration.slug}`;
}

/** An integration on an index or under another's page. `slug` finds its mark. */
export interface IntegrationCard extends IndexCard {
	slug: string;
}

function card(integration: Integration): IntegrationCard {
	return {
		slug: integration.slug,
		href: integrationPath(integration),
		tag: GROUP_LABELS[integration.group],
		title: integration.name,
		body: integration.summary,
	};
}

/** Everything an integration's page shows, or nothing when the address names none. */
export function integrationPage(
	slug: string,
): { integration: Integration; path: string; others: IntegrationCard[] } | undefined {
	const integration = integrations.find((entry) => entry.slug === slug);
	if (!integration) return undefined;
	return {
		integration,
		path: integrationPath(integration),
		others: integrations.filter((entry) => entry.slug !== slug).map(card),
	};
}

export function integrationCards(): IntegrationCard[] {
	return integrations.map(card);
}

/** What people ask for that the product does not connect to today. */
export interface NotConnected {
	name: string;
	kind: string;
	text: string;
}

export const NOT_CONNECTED: NotConnected[] = [
	{
		name: "A Shopify store sign-in",
		kind: GROUP_LABELS.stores,
		text: "Orders and products reach us through a pixel and a feed today, not through a connection to the store.",
	},
	{
		name: "Looker Studio",
		kind: "Reporting",
		text: "There is no connector. Reports can be exported, and the API and the MCP server read the same numbers.",
	},
	{
		name: "Google Merchant Center",
		kind: GROUP_LABELS.stores,
		text: "It is not connected. A product feed covers the catalog.",
	},
	{
		name: "Google Docs",
		kind: "Writing",
		text: "It is not connected. A page can be copied out of the editor.",
	},
	{
		name: "Google Keyword Planner",
		kind: GROUP_LABELS.analytics,
		text: "It is not connected. Search volumes are Google Ads figures that DataForSEO supplies.",
	},
];
