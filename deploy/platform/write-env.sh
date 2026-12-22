#!/bin/sh
# Writes the app's and the API server's settings files from the three names
# (.env), the keys (.env.keys), the database's own secrets and, once they exist,
# the Stripe prices (.env.stripe). Secrets made here are made once.
#   ./deploy/platform/write-env.sh
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
SUPABASE_DIR=${SUPABASE_DIR:-$HOME/supabase}
cd "$HERE"
umask 077

. ./.env
. ./.env.keys

# Each secret is made on its own, so a new name joins a file that already exists.
secret() {
	grep -q "^$1=" .env.secrets 2>/dev/null || printf '%s=%s\n' "$1" "$2" >>.env.secrets
}
secret CRON_SECRET "$(openssl rand -hex 32)"
secret ANSVISOR_ENCRYPTION_KEY "$(openssl rand -base64 32)"
secret CHAT_INTERNAL_SECRET "$(openssl rand -hex 32)"
secret CHAT_ACTING_SECRET "$(openssl rand -hex 32)"
# Seals the sign-ins the platform keeps itself (a store, WordPress, Framer, Wix).
# A changed value makes the saved ones unreadable.
secret CONNECTOR_CREDENTIALS_KEY "$(openssl rand -base64 32)"
. ./.env.secrets
if [ -f .env.stripe ]; then
	. ./.env.stripe
fi

# With SUPABASE_PROJECT_REF in .env the database, sign-in and file storage are a
# project on Supabase's own hosting, which is the set-up the platform's guide
# describes, and its two keys come from .env.keys. Without it they are the
# self-hosted stack on this server, which the web server then also fronts.
if [ -n "${SUPABASE_PROJECT_REF:-}" ]; then
	SUPABASE_ADDRESS="https://$SUPABASE_PROJECT_REF.supabase.co"
	ANON_KEY=${SUPABASE_PUBLISHABLE_KEY:-}
	SERVICE_ROLE_KEY=${SUPABASE_SECRET_KEY:-}
	COMPOSE_FILES=""
	[ -n "$ANON_KEY" ] && [ -n "$SERVICE_ROLE_KEY" ] || {
		echo "Add SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY to .env.keys." >&2
		exit 1
	}
else
	from_supabase() {
		grep "^$1=" "$SUPABASE_DIR/.env" | head -1 | cut -d= -f2-
	}
	SUPABASE_ADDRESS="https://${DATA_HOST:?Set DATA_HOST in deploy/platform/.env}"
	ANON_KEY=$(from_supabase ANON_KEY)
	SERVICE_ROLE_KEY=$(from_supabase SERVICE_ROLE_KEY)
	COMPOSE_FILES="docker-compose.yml:docker-compose.selfrun.yml"
	[ -n "$ANON_KEY" ] && [ -n "$SERVICE_ROLE_KEY" ] || {
		echo "The database stack has no keys yet: run setup-supabase.sh first." >&2
		exit 1
	}
fi

# A line for each of the names that .env.keys holds a value for.
optional() {
	for name in "$@"; do
		eval "value=\${$name:-}"
		[ -z "$value" ] || printf '%s=%s\n' "$name" "$value"
	done
}

MAIL_FROM="${MAIL_FROM_NAME:-CiteRank.com} <${MAIL_FROM_ADDRESS:-team@citerank.com}>"

# The platform writes suggestions and judges the site audit with Google's
# models, on a Google AI key. With that key in .env.keys the audit and the
# single suggestion kinds are left to the platform's own defaults. Without it
# Claude stands in: reached through OpenRouter, Google refuses the suggestion
# format ("too many states"), and OpenAI refuses it too. The research before a
# suggestion goes through Cloro's Google search either way.
if [ -n "${GOOGLE_GENERATIVE_AI_API_KEY:-}" ]; then
	MODELS="DEFAULT_SUGGESTION_MODEL=google/gemini-3-flash-preview"
else
	STAND_IN=anthropic/claude-haiku-5-5
	MODELS="DEFAULT_SUGGESTION_MODEL=$STAND_IN
TOPIC_SUGGESTION_MODEL=$STAND_IN
PROMPT_SUGGESTION_MODEL=$STAND_IN
COMPETITOR_SUGGESTION_MODEL=$STAND_IN
AUDIT_LLM_MODEL=$STAND_IN"
fi

# The platform judges sentiment with a decision model through OpenRouter. Its
# default model there has no endpoint for our account (404), so every answer
# would fall back to a slower chat model. Jev answers on the same route. With
# no OpenRouter key, Google's decision model judges and Gemini translates on
# the Google key, so the product runs without OpenRouter.
if [ -n "${OPENROUTER_API_KEY:-}" ]; then
	JUDGE="DECIDER_MODEL=typesafe/jev-1.13"
