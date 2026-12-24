// What a release of the platform brings that ours must not: read from the
// change list, so a later release that drops one of these changes is noticed.
// Run with: node --test deploy/platform/brand/tests/release.test.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const brand = join(dirname(fileURLToPath(import.meta.url)), "..");
const release = join(brand, "../../../platform");
const patches = JSON.parse(readFileSync(join(brand, "patches.json"), "utf8"));

/** A file of the release with our changes on it, before the name swap. */
function ours(part, file) {
	let text = readFileSync(join(release, part, file), "utf8");
	for (const patch of patches[part].filter((p) => p.file === file)) {
		assert.equal(text.split(patch.find).length - 1, patch.count ?? 1, patch.why);
		text = text.replaceAll(patch.find, () => patch.replace);
	}
	return text;
}

test("no free trial starts by itself after sign-up", () => {
	assert.match(ours("web", "src/config/plans.ts"), /NO_CARD_TRIAL = \{\s*enabled: false,/);
	assert.match(ours("web", "src/lib/billing/trial.ts"), /FREE_TRIAL !== 'on'\) return true;/);
});

test("no trial e-mail goes to someone who took a free AI report", () => {
	const mails = ours("server", "src/lib/lifecycle-emails/index.js");
	assert.match(mails, /TRIAL_EMAILS === 'on' \? \[[^\]]+\] : \[\]/);
});

test("the answers stay readable once a free AI report has ended", () => {
	const gate = ours("web", "src/components/billing/tracking-stopped.tsx");
	assert.doesNotMatch(gate, /if \(!stopped \|\| !page\) return/);
});

test("a plan checked weekly is asked about each night, wherever the night's list is made", () => {
	assert.match(ours("server", "src/lib/tracking-brands.js"), /weeklyCheckIsDue\(supabaseAdmin, brand\.id, logger\)/);
});

test("the pictures left out are in the release, so none is missed under a new name", () => {
	const removed = JSON.parse(readFileSync(join(brand, "removed.json"), "utf8"));
	for (const [part, files] of Object.entries(removed)) {
		for (const file of files) assert.ok(existsSync(join(release, part, file)), `${part}/${file}`);
	}
});
