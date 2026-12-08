// How far each character of the display face's bold moves the pen, in thousandths of the type size, from the space to the tilde.
const ADVANCES = [
	210, 281, 400, 719, 600, 911, 695, 221, 348, 348, 406, 635, 292, 463, 304, 479, 632, 404, 597, 603, 627, 616, 616,
	568, 612, 617, 304, 296, 635, 635, 635, 564, 922, 738, 679, 717, 736, 605, 584, 730, 753, 426, 589, 726, 579, 936,
	768, 768, 672, 768, 689, 648, 689, 718, 714, 1008, 735, 659, 634, 362, 479, 362, 635, 500, 500, 596, 628, 583, 627,
	597, 370, 579, 604, 284, 303, 607, 298, 913, 617, 611, 628, 628, 458, 544, 380, 617, 604, 880, 606, 609, 542, 360,
	273, 359, 635,
];
const OTHER_ADVANCES: Record<string, number> = {
	"’": 292,
	"‘": 292,
	"“": 533,
	"”": 533,
	"–": 500,
	"—": 1000,
	"…": 824,
};
const UNKNOWN_ADVANCE = 760;

/** The width of text set in the display face's bold, in type sizes. `tracking` is the letter spacing, in thousandths of the size. */
export function measure(text: string, tracking = 0): number {
	let total = 0;
	for (const character of text) {
		const code = character.codePointAt(0) ?? 0;
		const advance = code >= 32 && code < 127 ? ADVANCES[code - 32] : OTHER_ADVANCES[character];
		total += (advance ?? UNKNOWN_ADVANCE) + tracking;
	}
	return total / 1000;
}
