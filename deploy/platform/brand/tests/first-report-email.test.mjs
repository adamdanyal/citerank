// The e-mail that says a first report is ready: the report's own numbers, then one button to it.
// Run with: node --test deploy/platform/brand/tests/first-report-email.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { countFirstReport, firstReportEmail, renderFirstReportEmail } from "../assets/server/src/lib/first-report-email.js";

const answer = (prompt, platform, named, rivals = {}, at = "2026-12-22T10:00:00Z") => ({
	prompt_id: prompt,
	platform,
	mention_count: named ? 2 : 0,
	competitor_mentions: Object.entries(rivals).map(([name, mention_count]) => ({ name, mention_count })),
	created_at: at,
});

const ROWS = [
	answer("q1", "chatgpt-web", true, { Northbean: 1 }),
	answer("q1", "google-aio", false, { Northbean: 3, Kettle: 1 }),
	answer("q2", "gemini-web", false, { Northbean: 1 }),
	answer("q2", "chatgpt-web", false, { Kettle: 0 }),
];

test("counts answers that name the brand, the competitor named in most answers, and the questions it was left out of", () => {
	assert.deepEqual(countFirstReport(ROWS), {
		answers: 4,
		named: 1,
		rival: { name: "Northbean", answers: 3 },
		questions: 2,
		leftOut: 1,
		tools: ["ChatGPT", "Gemini", "Google AI Overviews"],
	});
});

test("counts only the latest answer for a question on an AI tool", () => {
	const again = [...ROWS, answer("q2", "chatgpt-web", true, {}, "2026-12-23T10:00:00Z")];
	const report = countFirstReport(again);
	assert.equal(report.answers, 4);
	assert.equal(report.named, 2);
	assert.equal(report.leftOut, 0);
});

test("puts the result in the subject and the three figures over one button to the report", () => {
	const mail = renderFirstReportEmail({
		firstName: "Sam",
		brand: "Brewline Coffee",
		reportUrl: "https://app.example.com/dashboard",
		report: countFirstReport(ROWS),
	});
	assert.equal(mail.subject, "Your AI report for Brewline Coffee: named in 1 of 4 answers");
	const text = mail.html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
	assert.match(text, /Hi Sam, Your AI report for Brewline Coffee is ready\. We asked ChatGPT, Gemini,? and Google AI Overviews the questions your buyers ask\./);
	assert.match(text, /25% of AI answers named Brewline Coffee: 1 of 4/);
	assert.match(text, /Northbean The competitor AI named most, in 3 of 4 answers/);
	assert.match(text, /1 of 2 Questions where AI did not name Brewline Coffee/);
	assert.equal(mail.html.match(/<a /g).length, 1);
	assert.match(mail.html, /href="https:\/\/app\.example\.com\/dashboard"[^>]*>See my report<\/a>/);
});

test("leaves the competitor out when AI named none, and a name cannot put markup in", () => {
	const report = countFirstReport([answer("q1", "chatgpt-web", false)]);
	const mail = renderFirstReportEmail({ firstName: null, brand: "A<b>&", reportUrl: "https://app.example.com/dashboard", report });
	assert.doesNotMatch(mail.html, /named most/);
	assert.match(mail.html, /A&lt;b&gt;&amp;/);
	assert.doesNotMatch(mail.html, /A<b>/);
	assert.match(mail.html, /Hi,/);
});

/** A stand-in database that answers each table's query with the rows given. */
const database = (tables) => {
	const query = (rows) => {
		const q = {
			select: () => q,
			eq: () => q,
			order: () => q,
			limit: () => Promise.resolve({ data: rows, error: null }),
			maybeSingle: () => Promise.resolve({ data: rows[0] ?? null, error: null }),
		};
		return q;
	};
	return { from: (table) => query(tables[table] ?? []) };
};

test("greets one reader by first name, and builds nothing when there are no answers to count", async () => {
	const about = { brandId: "b1", brandName: "Brewline Coffee", reportUrl: "https://app.example.com/dashboard", readerIds: ["u1"] };
	const mail = await firstReportEmail(database({ prompt_results: ROWS, profiles: [{ full_name: "Sam Carter" }] }), about);
	assert.match(mail.html, /Hi Sam,/);
	const several = await firstReportEmail(database({ prompt_results: ROWS }), { ...about, readerIds: ["u1", "u2"] });
	assert.match(several.html, /Hi,/);
	assert.equal(await firstReportEmail(database({ prompt_results: [] }), about), null);
});


test("writes to one reader in the language they picked for the app, else in the language of the brand's questions", async () => {
	const about = { brandId: "b1", brandName: "Brewline Coffee", reportUrl: "https://app.example.com/dashboard", readerIds: ["u1"] };
	const own = await firstReportEmail(database({ prompt_results: ROWS, profiles: [{ full_name: "Sam", ui_language: "de" }], brands: [{ language: "nl" }] }), about);
	assert.equal(own.subject, renderFirstReportEmail({ firstName: "Sam", brand: "Brewline Coffee", reportUrl: about.reportUrl, report: countFirstReport(ROWS), locale: "de" }).subject);
	const brands = await firstReportEmail(database({ prompt_results: ROWS, profiles: [{ full_name: "Sam", ui_language: null }], brands: [{ language: "nl" }] }), about);
	assert.equal(brands.subject, renderFirstReportEmail({ firstName: "Sam", brand: "Brewline Coffee", reportUrl: about.reportUrl, report: countFirstReport(ROWS), locale: "nl" }).subject);
});
