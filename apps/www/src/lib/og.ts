export function getPageImage(slugs: string[]) {
	const segments = [...slugs, "image.png"];

	return {
		segments,
		url: `/og/docs/${segments.join("/")}`,
	};
}

export function getMarketingOgImage(title: string): string {
	// The card already shows the CiteRank.com logo, so a "Pricing · CiteRank.com" or
	// "CiteRank.com · AI Visibility Tracker" title would show the brand twice.
	// The og:title meta keeps the full string; only the picture gets the cleaner one.
	const cleanTitle = title.replace(/^CiteRank\.com\s*[·\-|:]\s*/i, "").replace(/\s*[·\-|:]\s*CiteRank\.com$/i, "");
	return `/og.png?${new URLSearchParams({ title: cleanTitle }).toString()}`;
}
