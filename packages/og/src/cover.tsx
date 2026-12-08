/** @jsxRuntime automatic */
import { ELMO_BRAND_COLOR } from "@workspace/config/constants";
import { MARK_DATA_URI } from "./render";

export const COVER_WIDTH = 1200;
export const COVER_HEIGHT = 630;

const INK = "#1a1917";
const PAPER = "#fbf6f3";
const BAND = "#faccab";
const DISPLAY = "Schibsted Grotesk";

const EDGE = 70;
const BAND_PAD = 12;
const MAX_LINES = 4;

// The display face averages a little over half its size per letter. Rounded up, so a line never reaches the edge.
const LETTER = 0.56;

export interface TitleCardOptions {
	title: string;
	/** The words of the title that stand on a band of tint. */
	mark?: string;
}

export interface CoverSegment {
	text: string;
	marked: boolean;
}

function titleSize(length: number): number {
	if (length <= 20) return 108;
	if (length <= 32) return 94;
	if (length <= 46) return 82;
	if (length <= 62) return 72;
	if (length <= 80) return 64;
	return 56;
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
		<div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: 52 }}>
			<img src={MARK_DATA_URI} alt="" width={40} height={40} style={{ marginRight: 12 }} />
			<div style={{ display: "flex", fontFamily: DISPLAY, fontSize: 28, letterSpacing: -0.35, color: INK }}>
				<div style={{ fontWeight: 700 }}>CiteRank</div>
				<div style={{ fontWeight: 600 }}>.com</div>
			</div>
		</div>
	);
}

/** A page's share picture and a post's cover: the brand, then the title alone, large and centred, with a few words on a band of tint. */
export function renderTitleCard({ title, mark }: TitleCardOptions) {
	const fontSize = titleSize(title.length);
	const lineHeight = Math.round(fontSize * 1.16);
	const lines = coverLines(title, mark, Math.floor((COVER_WIDTH - 2 * EDGE) / (fontSize * LETTER)));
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
			<Brand />
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					flex: 1,
					alignItems: "center",
					justifyContent: "center",
					paddingBottom: 30,
					fontFamily: DISPLAY,
					fontWeight: 700,
					fontSize,
					letterSpacing: -fontSize * 0.025,
				}}
			>
				{lines.map((line) => (
					<div
						key={line.map((segment) => segment.text).join(" ")}
						style={{
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							height: lineHeight,
							gap: fontSize * 0.24,
						}}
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
												borderRadius: 6,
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
			<div style={{ height: 26, backgroundColor: ELMO_BRAND_COLOR }} />
		</div>
	);
}
