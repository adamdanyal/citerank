#!/bin/sh
# Prepares and starts Supabase's own self-hosted stack from its release files:
# the platform's database, sign-in and file storage.
#   ./deploy/platform/setup-supabase.sh
# Needs deploy/platform/.env (the three names) and deploy/platform/.env.keys
# (RESEND_API_KEY, for the sign-in emails). Safe to run again: the secrets are
# made once, the names and mail settings are written every time.
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
SUPABASE_DIR=${SUPABASE_DIR:-$HOME/supabase}
SUPABASE_REF=${SUPABASE_REF:-self-hosted/v0.8.6}

. "$HERE/.env"
. "$HERE/.env.keys"
: "${APP_HOST:?Set APP_HOST in deploy/platform/.env}"
: "${DATA_HOST:?Set DATA_HOST in deploy/platform/.env}"
: "${RESEND_API_KEY:?Set RESEND_API_KEY in deploy/platform/.env.keys}"

if [ ! -d "$SUPABASE_DIR" ]; then
	SRC=$(mktemp -d)
	git clone -q --depth 1 --filter=blob:none --sparse --branch "$SUPABASE_REF" https://github.com/supabase/supabase.git "$SRC"
	git -C "$SRC" sparse-checkout set docker >/dev/null
	mkdir -p "$SUPABASE_DIR"
	cp -R "$SRC/docker/." "$SUPABASE_DIR/"
	# Supabase's own update.sh reads this to know which release the folder came from.
	printf 'ref=%s\n' "$SUPABASE_REF" >"$SUPABASE_DIR/.supabase-version"
fi
cd "$SUPABASE_DIR"

if [ ! -f .env ]; then
	cp .env.example .env
	chmod 600 .env
	# The script prints the secrets it makes.
	sh utils/generate-keys.sh --update-env >/dev/null
fi

set_env() {
	if grep -q "^$1=" .env; then
		# No value written here contains a | character.
		sed -i "s|^$1=.*\$|$1=$2|" .env
	else
		printf '%s=%s\n' "$1" "$2" >>.env
	fi
}

set_env SUPABASE_PUBLIC_URL "https://$DATA_HOST"
set_env API_EXTERNAL_URL "https://$DATA_HOST/auth/v1"
set_env SITE_URL "https://$APP_HOST"
set_env ADDITIONAL_REDIRECT_URLS "https://$APP_HOST/**"
set_env POOLER_TENANT_ID citerank
set_env ENABLE_PHONE_SIGNUP false
set_env ENABLE_PHONE_AUTOCONFIRM false
set_env SMTP_ADMIN_EMAIL "${MAIL_FROM_ADDRESS:-team@citerank.com}"
set_env SMTP_HOST smtp.resend.com
set_env SMTP_PORT 465
set_env SMTP_USER resend
set_env SMTP_PASS "$RESEND_API_KEY"
set_env SMTP_SENDER_NAME "${MAIL_FROM_NAME:-CiteRank.com}"

docker compose pull -q
docker compose up -d --wait
docker compose ps --format 'table {{.Service}}\t{{.Status}}'
