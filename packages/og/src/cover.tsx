/** @jsxRuntime automatic */
import { ELMO_BRAND_COLOR } from "@workspace/config/constants";
import { MARK_DATA_URI } from "./render";

export const COVER_WIDTH = 1200;
export const COVER_HEIGHT = 630;

const INK = "#1a1917";
const PAPER = "#fbf6f3";
const RULE = "#ebe8e1";
const MUTED = "#5f594f";
const BAND = "#faccab";

const SANS = "Inter";
const DISPLAY = "Schibsted Grotesk";

const EDGE = 60;
const GAP = 44;
const CARD_WIDTH = 420;
const BAND_PAD = 9;
const MAX_LINES = 4;
// Short names stand five to the card on a line each; longer heads stand four, on two lines each.
const LIST_ROWS = { short: 5, long: 4, longFrom: 31 };

// The display face averages a little over half its size per letter. Rounded up, so a line never reaches the card.
const LETTER = 0.56;

export interface PostCoverOptions {
	title: string;
	/** The words of the title that stand on a band of tint. */
	mark?: string;
	/** One sentence under the title. */
	dek?: string;
	/** The card beside the title: what the post holds, by name. */
	list?: { title: string; items: string[]; note?: string };
}

export interface CoverSegment {
	text: string;
	marked: boolean;
}

function headlineSize(length: number): number {
	if (length <= 28) return 66;
	if (length <= 45) return 56;
	if (length <= 62) return 48;
	if (length <= 80) return 43;
	return 38;
}

const bare = (word: string) => word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

function markedWords(words: string[], mark: string | undefined): Set<number> {
	const wanted = mark?.trim().split(/\s+/).map(bare).filter(Boolean) ?? [];
	if (wanted.length === 0) return new Set();
	const start = words.findIndex((_, at) => wanted.every((word, offset) => bare(words[at + offset] ?? "") === word));
	return new Set(start === -1 ? [] : wanted.map((_, offset) => start + offset));
}

function wrap(words: string[], perLine: number): number[][] {
	const lines: number[][] = [];
	let length = 0;
	words.forEach((word, index) => {
		const line = lines.at(-1);
		if (line && length + 1 + word.length <= perLine) {
			line.push(index);
			length += 1 + word.length;
		} else {
			lines.push([index]);
			length = word.length;
		}
	});
	return lines;
}

/**
 * The title on lines of about equal length, each cut into runs of plain and
 * marked words. A title too long for its lines ends on an ellipsis.
 */
export function coverLines(
	title: string,
	mark: string | undefined,
	perLine: number,
	maxLines = MAX_LINES,
): CoverSegment[][] {
	const words = title.trim().split(/\s+/).filter(Boolean);
	const marked = markedWords(words, mark);
	let lines = wrap(words, perLine);
	const longest = Math.max(...words.map((word) => word.length));
	for (let narrower = perLine - 1; narrower >= longest; narrower--) {
		const tighter = wrap(words, narrower);
		if (tighter.length > lines.length) break;
		lines = tighter;
	}
	const cut = lines.length > maxLines;
	return lines.slice(0, maxLines).map((line, at) => {
		const segments: CoverSegment[] = [];
		for (const index of line) {
			const last = segments.at(-1);
			const isMarked = marked.has(index);
			if (last && last.marked === isMarked) last.text += ` ${words[index]}`;
			else segments.push({ text: words[index], marked: isMarked });
		}
		if (cut && at === maxLines - 1) segments[segments.length - 1].text += "…";
		return segments;
	});
}

function Brand() {
	return (
		<div style={{ display: "flex", alignItems: "center" }}>
			<img src={MARK_DATA_URI} alt="" width={46} height={46} style={{ marginRight: 14 }} />
			<div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 32, letterSpacing: -0.4, color: INK }}>
				<div style={{ fontWeight: 700 }}>CiteRank</div>
				<div style={{ fontWeight: 600 }}>.com</div>
			</div>
		</div>
	);
}