elif [ -n "${GOOGLE_GENERATIVE_AI_API_KEY:-}" ]; then
	JUDGE="DECIDER_PROVIDER=google
AI_TEXT_TRANSLATE_MODEL=google/gemini-3.8-flash"
else
	JUDGE=""
fi

# A plain install leaves several parts of the product switched off that the
# platform's own help pages describe to customers, and that its plans name:
# agents that may publish by themselves once an admin allows each one
# (CHAT_AUTO_GO_LIVE), the AEO Operator (CHAT_OPERATOR), page Quality in the
# content editor (CONTENT_QUALITY_PHASE), AI-written action tasks
# (ACTION_TASKS_AI) and weekly demand readings (DEMAND_SIGNALS). They are set
# on in the two files below so the product is the one its plan screen sells.

# The plan screen's half-price first month is given through a code in Stripe.
# Without that code a buyer is shown the discount and charged the full price,
# so the offer shows only once stripe-setup.sh has recorded the code.
# FIRST_MONTH_OFFER=off in .env turns it off either way.
if [ -n "${STRIPE_FIRST_MONTH_CODE:-}" ]; then OFFER=on; else OFFER=off; fi
cat >.env.web <<EOF
NEXT_PUBLIC_SUPABASE_URL=$SUPABASE_ADDRESS
NEXT_PUBLIC_SUPABASE_ANON_KEY=$ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SERVICE_ROLE_KEY
NEXT_PUBLIC_APP_URL=https://$APP_HOST
NEXT_PUBLIC_API_URL=https://$API_HOST
NEXT_PUBLIC_IS_CLOUD=true
NEXT_PUBLIC_FIRST_MONTH_OFFER=${FIRST_MONTH_OFFER:-$OFFER}
OPENAI_API_KEY=$OPENAI_API_KEY
ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY
OPENROUTER_API_KEY=${OPENROUTER_API_KEY:-}
ANSVISOR_ENCRYPTION_KEY=$ANSVISOR_ENCRYPTION_KEY
CRON_SECRET=$CRON_SECRET
CHAT_AGENTIC=true
CHAT_AUTO_GO_LIVE=true
CHAT_OPERATOR=true
NEXT_PUBLIC_CONTENT_QUALITY_PHASE=3
NEXT_PUBLIC_ACTION_TASKS_AI=true
CHAT_INTERNAL_SECRET=$CHAT_INTERNAL_SECRET
CHAT_ACTING_SECRET=$CHAT_ACTING_SECRET
RESEND_API_KEY=$RESEND_API_KEY
RESEND_FROM_EMAIL="$MAIL_FROM"
STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET:-}
STRIPE_LITE_MONTHLY_PRICE_ID=${STRIPE_LITE_MONTHLY_PRICE_ID:-}
STRIPE_LITE_ANNUAL_PRICE_ID=${STRIPE_LITE_ANNUAL_PRICE_ID:-}
STRIPE_STARTER_MONTHLY_PRICE_ID=${STRIPE_STARTER_MONTHLY_PRICE_ID:-}
STRIPE_STARTER_ANNUAL_PRICE_ID=${STRIPE_STARTER_ANNUAL_PRICE_ID:-}
STRIPE_GROWTH_MONTHLY_PRICE_ID=${STRIPE_GROWTH_MONTHLY_PRICE_ID:-}
STRIPE_GROWTH_ANNUAL_PRICE_ID=${STRIPE_GROWTH_ANNUAL_PRICE_ID:-}
EOF
# STAFF_EMAILS (in .env) opens the app's staff-only pages to those sign-in addresses.
# FREE_CHECK_ENDED_EMAIL=on (in .env) sends the e-mail that offers the plans the day after a free report.
optional GOOGLE_GENERATIVE_AI_API_KEY STAFF_EMAILS FREE_CHECK_ENDED_EMAIL >>.env.web

# The app's build fixes the public values into the browser code. Their stamp
# goes to .env, where the build reads it, so a changed one rebuilds the app.
# Docker Compose reads COMPOSE_FILE there too: the self-hosted database adds
# its own file to the main one. The site's build reads the bot check's public
# key there, for the free report's form.
STAMP=$(grep '^NEXT_PUBLIC_' .env.web | cksum | cut -d' ' -f1)
grep -v -e '^PUBLIC_SETTINGS_STAMP=' -e '^COMPOSE_FILE=' -e '^TURNSTILE_SITE_KEY=' .env >.env.next || true
printf 'PUBLIC_SETTINGS_STAMP=%s\n' "$STAMP" >>.env.next
[ -z "$COMPOSE_FILES" ] || printf 'COMPOSE_FILE=%s\n' "$COMPOSE_FILES" >>.env.next
[ -z "${TURNSTILE_SITE_KEY:-}" ] || printf 'TURNSTILE_SITE_KEY=%s\n' "$TURNSTILE_SITE_KEY" >>.env.next
mv .env.next .env

