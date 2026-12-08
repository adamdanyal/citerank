/** @jsxRuntime automatic */
import { ELMO_BRAND_COLOR } from "@workspace/config/constants";
import { CoverGraphicTile, GRAPHIC_SIDE } from "./cover-graphics";
import type { CoverGraphic } from "./cover-names";
import { measure } from "./cover-type";
import { MARK_DATA_URI } from "./render";

export const COVER_WIDTH = 1200;
export const COVER_HEIGHT = 630;

const INK = "#1a1917";
const PAPER = "#fbf6f3";
const BAND = "#faccab";
const DISPLAY = "Schibsted Grotesk";

const EDGE = 70;
const FOOT = 26;
const BRAND = { top: 52, side: 40 };
const TITLE_LIFT = 30;
const BAND_PAD = 12;

// The title keeps to the left two thirds, clear of the graphic on the right.
const TITLE_ROOM = 720;
const SIZES = [104, 96, 88, 80, 72, 66, 60, 54, 48];
const LINE_HEIGHT = 1.16;
const MOST_LINES = 4;
const TITLE_HEIGHT = 380;

const TRACKING = -25;

export interface TitleCardOptions {
	title: string;
	/** The one or two words of the title that stand on a band of tint. */
	mark?: string;
	/** What stands beside the title. Left out, the brand's own mark does. */
	graphic?: CoverGraphic;
}

interface Run {
	text: string;
	marked: boolean;
}

const width = (text: string) => measure(text, TRACKING);
const SPACE = width(" ");

const bare = (word: string) => word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

/** The title as the runs a line may break between: its words, with the marked ones kept together. */
function runs(title: string, mark: string | undefined): Run[] {
	const words = title.trim().split(/\s+/).filter(Boolean);
	const wanted = mark?.trim().split(/\s+/).map(bare).filter(Boolean) ?? [];
	const start =
		wanted.length === 0
			? -1
			: words.findIndex((_, at) => wanted.every((word, offset) => bare(words[at + offset] ?? "") === word));
	if (start === -1) return words.map((text) => ({ text, marked: false }));
	return [
		...words.slice(0, start).map((text) => ({ text, marked: false })),
		{ text: words.slice(start, start + wanted.length).join(" "), marked: true },
		...words.slice(start + wanted.length).map((text) => ({ text, marked: false })),
	];
}

const lineWidth = (line: Run[]) => line.reduce((total, run) => total + width(run.text), (line.length - 1) * SPACE);

function wrap(all: Run[], room: number): Run[][] {
	const lines: Run[][] = [];
	for (const run of all) {
		const line = lines.at(-1);
		if (line && lineWidth([...line, run]) <= room) line.push(run);
		else lines.push([run]);
	}
	return lines;
}

/** Every way to set the runs on this many lines. */
function* settings(all: Run[], count: number): Generator<Run[][]> {
	if (count === 1) {
		yield [all];
		return;
	}
	for (let first = 1; first <= all.length - (count - 1); first++) {
		for (const rest of settings(all.slice(first), count - 1)) yield [all.slice(0, first), ...rest];
	}
}

// A line under this share of the longest one reads as a stray word.
const STRAY = 0.4;

/** The runs on this many lines of the most even lengths that fit the room, or nothing when every such setting leaves a stray word on a line of its own. */
function even(all: Run[], count: number, room: number): Run[][] | undefined {
	let best: Run[][] | undefined;
	let least = Number.POSITIVE_INFINITY;
	for (const lines of settings(all, count)) {
		const widths = lines.map(lineWidth);
		const longest = Math.max(...widths);
		if (longest > room || Math.min(...widths) < STRAY * longest) continue;
		const spread = widths.reduce((total, each) => total + each * each, 0);
		if (spread < least) {
			least = spread;
			best = lines;
		}
	}
	return best;
}

interface Fitted {
	fontSize: number;
	lines: Run[][];
}

