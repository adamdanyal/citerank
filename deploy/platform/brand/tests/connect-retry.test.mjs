// A question that never reached the AI tools' provider is sent again; one that may have is not.
// Run with: node --test deploy/platform/brand/tests/connect-retry.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { CONNECT_WAITS_MS, sendUntilConnected } from "../assets/server/src/lib/connect-retry.js";

const failed = (cause) => Object.assign(new TypeError("fetch failed"), { cause });
const timedOut = failed({ code: "UND_ERR_CONNECT_TIMEOUT" });

/** Sends that fail or answer in the given order, with the waits written down instead of waited. */
function sending(outcomes) {
	const waited = [];
	let sent = 0;
	const send = async () => {
		const outcome = outcomes[sent++];
		if (outcome instanceof Error) throw outcome;
		return outcome;
	};
	return { run: () => sendUntilConnected(send, { wait: async (ms) => waited.push(ms) }), waited, sent: () => sent };
}

/** A port on this machine that takes a connection and drops it, or that nobody listens on. */
async function port(listening) {
	let connections = 0;
	const server = createServer((socket) => {
		connections++;
		socket.on("error", () => {});
		socket.once("data", () => socket.destroy());
	});
	await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
	const url = `http://127.0.0.1:${server.address().port}/`;
	const close = () => new Promise((resolve) => server.close(resolve));
	if (!listening) await close();
	return { url, connections: () => connections, close };
}

test("a question gets its answer once the connection is back", async () => {
	const { run, waited, sent } = sending([timedOut, timedOut, "taken"]);
	assert.equal(await run(), "taken");
	assert.equal(sent(), 3);
	assert.deepEqual(waited, CONNECT_WAITS_MS.slice(0, 2));
});

test("a connection that stays away is given up after the last wait, with its own error", async () => {
	const { run, sent } = sending(Array(9).fill(timedOut));
	await assert.rejects(run(), timedOut);
	assert.equal(sent(), CONNECT_WAITS_MS.length + 1);
});

test("an answer of any kind is passed on at once", async () => {
	const { run, sent } = sending([{ ok: false, status: 402 }]);
	assert.equal((await run()).status, 402);
	assert.equal(sent(), 1);
});

test("a question that may have arrived is never sent twice", async () => {
	for (const err of [
		failed({ code: "UND_ERR_SOCKET" }),
		failed({ code: "ECONNRESET", syscall: "read" }),
		failed({ code: "UND_ERR_HEADERS_TIMEOUT" }),
		new TypeError("fetch failed"),
	]) {
		const { run, sent } = sending([err, "taken"]);
		await assert.rejects(run(), err);
		assert.equal(sent(), 1);
	}
});

test("with real connections: a closed port is tried again, a dropped request is not", async () => {
	const closed = await port(false);
	let tries = 0;
	const waits = [1, 1];
	await assert.rejects(
		sendUntilConnected(() => (tries++, fetch(closed.url, { method: "POST", body: "{}" })), { waits }),
	);
	assert.equal(tries, 3);

	const dropped = await port(true);
	await assert.rejects(sendUntilConnected(() => fetch(dropped.url, { method: "POST", body: "{}" }), { waits }));
	assert.equal(dropped.connections(), 1);
	await dropped.close();
});

test("the release sends its questions this way", () => {
	const brand = join(dirname(fileURLToPath(import.meta.url)), "..");
	const file = "src/lib/cloro-scraper.js";
	const release = readFileSync(join(brand, "../../../platform/server", file), "utf8");
	const patches = JSON.parse(readFileSync(join(brand, "patches.json"), "utf8")).server.filter((p) => p.file === file);
	const ours = patches.reduce((text, p) => text.replaceAll(p.find, () => p.replace), release);
	assert.match(ours, /sendUntilConnected\(\s*\(\) =>\s*fetch\(`\$\{CLORO_API\}\/v1\/async\/task`/);
});
