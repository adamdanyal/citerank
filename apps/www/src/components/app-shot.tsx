import { BrowserFrame } from "@/components/home/ui";

/* The app's own screens, photographed on its sample brand at desktop and phone width. */
export const APP_SCREENS = {
	overview: "The visibility screen: a score, the next goal, and where each rival stands",
	mentions: "The mentions screen: each answer that names the brand, with its tone",
	citations: "The citations screen: the pages AI tools quote, with yours marked",
	shopping: "The products screen: which products AI tools show, and where",
	competitors: "The competitors screen: each rival's visibility beside yours",
	prompts: "The prompts screen: every tracked question with its visibility, mentions and citations",
	suggestions: "The suggestions screen: questions worth tracking next",
	fanout: "The fan-outs screen: the searches an AI tool runs behind one question",
	traffic: "The AI traffic screen: visits that came from AI tools",
	actions: "The actions screen: a ranked list of what to do next",
	audit: "The audit screen: what on your site stops AI tools from reading it",
	content: "The content screen: pages to write and pages to update",
	plan: "The content plan screen: what is being written, by whom and for when",
	editor: "The content editor: a draft with its brief and sources beside it",
	agents: "The agents screen: saved agents and what each one is waiting on",
	skills: "The skills screen: the instructions your agents can use",
	reports: "The reports screen: weekly and monthly reports ready to share",
	chat: "The chat screen: a box to ask questions about your own data",
	mcp: "The settings screen for connecting AI apps over MCP",
	settings: "The integrations screen: Search Console, Analytics and CMS connections",
	chatting: "A chat in progress: an agent's finding and a draft waiting for approval",
	connect: "The window for connecting Claude, ChatGPT, Cursor and other AI apps",
	billing: "The plan screen: extra tracking by AI tool, with its price and volume discount",
	language: "The language and time zone screen, with the list of languages open",
	appearance: "The appearance screen: system, light and dark themes",
	team: "The team screen: each role and what it can do",
	menu: "The menu access screen: which parts of the menu each role sees",
	whitelabel: "The white label screen: a logo, name and colour for client reports",
	providers: "The AI providers screen: Anthropic, OpenAI, Gemini, Azure and OpenRouter",
	topics: "The topics tab: each topic with its visibility, share of voice and leading rival",
	volumes: "The volumes tab: an estimate of AI searches for each tracked question",
	"traffic-pages": "The pages tab: which pages AI visitors land on, and which get none",
	"traffic-conversions": "The conversions tab: the pages and AI answers that bring buyers, with revenue",
	"traffic-google": "The Google Search tab: Search Console queries that no tracked question covers yet",
	"traffic-bots": "The AI bots tab: which AI bots read the site, and which pages they read",
	"traffic-visits": "The visits tab: each recent visit from an AI tool, with its page and country",
	today: "The today tab: what waits for you, where you stand and what changed since yesterday",
	signals: "The signals tab: each change in AI answers with its type, impact and status",
	history: "The history tab: past actions, what each set out to do and what was measured",
	library: "The library tab: every page written or updated, with its type and status",
	"audit-pages": "The audit pages tab: each page with its score, its issues and its last check",
	"audit-issues": "The audit issues tab: the pages to check first, with the reason for each",
	"reports-scheduled": "The scheduled reports tab: reports made and sent on a set day",
	"chat-inbox": "The chat inbox: an agent's result waiting for an answer",
	"chat-scheduled": "The scheduled tab in Chat: work that runs on a date or on repeat",
	"chat-memory": "The memory tab: what Chat remembers between chats",
	"chat-connections": "The connections tab: the tools a brand has connected, such as Search Console and Analytics",
	"chat-files": "The files tab: everything Chat finished, filed by task",
} as const;

export type AppScreen = keyof typeof APP_SCREENS;

const WIDTHS = [780, 1440, 2160];
const PHONE_WIDTHS = [780, 1170];

const HERO_WIDTHS = [900, 1800];

/* A hero's picture is hidden below the wide layout. This one-pixel image is what a narrow screen is given for it, so nothing is downloaded there. */
const NOTHING = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/** One screen as a picture: the phone-shaped photo on a phone, the desktop one from there up. */
export function AppPicture({
	screen,
	sizes,
	priority = false,
	shape = "wide",
	wideOnly = false,
}: {
	screen: AppScreen;
	sizes?: string;
	/** For the one picture at the top of a page; the rest wait until they are scrolled to. */
	priority?: boolean;
	/** "beside" is the app's main area without its side menu, cut 4:3 to stand beside a page's head. */
	shape?: "wide" | "beside";
	/** For a hero's picture, which its page hides below the wide layout. */
	wideOnly?: boolean;
}) {
	const beside = shape === "beside";
	const widths = beside ? HERO_WIDTHS : WIDTHS;
	const file = (width: number) => `/product/${screen}-${beside ? "hero-" : ""}${width}.webp`;
	return (
		<picture>
			{wideOnly ? <source media="(max-width: 1023px)" srcSet={NOTHING} /> : null}
			<source
				media="(max-width: 639px)"
				srcSet={PHONE_WIDTHS.map((width) => `/product/${screen}-m-${width}.webp ${width}w`).join(", ")}
				sizes="94vw"
				width={780}
				height={1200}
			/>
			<img
				src={file(beside ? 900 : 1440)}
				srcSet={widths.map((width) => `${file(width)} ${width}w`).join(", ")}
				sizes={sizes ?? (beside ? "(min-width: 1024px) min(660px, 54vw), 94vw" : "(min-width: 1280px) 1152px, 94vw")}
				width={beside ? 900 : 1440}
				height={beside ? 675 : 900}
				alt={APP_SCREENS[screen]}
				loading={priority ? undefined : "lazy"}
				fetchPriority={priority ? "high" : undefined}
				decoding="async"
				className={`block aspect-[13/20] h-auto w-full ${beside ? "sm:aspect-[4/3]" : "sm:aspect-[8/5]"}`}
			/>
		</picture>
	);
}

export function AppShot({
	screen,
	sizes,
	priority,
	shape,
	wideOnly,
	className = "",
}: {
	screen: AppScreen;
	sizes?: string;
	priority?: boolean;
	shape?: "wide" | "beside";
	wideOnly?: boolean;
	className?: string;
}) {
	return (
		<figure className={`min-w-0 ${className}`}>
			<BrowserFrame>
				<AppPicture screen={screen} sizes={sizes} priority={priority} shape={shape} wideOnly={wideOnly} />
			</BrowserFrame>
		</figure>
	);
}

/** The top of a screen, cropped for a card: the phone photo, which stays readable at card width. */
export function AppShotCrop({ screen, className = "" }: { screen: AppScreen; className?: string }) {
	return (
		<img
			src={`/product/${screen}-m-780.webp`}
			width={780}
			height={480}
			alt={APP_SCREENS[screen]}
			loading="lazy"
			decoding="async"
			className={`block aspect-[13/8] w-full object-cover object-top ${className}`}
		/>
	);
}
