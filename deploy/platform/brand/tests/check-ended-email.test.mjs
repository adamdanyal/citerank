// The e-mail the day after a free report, when no plan was bought: it offers the service, with the report's result and the plans.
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

test("opens on the offer: what the service does for the brand, before anything else", () => {
	const mail = renderCheckEnded(details);
	assert.equal(mail.subject, "Get Brewline Coffee named in more AI answers");
	const [hello, offer, how] = mail.text.split("\n\n");
	assert.equal(hello, "Hi Sam,");
	assert.equal(offer, "Get Brewline Coffee named in more AI answers.");
	assert.match(how, /asks AI your buyers' questions every day, and our AI agents write and update pages for your site\./);
});

test("never tells the reader that something ended", () => {
	const mail = renderCheckEnded(details);
	assert.doesNotMatch(`${mail.subject}\n${mail.text}`, /\b(ended|expired|is done|is over)\b/i);
});

test("says what the free report found and who was named most", () => {
	const mail = renderCheckEnded(details);
	assert.match(mail.text, /Your free report found Brewline Coffee in 3 of 50 AI answers\. Northbean was named most\./);
});

test("lists every plan with its price, and has one button, to choose a plan", () => {
	const mail = renderCheckEnded(details);
	assert.match(mail.text, /- Lite, \$9 a month: your questions are asked again every week\./);
	assert.match(mail.text, /- Starter, \$49 a month: they are asked every day\./);
	assert.equal(mail.html.match(/<a /g).length, 1);
	assert.match(mail.html, /href="https:\/\/app\.example\.com\/dashboard"[^>]*>Choose a plan<\/a>/);
});

test("gives no count for a report with no answers, and no competitor when none was named", () => {
	const none = renderCheckEnded({ ...details, firstName: null, named: 0, answers: 0, rival: null });
	assert.match(none.text, /^Hi,/);
	assert.doesNotMatch(none.text, /free report found/);
	assert.doesNotMatch(none.text, /\n\n\n/);
	const alone = renderCheckEnded({ ...details, rival: null });
	assert.doesNotMatch(alone.text, /named most/);
});

test("a brand's name cannot put markup into the e-mail", () => {
	const mail = renderCheckEnded({ ...details, brand: 'A<b>"&' });
	assert.match(mail.html, /A&lt;b&gt;&quot;&amp;/);
	assert.doesNotMatch(mail.html, /A<b>/);
});
