/** The logos a cover can show, each drawn in its owner's colours. */
export const COVER_LOGOS = [
	"google",
	"javascript",
	"linkedin",
	"microsoft",
	"openai",
	"reddit",
	"search-console",
	"wikipedia",
	"youtube",
] as const;

/** The pictograms a cover can show, named as Lucide names them. */
export const COVER_PICTOGRAMS = [
	"activity",
	"ban",
	"binoculars",
	"book-open",
	"bot",
	"braces",
	"brain-circuit",
	"building-2",
	"calendar-clock",
	"calendar-days",
	"chart-column",
	"chart-pie",
	"code-xml",
	"equal-not",
	"eye-off",
	"file-chart-column",
	"file-text",
	"gauge",
	"ghost",
	"globe",
	"hourglass",
	"list-ordered",
	"map-pin",
	"messages-square",
	"mouse-pointer-click",
	"newspaper",
	"notebook-pen",
	"pen-line",
	"quote",
	"scale",
	"search-check",
	"smile",
	"swords",
	"target",
	"trending-down",
	"trophy",
	"users",
	"wand-sparkles",
] as const;

export type CoverLogo = (typeof COVER_LOGOS)[number];
export type CoverPictogram = (typeof COVER_PICTOGRAMS)[number];

/**
 * What a cover shows beside its title: the logo of what the page is about, a
 * pictogram of its subject, or its key figure. A figure with a `share` is drawn
 * inside a ring filled to that many hundredths.
 */
export type CoverGraphic =
	| { logo: CoverLogo }
	| { icon: CoverPictogram }
	| { figure: string; label?: string; share?: number };