function Headline({ lines, fontSize }: { lines: CoverSegment[][]; fontSize: number }) {
	const lineHeight = Math.round(fontSize * 1.16);
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				marginTop: 34,
				fontFamily: DISPLAY,
				fontWeight: 700,
				fontSize,
				letterSpacing: -fontSize * 0.025,
				color: INK,
			}}
		>
			{lines.map((line) => (
				<div
					key={line.map((segment) => segment.text).join(" ")}
					style={{ display: "flex", alignItems: "center", height: lineHeight, gap: fontSize * 0.24 }}
				>
					{line.map((segment) => (
						<div
							key={segment.text}
							style={{
								display: "flex",
								alignItems: "center",
								height: lineHeight,
								whiteSpace: "nowrap",
								...(segment.marked
									? {
											backgroundColor: BAND,
											borderRadius: 4,
											paddingLeft: BAND_PAD,
											paddingRight: BAND_PAD,
											marginLeft: -BAND_PAD,
											marginRight: -BAND_PAD,
										}
									: {}),
							}}
						>
							{segment.text}
						</div>
					))}
				</div>
			))}
		</div>
	);
}

function ListCard({ list }: { list: NonNullable<PostCoverOptions["list"]> }) {
	const long = list.items.slice(0, LIST_ROWS.short).some((item) => item.length >= LIST_ROWS.longFrom);
	const rows = list.items.slice(0, long ? LIST_ROWS.long : LIST_ROWS.short);
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				width: CARD_WIDTH,
				flexShrink: 0,
				paddingTop: 32,
				paddingBottom: 30,
				paddingLeft: 34,
				paddingRight: 34,
				backgroundColor: "#ffffff",
				borderWidth: 2,
				borderStyle: "solid",
				borderColor: RULE,
				borderRadius: 20,
			}}
		>
			<div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 25, letterSpacing: -0.25, color: INK }}>
				{list.title}
			</div>
			{rows.map((item, index) => (
				<div key={item} style={{ display: "flex", alignItems: "flex-start", marginTop: index === 0 ? 20 : 15 }}>
					<div style={{ width: 28, flexShrink: 0, fontSize: 19, fontWeight: 500, lineHeight: 1.3, color: MUTED }}>
						{index + 1}
					</div>
					<div style={{ flex: 1, fontSize: 19, fontWeight: 600, lineHeight: 1.3, color: INK, lineClamp: long ? 2 : 1 }}>
						{item}
					</div>
				</div>
			))}
			{list.note ? (
				<div style={{ marginTop: 22, fontSize: 16, lineHeight: 1.4, color: MUTED, lineClamp: 2 }}>{list.note}</div>
			) : null}
		</div>
	);
}

/** A post's cover: the brand, its title with a few words on a band of tint, one sentence, and a card of what it holds. */
export function renderPostCover({ title, mark, dek, list }: PostCoverOptions) {
	const shown = list && list.items.length > 0 ? list : undefined;
	const column = COVER_WIDTH - 2 * EDGE - (shown ? CARD_WIDTH + GAP : 0);
	const fontSize = headlineSize(title.length);
	const lines = coverLines(title, mark, Math.floor(column / (fontSize * LETTER)));
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				width: "100%",
				height: "100%",
				backgroundColor: PAPER,
				fontFamily: SANS,
				color: INK,
			}}
		>
			<div
				style={{
					display: "flex",
					flex: 1,
					alignItems: "center",
					gap: GAP,
					paddingLeft: EDGE,
					paddingRight: EDGE,
				}}
			>
				<div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
					<Brand />
					<Headline lines={lines} fontSize={fontSize} />
					{dek ? (
						<div
							style={{
								marginTop: 26,
								maxWidth: 600,
								fontSize: 23,
								fontWeight: 500,
								lineHeight: 1.35,
								color: "#3d3a35",
								lineClamp: 2,
							}}
						>
							{dek}
						</div>
					) : null}
				</div>
				{shown ? <ListCard list={shown} /> : null}
			</div>
			<div style={{ height: 26, backgroundColor: ELMO_BRAND_COLOR }} />
		</div>
	);
}
