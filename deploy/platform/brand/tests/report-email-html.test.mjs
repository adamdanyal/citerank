// The e-mail that carries a finished report, in our own look.
// Run with: node --test deploy/platform/brand/tests/report-email-html.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { reportEmailHtml } from "../assets/server/src/lib/report-card/report-email-html.js";

const REPORT = "https://citerank.com/report/abc";
const TRIAL = "https://app.citerank.com/sign-up";
const words = {
	hello: "Hi Sam,",
	lead: "Your AI visibility report for northpens.com is ready to read online.",
	open: { url: REPORT, label: "Open your report" },
	intro: "We asked ChatGPT and Gemini 25 questions your buyers ask.",
	figures: [
		{ value: "34%", label: "AI visibility: named in 17 of 50 answers" },
		{ value: "Inkwell &amp; Co", label: "Top competitor: named in 13 answers" },
		{ value: "11", label: "Answers that cite your site, of 50" },
	],
	pages: "The report shows where you start.",
	work: "Chat and agents do the week-one work with you.",
	trial: { url: TRIAL, label: "Start a free trial" },
	own: "Want to measure your own questions too?",
	footer: 'You asked for this report on citerank.com. <a href="https://citerank.com/legal/privacy">Privacy Notice</a>.',
};

const linkTo = (html, url) => html.match(new RegExp(`<a href="${url}" style="([^"]*)">([^<]*)</a>`));

test("the e-mail leads to the report first, and to the trial after it", () => {
	const html = reportEmailHtml(words);
	assert.equal(linkTo(html, REPORT)[2], "Open your report");
	assert.equal(linkTo(html, TRIAL)[2], "Start a free trial");
	assert.ok(html.indexOf(REPORT) < html.indexOf(TRIAL));
});

test("only the button to the report is filled in our rust", () => {
	const html = reportEmailHtml(words);
	assert.match(linkTo(html, REPORT)[1], /background:#b84d25;color:#ffffff/);
	assert.match(linkTo(html, TRIAL)[1], /background:#ffffff;color:#b84d25/);
});

test("a report sent as an attachment has one button, the trial, filled", () => {
	const html = reportEmailHtml({ ...words, open: null });
	assert.equal(html.match(/<a href="[^"]*" style="[^"]*background:#b84d25/g).length, 1);
	assert.match(linkTo(html, TRIAL)[1], /background:#b84d25;color:#ffffff/);
});

test("it opens on the greeting, with no heading over it", () => {
	const text = reportEmailHtml(words).replace(/<[^>]*>/g, " ").trim();
	assert.ok(text.startsWith("Hi Sam,"), text.slice(0, 60));
});

test("it carries every figure in the order given, and every line", () => {
	const html = reportEmailHtml(words);
	const at = words.figures.map((figure) => html.indexOf(`>${figure.value}</div>`));
	assert.ok(at.every((position) => position > 0));
	assert.deepEqual(at, [...at].sort((a, b) => a - b));
	for (const line of [words.hello, words.lead, words.intro, words.pages, words.work, words.own, words.footer]) {
		assert.ok(html.includes(line), line);
	}
});
