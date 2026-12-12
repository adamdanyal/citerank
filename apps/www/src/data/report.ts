import type { FaqItem } from "@/lib/faqs";

/* The free report page's words. Each states what the product's report run does and nothing more, so a change there is a change here. */

export const REPORT_GETS = ["A report you read online", "Answers to up to 25 questions", "Free, with no card needed"];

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
		title: "Enter your website",
		body: "Then tell us which email address to send your report to.",
	},
	{
		title: "We put the questions to AI",
		body: "We read your home page, write up to 25 questions a buyer might ask, and ask each one once in each AI tool.",
	},
	{
		title: "Your report opens on its own page",
		body: "It is ready in about seven minutes. We email you the link, and you can download it as a PDF.",
	},
];

/* Three sentences of 205 to 232 characters each, as every FAQ answer on the site (lib/faqs.ts). */
export const REPORT_FAQS: FaqItem[] = [
	{
		question: "Does the AI visibility report cost anything?",
		answer:
			"No, the report is free, and you need no card and no account to get it. Each company can have one new report every 30 days. A colleague who asks within those 30 days is sent the same report at their own email address.",
	},
	{
		question: "Can I use any email address?",
		answer:
			"Yes, any email address works, and a Gmail or Outlook address is fine. We use it to send you the link to your report and for nothing else. You can ask about any website, so there is no need to show that you work for the company.",
	},
	{
		question: "Which AI tools does the report check?",
		answer:
			"The report checks ChatGPT, Gemini, Google AI Overviews and Google AI Mode. Each question is asked once in each tool, from the country you are in. A tool that does not answer from that country is left out of your report.",
	},
	{
		question: "What questions do you ask the AI tools?",
		answer:
			"We ask up to 25 questions a buyer might ask AI about what you sell. We write them from the products on your home page, without brand names. They are asked in your country’s main language, or in English where none is set.",
	},
	{
		question: "How long does the report take?",
		answer:
			"A report takes about seven minutes, and its page fills in by itself once it is ready. We also email you the link, so you can close the page. If that day’s free reports are all taken, yours is made on the next day with room.",
	},
	{
		question: "Is the report a one-time check?",
		answer:
			"Yes, each question is asked once, on the day your report is made. AI answers change from day to day, so a report is a picture of one day. A CiteRank.com plan asks your questions every day and keeps each answer.",
	},
	{
		question: "How are my details used?",
		answer:
			"We use your email address to send you the report, and for our own updates only if you tick that box. Each request is kept for 12 months and then deleted. Our privacy policy sets out the rights you have over your details.",
		links: [{ text: "privacy policy", href: "/legal/privacy" }],
	},
];
