// A free report counts one firm once, whatever spellings the AI answers give it.
// Run with: node --test deploy/platform/brand/tests/spellings.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { oneSpelling } from "../assets/server/src/lib/report-card/spellings.js";

const answers = (rows) => new Map(Object.entries(rows));
const count = (named, name) => [...named.values()].filter((names) => names.includes(name)).length;

test("a firm written with and without the report's country is one firm", () => {
	const named = oneSpelling(
		answers({
			"0:a": ["Northpens Malaysia", "Harbour Advisory"],
			"0:b": ["Northpens"],
			"1:a": ["Northpens", "Northpens Malaysia"],
			"1:b": ["Northpens Malaysia"],
		}),
		"MY",
		"Malaysia",
	);
	assert.equal(count(named, "Northpens"), 4);
	assert.equal(count(named, "Northpens Malaysia"), 0);
	assert.deepEqual(named.get("1:a"), ["Northpens"]);
	assert.equal(count(named, "Harbour Advisory"), 1);
});

test("a company form at the end of a name does not make a second firm", () => {
	const named = oneSpelling(
		answers({ "0:a": ["Harbour Dental Sdn Bhd"], "0:b": ["Harbour Dental"], "1:a": ["Lakeside Clinic Pty Ltd"], "1:b": ["Lakeside Clinic Limited"] }),
		"MY",
		"Malaysia",
	);
	assert.equal(count(named, "Harbour Dental"), 2);
	assert.equal(count(named, "Lakeside Clinic"), 2);
});

test("a country's short names count as the country", () => {
	const named = oneSpelling(answers({ "0:a": ["Northpens UK"], "0:b": ["Northpens"] }), "GB", "United Kingdom");
	assert.equal(count(named, "Northpens"), 2);
});

test("a name the report gives one spelling of stays as written", () => {
	const rows = answers({ "0:a": ["Northpens Malaysia", "Air Canada"], "0:b": ["Harbour Dental Sdn Bhd"] });
	assert.equal(oneSpelling(rows, "MY", "Malaysia"), rows);
});

test("another country's name is part of a firm's name", () => {
	const named = oneSpelling(answers({ "0:a": ["Northpens India"], "0:b": ["Northpens"] }), "MY", "Malaysia");
	assert.equal(count(named, "Northpens India"), 1);
	assert.equal(count(named, "Northpens"), 1);
});
