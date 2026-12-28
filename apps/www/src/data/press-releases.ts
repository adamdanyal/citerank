export interface PressRelease {
	slug: string;
	/** W3C date (YYYY-MM-DD). */
	date: string;
	oldName: string;
	newName: string;
	/** The page's address as readers see it, without the protocol. */
	linkedIn: string;
	/** Set when the name moved to a page of its own, rather than the old page being renamed. */
	newLinkedIn?: string;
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
		date: "2026-12-28",
		oldName: "AI For Search",
		newName: "AI For Strategy",
		linkedIn: "linkedin.com/company/aiforsearch",
		newLinkedIn: "linkedin.com/company/aiforstrategy",
	},
];

export function pressReleaseTitle({ oldName, newName, newLinkedIn }: PressRelease): string {
	return newLinkedIn
		? `${oldName} has been rebranded as ${newName}`
		: `CiteRank.com renames its LinkedIn page ${oldName} to ${newName}`;
}

export function pressReleaseSummary({ oldName, newName, newLinkedIn }: PressRelease): string {
	return newLinkedIn
		? `${oldName} has been rebranded as ${newName}. The same business continues under the new name.`
		: `CiteRank.com's LinkedIn page ${oldName} is being renamed ${newName}.`;
}
