#!/bin/sh
# Creates, once, what the app needs in Stripe: the two plans with a monthly and
# a yearly price each, the code behind the plan screen's half-price first month,
# and the webhook that tells the app about payments. It uses whichever Stripe
# key is in .env.keys, so a test key makes test objects. Their ids go to
# .env.stripe; run write-env.sh afterwards. The add-ons have their own script,
# stripe-addons.sh.
#   ./deploy/platform/stripe-setup.sh
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
cd "$HERE"
umask 077

. ./.env
. ./.env.keys
: "${STRIPE_SECRET_KEY:?Set STRIPE_SECRET_KEY in deploy/platform/.env.keys}"
: "${APP_HOST:?Set APP_HOST in deploy/platform/.env}"

# The key goes to curl on standard input, never on a command line.
api() {
	method=$1
	path=$2
	shift 2
	printf 'user = "%s:"\n' "$STRIPE_SECRET_KEY" | curl -sS -K - -X "$method" "https://api.stripe.com/v1/$path" "$@"
}

product() {
	# An id of our own choosing makes this safe to repeat: Stripe refuses a second one.
	api POST products -d "id=$1" --data-urlencode "name=$2" >/dev/null
}

price() {
	found=$(api GET prices -G --data-urlencode "lookup_keys[]=$1" -d active=true | jq -r '.data[0].id // empty')
	if [ -z "$found" ]; then
		found=$(api POST prices -d currency=usd -d "product=$2" -d "unit_amount=$3" -d "recurring[interval]=$4" -d "lookup_key=$1" | jq -r '.id // empty')
	fi
	[ -n "$found" ] || {
		echo "Stripe returned no price for $1." >&2
		exit 1
	}
	printf '%s' "$found"
}

product citerank_lite "CiteRank.com Lite"
product citerank_starter "CiteRank.com Starter"
product citerank_growth "CiteRank.com Growth"

# The amounts are the ones in platform/web/src/config/plans.ts, in cents.
LITE_MONTH=$(price citerank_lite_month citerank_lite 900 month)
LITE_YEAR=$(price citerank_lite_year citerank_lite 8600 year)
STARTER_MONTH=$(price citerank_starter_month citerank_starter 4900 month)
STARTER_YEAR=$(price citerank_starter_year citerank_starter 47000 year)
GROWTH_MONTH=$(price citerank_growth_month citerank_growth 24900 month)
GROWTH_YEAR=$(price citerank_growth_year citerank_growth 239000 year)

# The app applies this code itself when someone picks "Buy now": half off the
# first month of a monthly plan. The code's name is fixed in the app
# (FIRST_MONTH_OFFER in platform/web/src/config/plans.ts). With
# FIRST_MONTH_OFFER=off in .env the offer is not sold: no code is made here and
# none is recorded, so a code ended in Stripe stays ended.
OFFER_CODE=SAVE50
OFFER_COUPON=citerank_first_month_half
if [ "${FIRST_MONTH_OFFER:-}" = off ]; then
	OFFER_CODE=""
else
	OFFER=$(api GET promotion_codes -G -d "code=$OFFER_CODE" -d active=true | jq -r '.data[0].id // empty')
	if [ -z "$OFFER" ]; then
		api POST coupons -d "id=$OFFER_COUPON" -d percent_off=50 -d duration=once --data-urlencode "name=First month half price" >/dev/null
		OFFER=$(api POST promotion_codes -d "coupon=$OFFER_COUPON" -d "code=$OFFER_CODE" | jq -r '.id // empty')
		# Newer Stripe API versions name the coupon inside "promotion".
		[ -n "$OFFER" ] || OFFER=$(api POST promotion_codes -d "promotion[type]=coupon" -d "promotion[coupon]=$OFFER_COUPON" -d "code=$OFFER_CODE" | jq -r '.id // empty')
	fi
	[ -n "$OFFER" ] || {
		echo "Stripe returned no promotion code for $OFFER_CODE." >&2
		exit 1
	}
fi

WEBHOOK_URL="https://$APP_HOST/api/stripe/webhook"
SECRET=""
if [ -f .env.stripe ]; then
	SECRET=$(grep '^STRIPE_WEBHOOK_SECRET=' .env.stripe | cut -d= -f2-)
	SAVED_URL=$(grep '^STRIPE_WEBHOOK_URL=' .env.stripe | cut -d= -f2-)
	# Stripe shows a webhook's secret only when the webhook is made, so a new address needs a new one.
	[ "$SAVED_URL" = "$WEBHOOK_URL" ] || SECRET=""
	# So does a key of the other kind: a test key's webhook is unknown to the live account, and the saved secret is then the wrong one.
	HAVE=$(api GET webhook_endpoints -G -d limit=100 | jq -r --arg url "$WEBHOOK_URL" '[.data[] | select(.url == $url and .status == "enabled")] | length')
	[ "$HAVE" != "0" ] || SECRET=""
fi
if [ -z "$SECRET" ]; then
	SECRET=$(api POST webhook_endpoints --data-urlencode "url=$WEBHOOK_URL" \
		-d "enabled_events[]=checkout.session.completed" \
		-d "enabled_events[]=customer.subscription.updated" \
		-d "enabled_events[]=customer.subscription.deleted" \
		-d "enabled_events[]=customer.subscription.trial_will_end" \
		-d "enabled_events[]=invoice.payment_succeeded" \
		-d "enabled_events[]=invoice.payment_failed" | jq -r '.secret // empty')
	[ -n "$SECRET" ] || {
		echo "Stripe returned no webhook secret." >&2
		exit 1
	}
fi

cat >.env.stripe <<EOF
STRIPE_LITE_MONTHLY_PRICE_ID=$LITE_MONTH
STRIPE_LITE_ANNUAL_PRICE_ID=$LITE_YEAR
STRIPE_STARTER_MONTHLY_PRICE_ID=$STARTER_MONTH
STRIPE_STARTER_ANNUAL_PRICE_ID=$STARTER_YEAR
STRIPE_GROWTH_MONTHLY_PRICE_ID=$GROWTH_MONTH
STRIPE_GROWTH_ANNUAL_PRICE_ID=$GROWTH_YEAR
STRIPE_WEBHOOK_URL=$WEBHOOK_URL
STRIPE_WEBHOOK_SECRET=$SECRET
STRIPE_FIRST_MONTH_CODE=$OFFER_CODE
EOF

case "$STRIPE_SECRET_KEY" in
sk_test_* | rk_test_*) MODE="test mode" ;;
*) MODE="LIVE mode" ;;
esac
if [ -n "$OFFER_CODE" ]; then OFFER_NOTE=", the $OFFER_CODE code"; else OFFER_NOTE=""; fi
echo "Stripe is set up in $MODE: six prices$OFFER_NOTE and the webhook for $WEBHOOK_URL."
