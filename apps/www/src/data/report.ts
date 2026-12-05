import type { FaqItem } from "@/lib/faqs";

/* The free report page's words. Each states what the product's report run does and nothing more, so a change there is a change here. */

export const REPORT_GETS = ["A four-page PDF", "Answers to up to 25 questions", "Free, with no card needed"];

export const REPORT_SHOWS = [
	{
		title: "How often AI names you",
		body: "The share of answers that name your company, shown for each AI tool.",
	},
	{
		title: "Who gets named in your place",
		body: "The competitors the answers name, and how many answers name each one.",
	},
	{
		title: "Which websites AI quotes",
		body: "The sites the answers cite most, sorted by kind, and how often they cite your own pages.",
	},
	{
		title: "Where you are left out",
		body: "Every question we asked, whether each AI tool named you, and the competitor it named instead.",
	},
	{
		title: "What to do first",
		body: "Up to three findings from your own figures, each with a step for your first week.",
	},
];

export const REPORT_STEPS = [
	{
		title: "Fill in the form",
		body: "Give your work email, your company’s website and the country your buyers are in.",
	},
	{
		title: "We put the questions to AI",
		body: "We read your home page, write up to 25 questions a buyer might ask, and ask each one once in each AI tool.",
	},
	{
		title: "The PDF arrives by email",
		body: "It is four pages long and usually comes within a few minutes.",
	},
];

/** The four figures that open the report, with made-up values that add up as a real report's do. */
export const REPORT_SAMPLE = [
	{ label: "AI visibility", value: "18%", note: "Named in 9 of 50 answers from ChatGPT and Gemini" },
	{ label: "Questions asked", value: "25", note: "In 4 AI tools, which gave 96 answers" },
	{ label: "Top competitor", value: "Rival A", note: "Named in 31 of the same 50 answers" },
	{ label: "Your site cited", value: "6", note: "Of the same 50 answers cite a page of yours" },
];

/* Three sentences of 205 to 232 characters each, as every FAQ answer on the site (lib/faqs.ts). */
export const REPORT_FAQS: FaqItem[] = [
	{
		question: "Does the AI visibility report cost anything?",
		answer:
			"No, the report is free, and you need no card and no account to get it. Each company can have one new report every 30 days. A colleague who asks within those 30 days is sent the same report at their own email address.",
	},
	{
		question: "Why can’t I use a Gmail address?",
		answer:
			"We only make a report for a company’s own website. The domain of your email must match the website, so nobody can order a report on someone else’s company. Free addresses such as Gmail or Outlook are not accepted.",
	},
	{
		question: "Which AI tools does the report check?",
		answer:
			"The report checks ChatGPT, Gemini, Google AI Overviews and Google AI Mode. Each question is asked once in each tool, from the country you choose. A tool that does not answer from that country is left out of your report.",
	},
	{
		question: "What questions do you ask the AI tools?",
		answer:
			"We ask up to 25 questions a buyer might ask AI about what you sell. We write them from the products on your home page, without brand names. They are asked in your country’s main language, or in English where none is set.",
	},
	{
		question: "How long does the report take?",
		answer:
			"The PDF usually arrives by email within a few minutes. If that day’s free reports are all taken, yours is saved and made on the next day with room. If a report cannot be made, we email you a short note to say so.",
	},
	{
		question: "Is the report a one-time check?",
		answer:
			"Yes, each question is asked once, on the day your report is made. AI answers change from day to day, so a report is a picture of one day. A CiteRank.com plan asks your questions every day and keeps each answer.",
	},
	{
		question: "How are my details used?",
		answer:
			"We use your details to make the report and to email it to you. Each request is kept for 12 months and then deleted. Our privacy policy sets out how we handle personal details and the rights you have over your own.",
		links: [{ text: "privacy policy", href: "/legal/privacy" }],
	},
];