/** The largest type the title takes in its room, and its lines there. A title too long for the smallest ends on an ellipsis. */
function fit(title: string, mark: string | undefined): Fitted {
	const all = runs(title, mark);
	const widest = Math.max(...all.map((run) => width(run.text)));
	let uneven: Fitted | undefined;
	for (const fontSize of SIZES) {
		const room = TITLE_ROOM / fontSize;
		if (widest > room) continue;
		const greedy = wrap(all, room);
		if (greedy.length > Math.min(MOST_LINES, Math.floor(TITLE_HEIGHT / (fontSize * LINE_HEIGHT)))) continue;
		const lines = even(all, greedy.length, room);
		if (lines) return { fontSize, lines };
		uneven ??= { fontSize, lines: greedy };
	}
	if (uneven) return uneven;
	const fontSize = SIZES.at(-1) ?? 48;
	const lines = wrap(all, TITLE_ROOM / fontSize).slice(0, MOST_LINES);
	const last = lines.at(-1)?.at(-1);
	if (last) last.text += "…";
	return { fontSize, lines };
}

/** A line's runs as it is drawn: neighbouring plain words in one piece, the marked ones in their own. */
function pieces(line: Run[]): Run[] {
	const drawn: Run[] = [];
	for (const run of line) {
		const last = drawn.at(-1);
		if (last && !last.marked && !run.marked) last.text += ` ${run.text}`;
		else drawn.push({ ...run });
	}
	return drawn;
}

const BREAK = /([.?!])\s+\S|\s*:\s+\S|\s+[–—]\s+\S|\s+\(/;
const SHORTEST = 8;

/**
 * A title as its cover carries it: up to its first full stop, question mark,
 * colon, dash or bracket, when what stands before that says enough.
 */
export function shortTitle(title: string): string {
	const whole = title.trim();
	const found = BREAK.exec(whole);
	if (!found) return whole;
	const head = whole.slice(0, found.index) + (found[1] === "?" || found[1] === "!" ? found[1] : "");
	return head.length < SHORTEST ? whole : head;
}

function Brand() {
	return (
		<div style={{ display: "flex", alignItems: "center", marginTop: BRAND.top, marginLeft: EDGE }}>
			<img src={MARK_DATA_URI} alt="" width={BRAND.side} height={BRAND.side} style={{ marginRight: 12 }} />
			<div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 28, letterSpacing: -0.35, color: INK }}>
				<div style={{ fontWeight: 700 }}>CiteRank</div>
				<div style={{ fontWeight: 600 }}>.com</div>
			</div>
		</div>
	);
}

/**
 * A page's share picture and a post's cover: the brand, a short title on the
 * left with a word or two on a band of tint, and one graphic of what the page
 * is about on the right.
 */
export function renderTitleCard({ title, mark, graphic }: TitleCardOptions) {
	const { fontSize, lines } = fit(title, mark);
	const lineHeight = Math.round(fontSize * LINE_HEIGHT);
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				width: "100%",
				height: "100%",
				backgroundColor: PAPER,
				color: INK,
			}}
		>
			<div style={{ display: "flex", flex: 1 }}>
				<div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
					<Brand />
					<div
						style={{
							display: "flex",
							flexDirection: "column",
							flex: 1,
							alignItems: "flex-start",
							justifyContent: "center",
							paddingLeft: EDGE,
							paddingBottom: TITLE_LIFT,
							fontFamily: DISPLAY,
							fontWeight: 700,
							fontSize,
							letterSpacing: (fontSize * TRACKING) / 1000,
						}}
					>
						{lines.map((line) => (
							<div
								key={line.map((run) => run.text).join(" ")}
								style={{ display: "flex", alignItems: "center", height: lineHeight, gap: fontSize * SPACE }}
							>
								{pieces(line).map((piece) => (
									<div
										key={piece.text}
										style={{
											display: "flex",
											alignItems: "center",
											height: lineHeight,
											whiteSpace: "nowrap",
											...(piece.marked
												? {
														backgroundColor: BAND,
														borderRadius: 6,
														paddingLeft: BAND_PAD,
														paddingRight: BAND_PAD,
														marginLeft: -BAND_PAD,
														marginRight: -BAND_PAD,
													}
												: {}),
										}}
									>
										{piece.text}
									</div>
								))}
							</div>
						))}
					</div>
				</div>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						width: GRAPHIC_SIDE + EDGE,
						// The graphic centres on the title, which starts below the brand.
						paddingTop: BRAND.top + BRAND.side - TITLE_LIFT,
					}}
				>
					<CoverGraphicTile graphic={graphic} />
				</div>
			</div>
			<div style={{ height: FOOT, backgroundColor: ELMO_BRAND_COLOR }} />
		</div>
	);
}
