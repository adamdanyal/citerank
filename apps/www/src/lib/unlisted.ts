/** Pages under this path open for anyone who has the address, and ask search engines and AI crawlers to leave them out. */
export const UNLISTED_PATH = "/press/";

export const UNLISTED_ROBOTS = "noindex, nofollow, noarchive, nosnippet, noimageindex";

export function isUnlisted(path: string): boolean {
	return path.startsWith(UNLISTED_PATH);
}
