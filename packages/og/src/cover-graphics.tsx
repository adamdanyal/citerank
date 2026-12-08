/** @jsxRuntime automatic */
import { ELMO_BRAND_COLOR } from "@workspace/config/constants";
import {
	Activity,
	Ban,
	Binoculars,
	BookOpen,
	Bot,
	Braces,
	BrainCircuit,
	Building2,
	CalendarClock,
	CalendarDays,
	ChartColumn,
	ChartPie,
	CodeXml,
	EqualNot,
	EyeOff,
	FileChartColumn,
	FileText,
	Gauge,
	Ghost,
	Globe,
	Hourglass,
	ListOrdered,
	type LucideIcon,
	MapPin,
	MessagesSquare,
	MousePointerClick,
	Newspaper,
	NotebookPen,
	PenLine,
	Quote,
	Scale,
	SearchCheck,
	Smile,
	Swords,
	Target,
	TrendingDown,
	Trophy,
	Users,
	WandSparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import { SiGooglesearchconsole, SiJavascript, SiReddit, SiWikipedia, SiYoutube } from "react-icons/si";
import type { CoverGraphic, CoverLogo, CoverPictogram } from "./cover-names";
import { measure } from "./cover-type";
import { MARK_DATA_URI } from "./render";

/** Every graphic fills one square of this side. */
export const GRAPHIC_SIDE = 280;

const INK = "#1a1917";
const TINT = "#faccab";
const TILE_EDGE = "#f0dfd3";
const DISPLAY = "Schibsted Grotesk";
const LABEL = "Inter";

const RADIUS = 56;
const LOGO_SIDE = 150;
const PICTOGRAM_SIDE = 156;
const TILE_PAD = 22;

// A letter of the label face, as a share of its size. Rounded up, so a label never reaches the tile's edge.
const LABEL_LETTER = 0.62;

const PICTOGRAMS: Record<CoverPictogram, LucideIcon> = {
	activity: Activity,
	ban: Ban,
	binoculars: Binoculars,
	"book-open": BookOpen,
	bot: Bot,
	braces: Braces,
	"brain-circuit": BrainCircuit,
	"building-2": Building2,
	"calendar-clock": CalendarClock,
	"calendar-days": CalendarDays,
	"chart-column": ChartColumn,
	"chart-pie": ChartPie,
	"code-xml": CodeXml,
	"equal-not": EqualNot,
	"eye-off": EyeOff,
	"file-chart-column": FileChartColumn,
	"file-text": FileText,
	gauge: Gauge,
	ghost: Ghost,
	globe: Globe,
	hourglass: Hourglass,
	"list-ordered": ListOrdered,
	"map-pin": MapPin,
	"messages-square": MessagesSquare,
	"mouse-pointer-click": MousePointerClick,
	newspaper: Newspaper,
	"notebook-pen": NotebookPen,
	"pen-line": PenLine,
	quote: Quote,
	scale: Scale,
	"search-check": SearchCheck,
	smile: Smile,
	swords: Swords,
	target: Target,
	"trending-down": TrendingDown,
	trophy: Trophy,
	users: Users,
	"wand-sparkles": WandSparkles,
};

function GoogleMark() {
	return (
		<svg viewBox="0 0 48 48" width={LOGO_SIDE} height={LOGO_SIDE}>
			<title>Google</title>
			<path
				fill="#ea4335"
				d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
			/>
			<path
				fill="#4285f4"
				d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
			/>
			<path
				fill="#fbbc05"
				d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
			/>
			<path
				fill="#34a853"
				d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
			/>
		</svg>
	);
}

function MicrosoftMark() {
	return (
		<svg viewBox="0 0 23 23" width={LOGO_SIDE} height={LOGO_SIDE}>
			<title>Microsoft</title>
			<rect x="1" y="1" width="10" height="10" fill="#f25022" />
			<rect x="12" y="1" width="10" height="10" fill="#7fba00" />
			<rect x="1" y="12" width="10" height="10" fill="#00a4ef" />
			<rect x="12" y="12" width="10" height="10" fill="#ffb900" />
		</svg>
	);
}

// The letters of this mark are cut out of its square, so the square stands on the black they are printed in.
function JavaScriptMark() {
	return (
		<div style={{ display: "flex", backgroundColor: "#000000", borderRadius: 6 }}>
			<SiJavascript size={LOGO_SIDE} fill="#f7df1e" />
		</div>
	);
}

const LOGOS: Record<CoverLogo, () => ReactNode> = {
	google: GoogleMark,
	javascript: JavaScriptMark,
	linkedin: () => <FaLinkedin size={LOGO_SIDE} fill="#0a66c2" />,
	microsoft: MicrosoftMark,
	openai: () => <RiOpenaiFill size={LOGO_SIDE} fill="#000000" />,
	reddit: () => <SiReddit size={LOGO_SIDE} fill="#ff4500" />,
	"search-console": () => <SiGooglesearchconsole size={LOGO_SIDE} fill="#458cf5" />,
	wikipedia: () => <SiWikipedia size={LOGO_SIDE} fill="#000000" />,
	youtube: () => <SiYoutube size={LOGO_SIDE} fill="#ff0000" />,
};

function Tile({ tinted, children }: { tinted?: boolean; children: ReactNode }) {
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				width: GRAPHIC_SIDE,
				height: GRAPHIC_SIDE,
				borderRadius: RADIUS,
				backgroundColor: tinted ? TINT : "#ffffff",
				...(tinted ? {} : { border: `2px solid ${TILE_EDGE}` }),
			}}
		>
			{children}
		</div>
	);
}

