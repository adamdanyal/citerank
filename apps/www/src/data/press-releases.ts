export interface PressRelease {
	slug: string;
	/** W3C date (YYYY-MM-DD). */
	date: string;
	oldName: string;
	newName: string;
	/** The page's address as readers see it, without the protocol. */
	linkedIn: string;
}

export const pressReleases: PressRelease[] = [
	{
		slug: "ai-for-ceo",
		date: "2026-12-27",
		oldName: "AI For SEO",
		newName: "AI For CEO",
		linkedIn: "linkedin.com/company/aiforseo",
	},
	{
		slug: "ai-for-strategy",
		date: "2026-12-27",
		oldName: "AI For Search",
		newName: "AI For Strategy",
		linkedIn: "linkedin.com/company/aiforsearch",
	},
];

export function pressReleaseTitle({ oldName, newName }: PressRelease): string {
	return `CiteRank.com renames its LinkedIn page ${oldName} to ${newName}`;
}
