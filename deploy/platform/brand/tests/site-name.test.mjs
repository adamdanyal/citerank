// The free report asks for a website and an e-mail only, so the name an answer
// is searched for comes from the site. Run with: node --test deploy/platform/brand/tests/site-name.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { addressNames, nameFromSite, nameOnPage, reportName } from "../assets/server/src/lib/report-card/site-name.js";

const page = ({ siteName, title }) =>
	`<html><head>${siteName ? `<meta property="og:site_name" content="${siteName}">` : ""}${title ? `<title>${title}</title>` : ""}</head><body></body></html>`;

test("an address alone gives a name", () => {
	assert.equal(nameFromSite("northpens.com"), "Northpens");
	assert.equal(nameFromSite("the-band.com"), "The Band");
	assert.equal(nameFromSite("shop.acme.co.uk"), "Acme");
	assert.equal(nameOnPage(null, "northpens.com"), "Northpens");
});

test("the home page's own spelling of the address's name is used", () => {
	assert.equal(nameOnPage(page({ title: "North Pens - Fountain Pens and Ink" }), "northpens.com"), "North Pens");
	assert.equal(nameOnPage(page({ title: "Welcome to North Pens | Pen shop" }), "northpens.com"), "North Pens");
	assert.equal(nameOnPage(page({ title: "HubSpot | Software &amp; Tools for your Business" }), "hubspot.com"), "HubSpot");
	assert.equal(nameOnPage(page({ siteName: "The River Band", title: "Live music" }), "theriverband.com"), "The River Band");
});

test("a word the address adds is dropped when the page stands the name alone", () => {
	assert.equal(nameOnPage(page({ title: "Acme | Invoicing for freelancers" }), "getacme.io"), "Acme");
	assert.equal(nameOnPage(page({ siteName: "Acme", title: "Welcome" }), "acmehq.com"), "Acme");
});

test("a page that names something else never names the report", () => {
	assert.equal(nameOnPage(page({ siteName: "Home", title: "Home" }), "example.com"), "Example");
	assert.equal(nameOnPage(page({ siteName: "My WordPress Site", title: "Just another site" }), "example.com"), "Example");
	// A word inside a longer title is not taken for the company, however well it fits the address.
	assert.equal(nameOnPage(page({ title: "Compare Insurance Quotes Fast" }), "getquotes.com"), "Getquotes");
});

test("a name a person typed is kept, and one the address gave is looked up", () => {
	assert.equal(reportName("Acme Corp", page({ title: "Getacme" }), "getacme.io"), "Acme Corp");
	assert.equal(reportName("Getacme", page({ title: "Acme | Invoicing" }), "getacme.io"), "Acme");
});

test("a name the page states for its owner is kept in full", () => {
	assert.equal(
		nameOnPage(page({ siteName: "Northpens Solutions", title: "Fountain pens for offices" }), "north-pens.com.my"),
		"Northpens Solutions",
	);
	assert.equal(nameOnPage(page({ siteName: "Harbour Dental", title: "Homepage - Harbour Dental" }), "harbour.dental"), "Harbour Dental");
	assert.equal(nameOnPage(page({ siteName: "Welcome to Northpens", title: "Home" }), "northpens.com"), "Northpens");
	// A slogan after a mark is not part of the name, and neither is a legal form.
	assert.equal(nameOnPage(page({ siteName: "Northpens - Fountain pens and ink", title: "Home" }), "northpens.com"), "Northpens");
	const structured = `<html><head><title>Fountain pens for offices</title><script type="application/ld+json">{"@graph":[{"@type":"WebPage","name":"Fountain pens for offices"},{"@type":"Organization","name":"Northpens Solutions Sdn Bhd"}]}</script></head><body></body></html>`;
	assert.equal(nameOnPage(structured, "north-pens.com.my"), "Northpens Solutions");
});

test("a title's words after the name stay a slogan", () => {
	assert.equal(nameOnPage(page({ title: "Northpens Fountain Pens | Shop" }), "northpens.com"), "Northpens");
});

test("a name one letter away from the address is the page's own", () => {
	assert.equal(nameOnPage(page({ title: "Bakers 'N' Cream | Cakes to order" }), "bakerncream.com"), "Bakers 'N' Cream");
	// Short names differ by a letter too often to be the same company.
	assert.equal(nameOnPage(page({ title: "Acne | Skin clinic" }), "acme.com"), "Acme");
});

test("the address's own spelling counts as the company in an answer", () => {
	assert.deepEqual(addressNames("North Pens", "northpens.com"), ["northpens"]);
	assert.deepEqual(addressNames("Northpens", "northpens.com"), []);
	// Three letters would match too much.
	assert.deepEqual(addressNames("Example Business Machines", "ebm.com"), []);
});

test("a part of the name is not searched for alone", () => {
	// An ordinary word, and a name another company may share.
	assert.deepEqual(addressNames("Harbour Dental", "harbour.dental"), []);
	assert.deepEqual(addressNames("Northpens Solutions", "northpens.com"), []);
});
