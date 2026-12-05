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
} as const;

export type AppScreen = keyof typeof APP_SCREENS;

const WIDTHS = [780, 1440, 2160];
const PHONE_WIDTHS = [780, 1170];

const HERO_WIDTHS = [900, 1800];

/** One screen as a picture: the phone-shaped photo on a phone, the desktop one from there up. */
export function AppPicture({
	screen,
	sizes,
	priority = false,
	shape = "wide",
}: {
	screen: AppScreen;
	sizes?: string;
	/** For the one picture at the top of a page; the rest wait until they are scrolled to. */
	priority?: boolean;
	/** "beside" is the app's main area without its side menu, cut 4:3 to stand beside a page's head. */
	shape?: "wide" | "beside";
}) {
	const beside = shape === "beside";
	const widths = beside ? HERO_WIDTHS : WIDTHS;
	const file = (width: number) => `/product/${screen}-${beside ? "hero-" : ""}${width}.webp`;
	return (
		<picture>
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

export const SAMPLE_BRAND_NOTE = "Brewline Coffee is a made-up brand.";

export function AppShot({
	screen,
	sizes,
	priority,
	shape,
	className = "",
}: {
	screen: AppScreen;
	sizes?: string;
	priority?: boolean;
	shape?: "wide" | "beside";
	className?: string;
}) {
	return (
		<figure className={`min-w-0 ${className}`}>
			<BrowserFrame>
				<AppPicture screen={screen} sizes={sizes} priority={priority} shape={shape} />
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