cat >.env.server <<EOF
NODE_ENV=production
PORT=80
SUPABASE_URL=$SUPABASE_ADDRESS
SUPABASE_ANON_KEY=$ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SERVICE_ROLE_KEY
OPENAI_API_KEY=$OPENAI_API_KEY
ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY
OPENROUTER_API_KEY=${OPENROUTER_API_KEY:-}
$MODELS
$JUDGE
WEB_RESEARCH_PROVIDERS=cloro
ALLOWED_ORIGINS=https://$APP_HOST
IS_CLOUD=true
PLATFORM_PROVIDER=cloro
CLORO_API_KEY=$CLORO_API_KEY
CLORO_WEBHOOK_URL=https://$API_HOST/cloro/callback
AI_VOLUME_MULTIPLIER=0.45
CRON_SECRET=$CRON_SECRET
CHAT_AGENTIC=true
CHAT_AUTO_GO_LIVE=true
CONTENT_QUALITY_PHASE=3
ACTION_TASKS_AI=true
CHAT_INTERNAL_SECRET=$CHAT_INTERNAL_SECRET
CHAT_ACTING_SECRET=$CHAT_ACTING_SECRET
CONNECTOR_CREDENTIALS_KEY=$CONNECTOR_CREDENTIALS_KEY
STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET:-}
RESEND_API_KEY=$RESEND_API_KEY
RESEND_FROM_EMAIL="$MAIL_FROM"
PUBLIC_APP_URL=https://$APP_HOST
PUBLIC_SERVER_URL=https://$API_HOST
TURNSTILE_SECRET_KEY=${TURNSTILE_SECRET_KEY:-}
REPORT_CARD_ORIGINS=${SITE_URL:-}
EOF
# The outside services that are not needed to start: each switches its part of
# the product on once its key is in .env.keys.
optional GOOGLE_GENERATIVE_AI_API_KEY \
	SCRAPEDO_API_KEY FIRECRAWL_API_KEY AUDIT_FETCHER \
	DATAFORSEO_LOGIN DATAFORSEO_PASSWORD \
	COMPOSIO_API_KEY COMPOSIO_GSC_AUTH_CONFIG_ID COMPOSIO_GA_AUTH_CONFIG_ID COMPOSIO_GMC_AUTH_CONFIG_ID \
	COMPOSIO_SLACK_AUTH_CONFIG_ID COMPOSIO_WEBFLOW_AUTH_CONFIG_ID COMPOSIO_HUBSPOT_AUTH_CONFIG_ID \
	SLACK_SIGNING_SECRET >>.env.server

# The 06:00 health report is emailed only to the addresses named in .env, and
# times the dashboard's reads only for the brand and member named there.
optional HEALTH_REPORT_RECIPIENTS HEALTH_PROBE_BRAND_ID HEALTH_PROBE_USER_ID >>.env.server

# Demand readings are paid DataForSEO tasks: about $0.004 a tracked question a week.
if [ -n "${DATAFORSEO_LOGIN:-}" ]; then
	printf 'DEMAND_SIGNALS=true\n' >>.env.server
fi

# The platform's second answer supplier runs the AI tools Cloro does not. With
# its key in .env.keys those go to it and the rest stay on Cloro. Its answers
# come back by callback once its signing secret is there too; without the
# secret a run that uses it asks for every answer instead, which is slower.
# Which of these tools are sold is decided in stripe-addons.sh.
if [ -n "${ANAKIN_API_KEY:-}" ]; then
	{
		printf 'ANAKIN_API_KEY=%s\n' "$ANAKIN_API_KEY"
		printf 'PLATFORM_PROVIDER_OVERRIDES=%s\n' "perplexity-web=anakin,claude-web=anakin,copilot-app=anakin,grok-web=anakin,naver-web=anakin,wenxin-web=anakin"
		if [ -n "${ANAKIN_WEBHOOK_SECRET:-}" ]; then
			printf 'ANAKIN_WEBHOOK_URL=https://%s/anakin/callback\n' "$API_HOST"
			printf 'ANAKIN_WEBHOOK_SECRET=%s\n' "$ANAKIN_WEBHOOK_SECRET"
		fi
	} >>.env.server
fi

echo "Wrote .env.web ($(grep -c = .env.web) settings) and .env.server ($(grep -c = .env.server) settings)."
