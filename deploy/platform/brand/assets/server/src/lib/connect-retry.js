/*
 * A request that never reached the other side is sent again, a little later
 * each time. Only a failure to connect counts: after a connection was made the
 * task may exist already, and a second one would be billed twice.
 */

export const CONNECT_WAITS_MS = [2_000, 10_000, 30_000];

const NOT_CONNECTED = new Set(['UND_ERR_CONNECT_TIMEOUT', 'ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN']);

/** Whether `fetch` failed before it had a connection, so nothing was sent. */
export function neverConnected(err) {
  const cause = err?.cause;
  if (!cause) return false;
  const tried = cause.errors?.length ? cause.errors : [cause];
  return tried.every((one) => NOT_CONNECTED.has(one?.code) || one?.syscall === 'connect');
}

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Runs `send` again after each wait for as long as it cannot connect; any other outcome is passed on at once. */
export async function sendUntilConnected(send, { onRetry, waits = CONNECT_WAITS_MS, wait = pause } = {}) {
  for (const [index, ms] of waits.entries()) {
    try {
      return await send();
    } catch (err) {
      if (!neverConnected(err)) throw err;
      onRetry?.(err, index + 1);
      await wait(ms);
    }
  }
  return send();
}
