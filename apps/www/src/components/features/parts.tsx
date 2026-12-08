import {
	ArrowRight,
	BookOpen,
	Bot,
	ChartNoAxesColumn,
	Check,
	ClipboardList,
	Code,
	Download,
	Eye,
	Gauge,
	History,
	LayoutGrid,
	ListChecks,
	Lock,
	MessageSquare,
	Package,
	PencilLine,
	Plus,
	Quote,
	Ruler,
	Scale,
	Search,
	ShoppingBag,
	Sparkles,
	Tag,
	Target,
	TrendingUp,
	Trophy,
	User,
	Users,
	Zap,
} from "lucide-react";
import { type CSSProperties, Fragment, type ReactNode, useEffect, useRef, useState } from "react";
import { DISPLAY_S, HEADING, LEAD, LINK } from "@/components/citerank/v2/kit";
import { externalRel } from "@/lib/external-link";

/*
 * What moves on a feature page. Nothing is ever hidden while it waits: a part
 * stands finished in the page as sent, and a script only plays its entrance
 * at the moment it scrolls into view. The card at the top of a page and the
 * button's band of light wait for an attribute a script sets too. With
 * scripting off, or with motion turned down, the page is still and complete.
 */
const FX_CSS = `
.fx-grow{transform-origin:left center}
.fx-draw{stroke-dasharray:1;stroke-dashoffset:0}
@keyframes fx-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes fx-pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
@keyframes fx-grow{from{transform:scaleX(0)}to{transform:none}}
@keyframes fx-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes fx-scan{0%,7%{opacity:0;transform:translateY(7px)}15%,76%{opacity:1;transform:none}88%,100%{opacity:0;transform:translateY(-4px)}}
@keyframes fx-pulse{0%,100%{opacity:1;transform:none}50%{opacity:.55;transform:scale(.72)}}
@keyframes fx-shine{0%,60%{transform:translateX(-140%) skewX(-18deg)}100%{transform:translateX(520%) skewX(-18deg)}}
@keyframes fx-twinkle{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes fx-float{0%,100%{margin-top:0}50%{margin-top:-8px}}
@keyframes fx-flow{from{top:94%;opacity:0}25%{opacity:1}to{top:2%;opacity:0}}
@keyframes fx-spin{to{rotate:360deg}}
@keyframes fx-new{0%,12%{background-color:var(--color-blue-50)}40%,100%{background-color:transparent}}
@keyframes fx-act{0%,70%,100%{box-shadow:0 0 0 0 rgb(26 25 23/0)}80%{box-shadow:0 0 0 4px rgb(26 25 23/.12)}}
@keyframes fx-ping{0%{box-shadow:0 0 0 0 rgb(22 163 74/.5)}70%{box-shadow:0 0 0 7px rgb(22 163 74/0)}100%{box-shadow:0 0 0 0 rgb(22 163 74/0)}}
@keyframes fx-breathe{from{transform:scaleX(.72)}to{transform:none}}
@media (prefers-reduced-motion: no-preference){
.fx-up[data-fx="run"]{animation:fx-up 620ms cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(min(var(--i,0),8)*60ms)}
.fx-pop[data-fx="run"]{animation:fx-pop 420ms cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(min(var(--i,0),14)*22ms)}
.fx-grow[data-fx="run"]{animation:fx-grow 900ms cubic-bezier(.3,.7,.2,1) both;animation-delay:calc(min(var(--i,0),8)*60ms)}
.fx-draw[data-fx="run"]{animation:fx-draw 1400ms cubic-bezier(.3,.7,.2,1) both;animation-delay:calc(min(var(--i,0),8)*90ms)}
[data-fx="loop"] .fx-scan{animation:fx-scan 7s infinite;animation-delay:calc(var(--i,0)*650ms - 4600ms)}
[data-fx="loop"] .fx-pulse{animation:fx-pulse 2s ease-in-out infinite}
[data-fx="loop"] .fx-shine{animation:fx-shine 3.2s ease-in-out infinite}
[data-fx="loop"] .fx-twinkle{animation:fx-twinkle 3.8s ease-in-out infinite;animation-delay:calc(var(--i,0)*-470ms)}
@media (min-width:64rem){[data-fx="loop"] .fx-float{animation:fx-float 5s ease-in-out infinite;animation-delay:calc(var(--i,0)*700ms)}}
[data-fx="loop"] .fx-flow{animation:fx-flow 2.8s linear infinite}
[data-fx="loop"] .fx-new{animation:fx-new 6s ease-in-out infinite}
[data-fx="loop"] .fx-act{animation:fx-act 3.2s ease-in-out infinite}
[data-fx="loop"] .fx-ping{animation:fx-ping 2s infinite}
[data-fx="loop"] .fx-spin{animation:fx-spin 18s linear infinite}
[data-fx="loop"] .fx-breathe{animation:fx-breathe 3s ease-in-out infinite alternate;animation-delay:calc(var(--i,0)*-400ms)}
}
`;

