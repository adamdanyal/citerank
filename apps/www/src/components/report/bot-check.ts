import { useCallback, useEffect, useRef, useState } from "react";
import { loadTurnstile, TURNSTILE_SITE_KEY, type Turnstile } from "@/lib/turnstile";

/* How long a visitor may take over a check that asks them to tick a box. */
const LONGEST_WAIT_MS = 120_000;

interface Run {
	turnstile?: Turnstile;
	widget?: string;
	token?: string;
	starting?: Promise<boolean>;
	waiting: Set<(token?: string) => void>;
}

/*
 * Cloudflare's bot check for a form. Nothing is fetched until `start` is first
 * called, which the form does when a visitor touches it. The check then runs
 * out of sight, and draws itself in the slot only if it needs a box ticked.
 */
export function useBotCheck() {
	const slot = useRef<HTMLDivElement>(null);
	const held = useRef<Run>(null);
	held.current ??= { waiting: new Set() };
	const run = held.current;
	const [asksForTick, setAsksForTick] = useState(false);

	const settle = useCallback(
		(token?: string) => {
			run.token = token;
			for (const done of [...run.waiting]) done(token);
		},
		[run],
	);

	const start = useCallback((): Promise<boolean> => {
		const sitekey = TURNSTILE_SITE_KEY;
		if (!sitekey) return Promise.resolve(false);
		run.starting ??= loadTurnstile()
			.then((turnstile) => {
				const element = slot.current;
				if (!element) return false;
				const widget = turnstile.render(element, {
					sitekey,
					callback: settle,
					// Cloudflare tries again by itself. A form that is waiting is told now, and a later pass is kept for the next try.
					"error-callback": () => {
						settle();
						return true;
					},
					// Cloudflare fetches a new token by itself, and the callback above takes it.
					"expired-callback": () => {
						run.token = undefined;
					},
					"timeout-callback": () => settle(),
					"before-interactive-callback": () => setAsksForTick(true),
					"after-interactive-callback": () => setAsksForTick(false),
					appearance: "interaction-only",
					// The wide widget needs 300px, which a small phone's card does not have.
					size: element.clientWidth < 300 ? "compact" : "flexible",
					theme: "light",
					"response-field": false,
				});
				if (!widget) throw new Error("The bot check did not start");
				run.turnstile = turnstile;
				run.widget = widget;
				return true;
			})
			.catch(() => {
				run.starting = undefined;
				return false;
			});
		return run.starting;
	}, [run, settle]);

	/** The token to send, once the check has one. None when the check fails, cannot load, or the wait runs out. */
	const token = useCallback(
		() =>
			new Promise<string | undefined>((resolve) => {
				if (run.token) {
					resolve(run.token);
					return;
				}
				const timer = window.setTimeout(() => done(), LONGEST_WAIT_MS);
				function done(value?: string) {
					window.clearTimeout(timer);
					run.waiting.delete(done);
					resolve(value);
				}
				run.waiting.add(done);
				void start().then((started) => {
					if (!started) done();
				});
			}),
		[run, start],
	);

	/** A token is good for one request, so the check runs again after each. */
	const reset = useCallback(() => {
		run.token = undefined;
		if (run.turnstile && run.widget) run.turnstile.reset(run.widget);
	}, [run]);

	useEffect(
		() => () => {
			if (run.turnstile && run.widget) run.turnstile.remove(run.widget);
			run.widget = undefined;
			run.token = undefined;
			run.starting = undefined;
			for (const done of [...run.waiting]) done();
		},
		[run],
	);

	return { slot, asksForTick, start, token, reset };
}
