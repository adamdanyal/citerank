/*
 * The made-up help desk brand every drawn example on the feature pages is
 * filled with, and its made-up rivals. One set of figures, so an example on
 * one page never contradicts an example on another.
 */
export const BRAND = "Quaildesk";
export const RIVALS = ["Queueloft", "Northqueue", "Brookdesk", "Ticketwren"] as const;

export const SCORE = { value: "61.7", change: "+4.2", place: 1, brands: 5, lead: "4.5" };

export interface ToolRow {
	/** The model whose mark is drawn beside the name. */
	icon: string;
	label: string;
	visibility: string;
	change: string;
	coverage: string;
	share: number;
	position: string;
}

export const TOOL_ROWS: ToolRow[] = [
	{
		icon: "chatgpt",
		label: "ChatGPT",
		visibility: "68.4",
		change: "+5.1",
		coverage: "96%",
		share: 23.9,
		position: "#1.4",
	},
	{
		icon: "gemini",
		label: "Gemini",
		visibility: "63.0",
		change: "+2.4",
		coverage: "94%",
		share: 21.2,
		position: "#1.5",
	},
	{
		icon: "google-ai-overview",
		label: "Google AI Overviews",
		visibility: "57.8",
		change: "+0.9",
		coverage: "90%",
		share: 18.6,
		position: "#1.7",
	},
	{
		icon: "google-ai-mode",
		label: "Google AI Mode",
		visibility: "55.1",
		change: "−1.3",
		coverage: "88%",
		share: 17.4,
		position: "#1.6",
	},
	{
		icon: "bing-ai-mode",
		label: "Bing AI Mode",
		visibility: "49.6",
		change: "+3.0",
		coverage: "82%",
		share: 15.8,
		position: "#1.9",
	},
	{
		icon: "meta",
		label: "Meta AI",
		visibility: "46.2",
		change: "+1.6",
		coverage: "78%",
		share: 14.1,
		position: "#2.0",
	},
];

export const QUESTION = "best help desk software for small teams";