export function FeatureStyles() {
	return <style>{FX_CSS}</style>;
}

const ENTRANCES = ".fx-up,.fx-pop,.fx-grow,.fx-draw";

/*
 * Plays the entrance of each marked part once, as it comes up from under the
 * screen. A part that is on screen when the page opens, or that is already
 * well inside the screen by the time the browser reports it, is left as it
 * is, so nothing a visitor is reading ever blinks. It looks for the parts
 * once, when it is set on the page, so each page gives it its own key.
 */
export function Entrances() {
	useEffect(() => {
		if (!("IntersectionObserver" in window)) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					observer.unobserve(entry.target);
					if (entry.boundingClientRect.top > window.innerHeight * 0.7) entry.target.setAttribute("data-fx", "run");
				}
			},
			{ rootMargin: "0px 0px 12% 0px" },
		);
		for (const part of document.querySelectorAll(ENTRANCES)) {
			if (part.getBoundingClientRect().top >= window.innerHeight) observer.observe(part);
		}
		return () => observer.disconnect();
	}, []);
	return null;
}

const FIRST_MOVES = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"] as const;
const QUIET_START_MS = 6000;

/*
 * The part of a page that keeps moving: the card beside its headline, and the
 * band of light on its main button. It starts once the visitor moves or a few
 * seconds have passed, so the page finishes drawing first, and it never starts
 * with motion turned down.
 */
export function Looping({
	children,
	className = "",
	as: Tag = "div",
}: {
	children: ReactNode;
	className?: string;
	as?: "div" | "section";
}) {
	const [moving, setMoving] = useState(false);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const start = () => {
			setMoving(true);
			window.clearTimeout(wait);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
		const wait = window.setTimeout(start, QUIET_START_MS);
		for (const move of FIRST_MOVES) window.addEventListener(move, start, { passive: true });
		return () => {
			window.clearTimeout(wait);
			for (const move of FIRST_MOVES) window.removeEventListener(move, start);
		};
	}, []);

	return (
		<Tag data-fx={moving ? "loop" : undefined} className={className}>
			{children}
		</Tag>
	);
}

/** A drawing that keeps moving only while it is on screen, and never with motion turned down. */
export function Live({ children, className = "" }: { children: ReactNode; className?: string }) {
	const ref = useRef<HTMLDivElement | null>(null);
	const [moving, setMoving] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node || !("IntersectionObserver" in window)) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const observer = new IntersectionObserver(([entry]) => setMoving(Boolean(entry?.isIntersecting)));
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={ref} data-fx={moving ? "loop" : undefined} className={className}>
			{children}
		</div>
	);
}

/** The place of a part in its group, which sets how soon after its neighbours it moves. */
export function nth(index: number): CSSProperties {
	return { "--i": index } as CSSProperties;
}

/* How a page's small labels and section heads are set. Each follows one family of the product's pages. */
export type Look = "editorial" | "product" | "tracker" | "platform";

const LABEL_BASE = "mb-5 w-fit text-[0.8125rem] leading-5 font-medium";
const LABEL_LOOK: Record<Look, string> = {
	editorial: `${LABEL_BASE} rounded-lg bg-white px-3 py-1 text-ink ring-1 ring-zinc-200`,
	product: `${LABEL_BASE} rounded-full bg-white px-3.5 py-1 text-zinc-700 ring-1 ring-zinc-200`,
	tracker: `${LABEL_BASE} flex items-center gap-2 text-ink`,
	platform: `${LABEL_BASE} text-zinc-600`,
};