const FIGURE_TRACKING = -40;

/** The largest size, up to `most`, at which the figure fits the room. */
const figureSize = (figure: string, most: number, room: number) =>
	Math.min(most, Math.floor(room / measure(figure, FIGURE_TRACKING)));

function Label({ text, most, room }: { text: string; most: number; room: number }) {
	return (
		<div
			style={{
				fontFamily: LABEL,
				fontWeight: 600,
				fontSize: Math.min(most, Math.floor(room / (text.length * LABEL_LETTER))),
				color: INK,
				whiteSpace: "nowrap",
			}}
		>
			{text}
		</div>
	);
}

function Figure({ figure, label }: { figure: string; label?: string }) {
	const room = GRAPHIC_SIDE - 2 * TILE_PAD;
	const fontSize = figureSize(figure, 150, room);
	return (
		<Tile tinted>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 700,
					fontSize,
					lineHeight: 1,
					letterSpacing: (fontSize * FIGURE_TRACKING) / 1000,
					color: ELMO_BRAND_COLOR,
					whiteSpace: "nowrap",
				}}
			>
				{figure}
			</div>
			{label ? (
				<div style={{ display: "flex", marginTop: 10 }}>
					<Label text={label} most={27} room={room} />
				</div>
			) : null}
		</Tile>
	);
}

const RING = { radius: 118, width: 40 };

function Ring({ figure, label, share }: { figure: string; label?: string; share: number }) {
	const around = 2 * Math.PI * RING.radius;
	const centre = GRAPHIC_SIDE / 2;
	const room = 2 * (RING.radius - RING.width / 2) - 28;
	const fontSize = figureSize(figure, 78, room);
	return (
		<div style={{ display: "flex", flexDirection: "column", width: GRAPHIC_SIDE, height: GRAPHIC_SIDE }}>
			<svg viewBox={`0 0 ${GRAPHIC_SIDE} ${GRAPHIC_SIDE}`} width={GRAPHIC_SIDE} height={GRAPHIC_SIDE}>
				<title>{figure}</title>
				<circle cx={centre} cy={centre} r={RING.radius} fill="none" stroke={TINT} strokeWidth={RING.width} />
				<circle
					cx={centre}
					cy={centre}
					r={RING.radius}
					fill="none"
					stroke={ELMO_BRAND_COLOR}
					strokeWidth={RING.width}
					strokeDasharray={`${(around * Math.min(Math.max(share, 0), 100)) / 100} ${around}`}
					transform={`rotate(-90 ${centre} ${centre})`}
				/>
			</svg>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					width: GRAPHIC_SIDE,
					height: GRAPHIC_SIDE,
					marginTop: -GRAPHIC_SIDE,
				}}
			>
				<div
					style={{
						fontFamily: DISPLAY,
						fontWeight: 700,
						fontSize,
						lineHeight: 1,
						letterSpacing: (fontSize * FIGURE_TRACKING) / 1000,
						color: INK,
						whiteSpace: "nowrap",
					}}
				>
					{figure}
				</div>
				{label ? (
					<div style={{ display: "flex", marginTop: 6 }}>
						<Label text={label} most={22} room={room} />
					</div>
				) : null}
			</div>
		</div>
	);
}

/** The graphic of a cover. A page that names none carries the brand's own mark. */
export function CoverGraphicTile({ graphic }: { graphic?: CoverGraphic }) {
	if (!graphic) {
		return (
			<Tile>
				<img src={MARK_DATA_URI} alt="" width={LOGO_SIDE} height={LOGO_SIDE} />
			</Tile>
		);
	}
	if ("logo" in graphic) return <Tile>{LOGOS[graphic.logo]()}</Tile>;
	if ("icon" in graphic) {
		const Pictogram = PICTOGRAMS[graphic.icon];
		return (
			<Tile tinted>
				<Pictogram size={PICTOGRAM_SIDE} color={ELMO_BRAND_COLOR} strokeWidth={2} />
			</Tile>
		);
	}
	if (graphic.share === undefined) return <Figure figure={graphic.figure} label={graphic.label} />;
	return <Ring figure={graphic.figure} label={graphic.label} share={graphic.share} />;
}
