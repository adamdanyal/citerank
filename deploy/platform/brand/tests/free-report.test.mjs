// The report counts a brand's latest answer to each question on each AI tool.
// Run with: node --test deploy/platform/brand/tests/free-report.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFreeReport } from "../assets/web/src/lib/billing/free-report.ts";

const answer = (prompt, platform, mentions, at, rivals = []) => ({
	prompt_id: prompt,
	platform,
	mention_count: mentions,
	competitor_mentions: rivals.map(([name, count]) => ({ name, mention_count: count })),
	created_at: at,
});
const texts = new Map([
	["q1", "best coffee subscription for an office"],
	["q2", "coffee delivery that roasts to order"],
]);

test("counts the answers that name the brand, for all tools and for each", () => {
	const report = buildFreeReport(
		"b1",
		[
			answer("q2", "gemini-web", 0, "2027-01-02T10:00:04Z"),
			answer("q2", "chatgpt-web", 2, "2027-01-02T10:00:03Z"),
			answer("q1", "gemini-web", 1, "2027-01-02T10:00:02Z"),
			answer("q1", "chatgpt-web", 0, "2027-01-02T10:00:01Z"),
		],
		texts,
	);
	assert.equal(report.answers, 4);
	assert.equal(report.named, 2);
	assert.deepEqual(report.tools, [
		{ platform: "chatgpt-web", answers: 2, named: 1 },
		{ platform: "gemini-web", answers: 2, named: 1 },
	]);
	assert.equal(report.checkedAt, "2027-01-02T10:00:04Z");
});

test("a question asked again counts once, by its latest answer", () => {
	const report = buildFreeReport(
		"b1",
		[
			answer("q1", "chatgpt-web", 3, "2027-01-09T10:00:00Z"),
			answer("q1", "chatgpt-web", 0, "2027-01-02T10:00:00Z"),
		],
		texts,
	);
	assert.equal(report.answers, 1);
	assert.equal(report.named, 1);
	assert.deepEqual(report.questions[0].named, { "chatgpt-web": true });
});

test("lists competitors by how many answers name them, and not those an answer left out", () => {
	const report = buildFreeReport(
		"b1",
		[
			answer("q2", "gemini-web", 0, "2027-01-02T10:00:03Z", [["Northbean", 1], ["Roastwell", 0]]),
			answer("q1", "gemini-web", 0, "2027-01-02T10:00:02Z", [["Northbean", 4], ["Roastwell", 2]]),
			answer("q1", "chatgpt-web", 0, "2027-01-02T10:00:01Z", [["Northbean", 1]]),
		],
		texts,
	);
	assert.deepEqual(report.rivals, [
		{ name: "Northbean", answers: 3 },
		{ name: "Roastwell", answers: 1 },
	]);
});

test("places the brand among the brands the answers named", () => {
	const behind = buildFreeReport(
		"b1",
		[
			answer("q2", "gemini-web", 1, "2027-01-02T10:00:03Z", [["Northbean", 1], ["Roastwell", 1]]),
			answer("q1", "gemini-web", 0, "2027-01-02T10:00:02Z", [["Northbean", 2]]),
			answer("q1", "chatgpt-web", 0, "2027-01-02T10:00:01Z", [["Northbean", 1]]),
		],
		texts,
	);
	assert.deepEqual([behind.rank, behind.brandsNamed], [2, 3]);
	const first = buildFreeReport("b1", [answer("q1", "chatgpt-web", 2, "2027-01-02T10:00:01Z")], texts);
	assert.deepEqual([first.rank, first.brandsNamed], [1, 1]);
});

test("puts the questions no tool named the brand in first, and says who was named most there", () => {
	const report = buildFreeReport(
		"b1",
		[
			answer("q2", "gemini-web", 0, "2027-01-02T10:00:04Z", [["Roastwell", 1], ["Northbean", 3]]),
			answer("q2", "chatgpt-web", 0, "2027-01-02T10:00:03Z", [["Roastwell", 1]]),
			answer("q1", "gemini-web", 1, "2027-01-02T10:00:02Z"),
			answer("q1", "chatgpt-web", 1, "2027-01-02T10:00:01Z"),
		],
		texts,
	);
	assert.deepEqual(
		report.questions.map((question) => [question.id, question.instead]),
		[
			["q2", "Northbean"],
			["q1", null],
		],
	);
});

test("leaves out a question whose words are gone, and reads no answers as an empty report", () => {
	const gone = buildFreeReport("b1", [answer("q9", "chatgpt-web", 1, "2027-01-02T10:00:00Z")], texts);
	assert.equal(gone.answers, 1);
	assert.deepEqual(gone.questions, []);
	const empty = buildFreeReport("b1", [], texts);
	assert.deepEqual(
		{ answers: empty.answers, named: empty.named, tools: empty.tools, rivals: empty.rivals, checkedAt: empty.checkedAt },
		{ answers: 0, named: 0, tools: [], rivals: [], checkedAt: null },
	);
});