/** The few words over a heading that name what the section is. */
export function Label({ look, children, center = false }: { look: Look; children: ReactNode; center?: boolean }) {
	return (
		<p className={`${LABEL_LOOK[look]} ${center ? "mx-auto" : ""}`}>
			{look === "tracker" ? <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" /> : null}
			{children}
		</p>
	);
}

const MARKUP = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;

/** A sentence from the page's data: `**words**` stand out, and `[words](address)` is a link. */
export function Rich({ text }: { text: string }) {
	const parts = text.split(MARKUP);
	return (
		<>
			{parts.map((part, index) => {
				const at = parts.slice(0, index).join("").length;
				if (part.startsWith("**")) {
					return (
						<strong key={at} className="font-semibold text-ink">
							{part.slice(2, -2)}
						</strong>
					);
				}
				const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
				if (link) {
					return (
						<a
							key={at}
							href={link[2]}
							rel={link[2].startsWith("http") ? externalRel(link[2]) : undefined}
							className={`${LINK} text-ink`}
						>
							{link[1]}
						</a>
					);
				}
				return <Fragment key={at}>{part}</Fragment>;
			})}
		</>
	);
}

/** A link at the foot of a head or a card, with the arrow that says it leads on. */
export function MoreLink({ href, children, down = false }: { href: string; children: ReactNode; down?: boolean }) {
	return (
		<a
			href={href}
			className="group/more inline-flex w-fit items-center gap-1.5 rounded-sm text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:text-rust focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust"
		>
			{children}
			<ArrowRight
				aria-hidden="true"
				className={`size-4 transition-transform duration-200 ${down ? "rotate-90" : "group-hover/more:translate-x-0.5"}`}
			/>
		</a>
	);
}

interface HeadParts {
	look: Look;
	label?: ReactNode;
	title: string;
	intro?: string;
	more?: { href: string; label: string };
	id?: string;
}

function CenterHead({ look, label, title, intro, more, id }: HeadParts) {
	return (
		<div className="mx-auto max-w-[52rem] text-center">
			{label ? (
				<Label look={look} center>
					{label}
				</Label>
			) : null}
			<h2 id={id} className={`${HEADING} mx-auto max-w-[24ch] text-ink`}>
				{title}
			</h2>
			{intro ? (
				<p className={`${LEAD} mx-auto mt-5 max-w-[60ch] text-zinc-600`}>
					<Rich text={intro} />
				</p>
			) : null}
			{more ? (
				<p className="mt-5 flex justify-center">
					<MoreLink href={more.href}>{more.label}</MoreLink>
				</p>
			) : null}
		</div>
	);
}

function StackHead({ look, label, title, intro, more, id, wide }: HeadParts & { wide: boolean }) {
	return (
		<div>
			{label ? <Label look={look}>{label}</Label> : null}
			<h2 id={id} className={`${HEADING} ${wide ? "max-w-[44ch]" : "max-w-[26ch]"} text-ink`}>
				{title}
			</h2>
			{intro ? (
				<p className={`${LEAD} mt-5 max-w-[62ch] text-zinc-600`}>
					<Rich text={intro} />
				</p>
			) : null}
			{more ? (
				<p className="mt-5">
					<MoreLink href={more.href}>{more.label}</MoreLink>
				</p>
			) : null}
		</div>
	);
}

/* The heading on the left and its sentence on the right, level with the heading's foot. A heading with no sentence may run wider. */
function BesideHead({ look, label, title, intro, more, id, wide }: HeadParts & { wide: boolean }) {
	const editorial = look === "editorial";
	const heading = editorial ? DISPLAY_S : HEADING;
	if (!intro) {
		return (
			<div>
				{label ? <Label look={look}>{label}</Label> : null}
				<h2 id={id} className={`${heading} ${wide ? "max-w-[24ch]" : "max-w-[16ch]"} text-ink`}>
					{title}
				</h2>
			</div>
		);
	}
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:items-end">
			<div className="min-w-0">
				{label ? <Label look={look}>{label}</Label> : null}
				<h2 id={id} className={`${heading} ${editorial ? "max-w-[15ch]" : "max-w-[20ch]"} text-ink`}>
					{title}
				</h2>
			</div>
			<div
				className={`min-w-0 ${editorial ? "border-zinc-300 max-lg:border-t max-lg:pt-6 lg:mb-1.5 lg:border-l lg:pl-6" : "lg:pb-1"}`}
			>
				<p className={`${LEAD} max-w-[58ch] text-zinc-700`}>
					<Rich text={intro} />
				</p>
				{more ? (
					<p className="mt-4">
						<MoreLink href={more.href}>{more.label}</MoreLink>
					</p>
				) : null}
			</div>
		</div>
	);
}

