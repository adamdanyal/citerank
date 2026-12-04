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

if [ ! -f .env.secrets ]; then
	printf 'CRON_SECRET=%s\nANSVISOR_ENCRYPTION_KEY=%s\nCHAT_INTERNAL_SECRET=%s\nCHAT_ACTING_SECRET=%s\n' \
		"$(openssl rand -hex 32)" "$(openssl rand -base64 32)" "$(openssl rand -hex 32)" "$(openssl rand -hex 32)" >.env.secrets
fi
. ./.env.secrets
if [ -f .env.stripe ]; then
	. ./.env.stripe
fi

from_supabase() {
	grep "^$1=" "$SUPABASE_DIR/.env" | head -1 | cut -d= -f2-
}
ANON_KEY=$(from_supabase ANON_KEY)
SERVICE_ROLE_KEY=$(from_supabase SERVICE_ROLE_KEY)
[ -n "$ANON_KEY" ] && [ -n "$SERVICE_ROLE_KEY" ] || {
	echo "The database stack has no keys yet: run setup-supabase.sh first." >&2
	exit 1
}

MAIL_FROM="${MAIL_FROM_NAME:-CiteRank.com} <${MAIL_FROM_ADDRESS:-team@citerank.com}>"
# The platform's suggestion and audit models are Google's, and we hold no
# Google key. Reached through OpenRouter, Google refuses the suggestion format
# ("too many states"), and OpenAI refuses it too; Claude accepts it. The
# research before a suggestion goes through Cloro's Google search
# (WEB_RESEARCH_PROVIDERS below), whichever model writes the result.
FAST_MODEL=anthropic/claude-haiku-5-5

cat >.env.web <<EOF
NEXT_PUBLIC_SUPABASE_URL=https://$DATA_HOST
NEXT_PUBLIC_SUPABASE_ANON_KEY=$ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SERVICE_ROLE_KEY
NEXT_PUBLIC_APP_URL=https://$APP_HOST
NEXT_PUBLIC_API_URL=https://$API_HOST
NEXT_PUBLIC_IS_CLOUD=true
OPENAI_API_KEY=$OPENAI_API_KEY
ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY
OPENROUTER_API_KEY=$OPENROUTER_API_KEY
ANSVISOR_ENCRYPTION_KEY=$ANSVISOR_ENCRYPTION_KEY
CRON_SECRET=$CRON_SECRET
CHAT_AGENTIC=true
CHAT_INTERNAL_SECRET=$CHAT_INTERNAL_SECRET
CHAT_ACTING_SECRET=$CHAT_ACTING_SECRET
RESEND_API_KEY=$RESEND_API_KEY
STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET:-}
STRIPE_STARTER_MONTHLY_PRICE_ID=${STRIPE_STARTER_MONTHLY_PRICE_ID:-}
STRIPE_STARTER_ANNUAL_PRICE_ID=${STRIPE_STARTER_ANNUAL_PRICE_ID:-}
STRIPE_GROWTH_MONTHLY_PRICE_ID=${STRIPE_GROWTH_MONTHLY_PRICE_ID:-}
STRIPE_GROWTH_ANNUAL_PRICE_ID=${STRIPE_GROWTH_ANNUAL_PRICE_ID:-}
EOF

cat >.env.server <<EOF
NODE_ENV=production
PORT=80
SUPABASE_URL=https://$DATA_HOST
SUPABASE_ANON_KEY=$ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SERVICE_ROLE_KEY
OPENAI_API_KEY=$OPENAI_API_KEY
ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY
OPENROUTER_API_KEY=$OPENROUTER_API_KEY
DEFAULT_SUGGESTION_MODEL=$FAST_MODEL
TOPIC_SUGGESTION_MODEL=$FAST_MODEL
PROMPT_SUGGESTION_MODEL=$FAST_MODEL
COMPETITOR_SUGGESTION_MODEL=$FAST_MODEL
AUDIT_LLM_MODEL=$FAST_MODEL
WEB_RESEARCH_PROVIDERS=cloro
ALLOWED_ORIGINS=https://$APP_HOST
IS_CLOUD=true
PLATFORM_PROVIDER=cloro
CLORO_API_KEY=$CLORO_API_KEY
CLORO_WEBHOOK_URL=https://$API_HOST/cloro/callback
AI_VOLUME_MULTIPLIER=0.45
CRON_SECRET=$CRON_SECRET
CHAT_AGENTIC=true
CHAT_INTERNAL_SECRET=$CHAT_INTERNAL_SECRET
CHAT_ACTING_SECRET=$CHAT_ACTING_SECRET
STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET:-}
RESEND_API_KEY=$RESEND_API_KEY
RESEND_FROM_EMAIL="$MAIL_FROM"
PUBLIC_APP_URL=https://$APP_HOST
PUBLIC_SERVER_URL=https://$API_HOST
TURNSTILE_SECRET_KEY=${TURNSTILE_SECRET_KEY:-}
EOF

echo "Wrote .env.web ($(grep -c = .env.web) settings) and .env.server ($(grep -c = .env.server) settings)."
