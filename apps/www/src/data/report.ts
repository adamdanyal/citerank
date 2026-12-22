import { ENTRY_PLAN, firstCheckTools, toolNames } from "@/data/product";
import type { FaqItem } from "@/lib/faqs";

/* The free report page's words. Each states what the product's first check does and nothing more, so a change there is a change here. */

const QUESTIONS = ENTRY_PLAN.prompts;

/* The way from the box to a report, so nothing after the box is a surprise. */
export const REPORT_STEPS = [
	{
		title: "Enter your website",
		body: "Type your company’s website in the box. That is all the first step asks.",
	},
	{
		title: "Make your account",
		body: "Sign up with Google or your email, then confirm the topics, questions and competitors the app suggests. No card.",
	},
	{
		title: "Read your report",
		body: "It fills in on its own page a few minutes after the check starts, and stays in your account.",
	},
];

export const REPORT_SHOWS = [
	{
		title: "How often AI names you",
		body: "How many of the answers name your company, for each AI tool.",
	},
	{
		title: "Who gets named in your place",
		body: "The competitors the answers name, and how many answers name each one.",
	},
	{
		title: "Where you are left out",
		body: "Every question we asked, and whether each AI tool named you in its answer.",
	},
	{
		title: "Which websites AI quotes",
		body: "The sites the answers cite most, sorted by kind, and how often they cite your own pages.",
	},
	{
		title: "What to do first",
		body: "The gaps to close first, taken from your own answers.",
	},
];

/* About three short sentences each, as every FAQ answer on the site (lib/faqs.ts). */
export const REPORT_FAQS: FaqItem[] = [
	{
		question: "Does the AI visibility report cost anything?",
		answer:
			"No, the report is free, and you need no card to get it. You make an account with Google or your email, and the report is made in it. To keep your questions checked after that, you pick a plan.",
	},
	{
		question: "Can I use any email address?",
		answer:
			"Yes, any email address works, and a Gmail or Outlook address is fine. A work address is suggested, since the report is about a company, but it is not required. You can also sign up with your Google account.",
	},
	{
		question: "Which AI tools does the report check?",
		answer: `The free report checks ${toolNames(firstCheckTools())}. Each question is asked once in each tool, for the country and language you choose. After it, each plan keeps checking the AI tools shown on the pricing page.`,
		links: [{ text: "pricing page", href: "/pricing" }],
	},
	{
		question: "What questions do you ask the AI tools?",
		answer: `We ask up to ${QUESTIONS} questions a buyer might ask AI about what you sell. The app suggests them from your website, by topic, and you tick the ones to ask before the check runs. You can add your own under any topic.`,
	},
	{
		question: "How long does the report take?",
		answer:
			"The check takes a few minutes, and your report fills in as the answers arrive. Before it, you confirm the topics, questions and competitors the app suggests for you. Your report stays in your account, so you can come back to it.",
	},
	{
		question: "Is the report a one-time check?",
		answer:
			"Yes, each question is asked once, on the day your report is made. AI answers change from day to day, so a report is a picture of one day. A CiteRank.com plan asks your questions every week or every day and keeps each answer.",
	},
	{
		question: "How are my details used?",
		answer:
			"We use your details to make your account and your report. The website you enter is read to suggest your topics, questions and competitors. Our privacy policy says what we keep and for how long.",
		links: [{ text: "privacy policy", href: "/legal/privacy" }],
	},
];
