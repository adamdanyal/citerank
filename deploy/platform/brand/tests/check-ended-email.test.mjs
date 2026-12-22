// The e-mail for a free first check that ended: what it found, and the plans with their prices.
// Run with: node --test deploy/platform/brand/tests/check-ended-email.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { renderCheckEnded } from "../assets/web/src/lib/billing/check-ended-copy.ts";

const details = {
	firstName: "Sam",
	brand: "Brewline Coffee",
	named: 3,
	answers: 50,
	rival: "Northbean",
	plans: [
		{ name: "Lite", monthlyUsd: 9, does: "your questions are asked again every week." },
		{ name: "Starter", monthlyUsd: 49, does: "they are asked every day." },
	],
	reportUrl: "https://app.example.com/dashboard",
};

test("says what the check found, who was named most, and that the report is saved", () => {
	const mail = renderCheckEnded(details);
	assert.equal(mail.subject, "Your AI report for Brewline Coffee is saved");
	assert.match(mail.text, /^Hi Sam,/);
	assert.match(mail.text, /3 of 50 AI answers named Brewline Coffee\./);
	assert.match(mail.text, /Northbean was the competitor AI named most\./);
	assert.match(mail.text, /Your report is saved in your account\./);
});

test("lists every plan with its price, and links to the report", () => {
	const mail = renderCheckEnded(details);
	assert.match(mail.text, /- Lite, \$9 a month: your questions are asked again every week\./);
	assert.match(mail.text, /- Starter, \$49 a month: they are asked every day\./);
	assert.match(mail.text, /https:\/\/app\.example\.com\/dashboard/);
	assert.match(mail.html, /href="https:\/\/app\.example\.com\/dashboard"/);
});

test("gives no count for a check with no answers, and no competitor when none was named", () => {
	const none = renderCheckEnded({ ...details, firstName: null, named: 0, answers: 0, rival: null });
	assert.match(none.text, /^Hi,/);
	assert.doesNotMatch(none.text, /AI answers named/);
	const alone = renderCheckEnded({ ...details, rival: null });
	assert.doesNotMatch(alone.text, /named most/);
});

test("a brand's name cannot put markup into the e-mail", () => {
	const mail = renderCheckEnded({ ...details, brand: 'A<b>"&' });
	assert.match(mail.html, /A&lt;b&gt;&quot;&amp;/);
	assert.doesNotMatch(mail.html, /A<b>/);
});
