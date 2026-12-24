// The platform's own e-mails, restyled into our look on their way out.
// Run with: node --test deploy/platform/brand/tests/email-look.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { ourLook } from "../assets/server/src/lib/email-look.js";

const BOX =
	"font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;";
const BUTTON =
	"background:#1C1A17;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:14px;display:inline-block;";
const theirs = ({ title = "3 drafts wait for your review", second = "" } = {}) => `<div style="${BOX}">
  <h1 style="font-size:18px;color:#1C1A17;margin:0 0 12px 0;">${title}</h1>
  <p style="font-size:14px;color:#1C1A17;margin:0 0 12px 0;">Northpens has 3 drafts in review.</p>
  <div style="margin:24px 0;">
    <a href="https://app.example.com/library" style="${BUTTON}margin-right:8px;">Open the library</a>${second}
  </div>
  <p style="font-size:12px;color:#6E685E;border-top:1px solid #EBE6DE;padding-top:16px;">You chose to hear about drafts. <a href="https://app.example.com/settings" style="color:#6E685E;">Change your e-mails</a></p>
</div>`;

const styleOf = (html, pattern) => html.match(pattern)?.[1] ?? "";
const linkStyle = (html, url) => styleOf(html, new RegExp(`<a href="${url}" style="([^"]*)"`));

test("the main button is rust, and still leads where it led", () => {
	const html = ourLook(theirs());
	const style = linkStyle(html, "https://app.example.com/library");
	assert.match(style, /background:#b84d25;color:#ffffff/);
	assert.match(style, /border-radius:10px/);
	assert.match(style, /margin-right:8px/);
	assert.ok(html.includes(">Open the library</a>"));
});

test("a second button is outlined in rust, so it never competes with the first", () => {
	const second = `<a href="https://app.example.com/pause" style="background:#ffffff;color:#1C1A17;border:1px solid #E2DED6;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:14px;display:inline-block;">Pause this job</a>`;
	const style = linkStyle(ourLook(theirs({ second })), "https://app.example.com/pause");
	assert.match(style, /background:#ffffff;color:#b84d25;border:1px solid #b84d25/);
});

test("the words are set in our ink, at the size our e-mails read at", () => {
	const html = ourLook(theirs());
	assert.match(styleOf(html, /<p style="([^"]*)">Northpens has/), /font-size:16px;color:#1a1917;.*line-height:1\.6/);
	assert.match(styleOf(html, /<p style="([^"]*)">You chose/), /font-size:13px;color:#5f594f;border-top:1px solid #e7e2d9/);
	assert.doesNotMatch(html, /#1c1a17|#6e685e|#ebe6de|#e2ded6|Roboto/i);
});

test("a title the subject line has already said is left out", () => {
	const html = ourLook(theirs(), { subject: "Northpens: 3 drafts wait for your review" });
	assert.doesNotMatch(html, /<h1/);
	assert.ok(html.includes("Northpens has 3 drafts in review."));
});

test("a title that says something the subject does not is kept", () => {
	const html = ourLook(theirs({ title: "Daily Pulse for Northpens" }), { subject: "Northpens: visibility 42 of 100" });
	assert.match(html, /<h1 style="[^"]*color:#1a1917[^"]*">Daily Pulse for Northpens<\/h1>/);
});

test("a label in tracked capitals is written as it was typed", () => {
	const html = ourLook(
		'<div style="font-size:12px;color:#6E685E;text-transform:uppercase;letter-spacing:0.04em;">Visibility score</div>',
	);
	assert.doesNotMatch(html, /uppercase|letter-spacing/);
	assert.ok(html.includes(">Visibility score</div>"));
});

test("a button's words lose the arrow after them", () => {
	const html = ourLook(theirs().replace("Open the library", "Open the library →"));
	assert.ok(html.includes(">Open the library</a>"));
});

test("an e-mail still in the platform's older greys comes out the same", () => {
	const older = theirs().replaceAll("#1C1A17", "#111827").replaceAll("#6E685E", "#6b7280").replaceAll("#EBE6DE", "#e5e7eb");
	assert.equal(ourLook(older), ourLook(theirs()));
});

test("an e-mail already in our look is left as it is", () => {
	const ours =
		'<div style="max-width:520px;margin:0 auto;padding:32px 24px;"><p style="font-size:16px;color:#1a1917;">Hi Sam,</p><h1>Hello</h1></div>';
	assert.equal(ourLook(ours, { subject: "Hello" }), ours);
});

test("an e-mail sent under a white label company's name keeps its own look", () => {
	const html = theirs();
	assert.equal(ourLook(html, { fromName: "Acme Agency", subject: "3 drafts wait for your review" }), html);
	assert.notEqual(ourLook(html, { fromName: "CiteRank.com" }), html);
});
