import { onAnalyticsConsent, readConsent } from "@workspace/ui/lib/cookie-consent";
import { API_URL } from "@/lib/api";

/* The app's AI traffic tag, as its Tracking settings give it. The first script lets the site call citerank() before the tag has loaded. */
export const AI_TRAFFIC_SCRIPTS = [
	{ children: "window.citerank=window.citerank||function(){(citerank.q=citerank.q||[]).push(arguments)};" },
	{
		src: `${API_URL}/t.js`,
		defer: true,
		"data-t": "c7fb3a5cd9d3de4545e3708e708e1729",
		"data-c": "1",
		"data-consent": "wait",
	},
];

type TagWindow = Window & { citerank?: (command: string, value: string) => void };

/*
 * The tag keeps its visitor id only once told the visitor allows analytics, and a refusal deletes it.
 * A visitor who hasn't answered yet is told nothing, so the tag keeps waiting.
 */
export function initAiTrafficConsent(consentRequired: boolean): () => void {
	return onAnalyticsConsent(consentRequired, (allowed) => {
		const tag = (window as TagWindow).citerank;
		if (allowed) tag?.("consent", "granted");
		else if (readConsent()) tag?.("consent", "denied");
	});
}