/*
 * A section's head. `editorial` and `platform` set the heading beside its
 * sentence; `product` and `tracker` stack them. `center` is for the sections
 * that stand in the middle of the page.
 */
export function Head({ center = false, wide = false, ...parts }: HeadParts & { center?: boolean; wide?: boolean }) {
	if (center) return <CenterHead {...parts} />;
	if (parts.look === "product" || parts.look === "tracker") return <StackHead {...parts} wide={wide} />;
	return <BesideHead {...parts} wide={wide} />;
}

/* The marks a card can open on. Each is named by what it stands for, so the page's data never names a drawing. */
const ICONS = {
	target: Target,
	trend: TrendingUp,
	gauge: Gauge,
	list: ListChecks,
	pencil: PencilLine,
	lock: Lock,
	history: History,
	user: User,
	users: Users,
	bot: Bot,
	chat: MessageSquare,
	code: Code,
	download: Download,
	eye: Eye,
	zap: Zap,
	tag: Tag,
	plus: Plus,
	scale: Scale,
	book: BookOpen,
	trophy: Trophy,
	quote: Quote,
	search: Search,
	bag: ShoppingBag,
	box: Package,
	ruler: Ruler,
	grid: LayoutGrid,
	sparkles: Sparkles,
	clipboard: ClipboardList,
	chart: ChartNoAxesColumn,
	check: Check,
} as const;

export type IconKey = keyof typeof ICONS;

export function Icon({ name, className = "size-[18px]" }: { name: IconKey; className?: string }) {
	const Drawn = ICONS[name];
	return <Drawn aria-hidden="true" className={className} strokeWidth={1.75} />;
}

/** The mark in its small tinted tile, as it opens a card. */
export function IconTile({ name }: { name: IconKey }) {
	return (
		<span
			aria-hidden="true"
			className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-paper-2 text-ink ring-1 ring-zinc-200"
		>
			<Icon name={name} />
		</span>
	);
}

/** A two-figure count, as it opens a card or a cell: 01, 02. */
export function Count({ index, round = false }: { index: number; round?: boolean }) {
	const text = String(index + 1).padStart(2, "0");
	return round ? (
		<span
			aria-hidden="true"
			className="grid size-10 place-items-center rounded-full bg-white font-mono text-[0.75rem] font-medium text-ink ring-1 ring-zinc-200"
		>
			{text}
		</span>
	) : (
		<span aria-hidden="true" className="font-mono text-[0.75rem] font-medium tracking-wide text-zinc-600">
			{text}
		</span>
	);
}

/** One small rounded word: a filter, a source, a step in a chain. */
function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
	return (
		<span
			className={`inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.8125rem] leading-5 text-zinc-700 ring-1 ring-zinc-200 ${className}`}
		>
			{children}
		</span>
	);
}

/** Steps of one chain, each on its chip with an arrow before the next. */
export function Flow({ steps, className = "" }: { steps: string[]; className?: string }) {
	return (
		<ol className={`flex flex-wrap items-center gap-x-2 gap-y-2.5 ${className}`}>
			{steps.map((step, index) => (
				<li key={step} className="flex items-center gap-2">
					{index > 0 ? <ArrowRight aria-hidden="true" className="size-3.5 text-zinc-500" /> : null}
					<Chip className="font-medium text-ink">{step}</Chip>
				</li>
			))}
		</ol>
	);
}
