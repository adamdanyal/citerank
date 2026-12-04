#!/bin/sh
# Creates, once, the Stripe prices for the platform's add-ons, straight from
# its add-on list in the database (extra brand, AI usage top-ups, storage, and
# extra tracking slots per AI tool), so amounts cannot drift from what the app
# shows. Then switches the slot add-ons on for the AI tools named in
# ADDON_SLOT_PLATFORMS and off for the rest: the platform ships them switched
# off until their prices exist, and a slot must not be sold for a tool the
# answer supplier in use cannot run. Uses whichever Stripe key is in .env.keys.
#   ./deploy/platform/stripe-addons.sh
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
cd "$HERE"
umask 077

. ./.env
. ./.env.keys
: "${STRIPE_SECRET_KEY:?Set STRIPE_SECRET_KEY in deploy/platform/.env.keys}"

# Cloro runs the first six (it has stopped offering Grok). Naver and Wenxin run
# on the platform's other answer supplier, Anakin, so they join once its key is
# in .env.keys. Perplexity, Claude, the Copilot app and Grok run on Anakin's
# pool of signed-in accounts, which Anakin opens per account: a new account is
# refused ("action not found"), so they join only with ANAKIN_ACCOUNT_POOL=on.
SLOT_PLATFORMS="chatgpt-web gemini-web google-aio google-aimode copilot-web meta-ai-web"
if [ -n "${ANAKIN_API_KEY:-}" ]; then
	SLOT_PLATFORMS="$SLOT_PLATFORMS naver-web wenxin-web"
	if [ "${ANAKIN_ACCOUNT_POOL:-off}" = on ]; then
		SLOT_PLATFORMS="$SLOT_PLATFORMS perplexity-web claude-web copilot-app grok-web"
	fi
fi
SLOT_PLATFORMS=${ADDON_SLOT_PLATFORMS:-$SLOT_PLATFORMS}

# The key goes to curl on standard input, never on a command line.
api() {
	method=$1
	path=$2
	shift 2
	printf 'user = "%s:"\n' "$STRIPE_SECRET_KEY" | curl -sS -K - -X "$method" "https://api.stripe.com/v1/$path" "$@"
}

sql() {
	docker exec -i supabase-db psql -U postgres -d postgres -At -F '|' -v ON_ERROR_STOP=1 "$@"
}

ROWS=$(sql -c "select id, kind, price_cents, billing, coalesce(stripe_lookup_key, ''), name
	from public.add_on_products
	where currency = 'usd' and kind in ('brand', 'ai_topup', 'storage', 'slots') and (active or kind = 'slots')
	order by kind, id")

echo "$ROWS" | while IFS='|' read -r id kind cents billing key name; do
	[ -n "$id" ] || continue
	# A row with no key of its own (storage) gets one from its id, and its price id is written back below.
	lookup=${key:-addon_$id}
	product="citerank_addon_$(printf '%s' "$id" | sed -E 's/_(month|year)$//')"
	price=$(api GET prices -G --data-urlencode "lookup_keys[]=$lookup" -d active=true | jq -r '.data[0].id // empty')
	if [ -z "$price" ]; then
		api POST products -d "id=$product" --data-urlencode "name=CiteRank.com $name" >/dev/null
		case "$billing" in
		monthly) interval="recurring[interval]=month" ;;
		yearly) interval="recurring[interval]=year" ;;
		*) interval="" ;;
		esac
		price=$(api POST prices -d currency=usd -d "product=$product" -d "unit_amount=$cents" \
			-d "lookup_key=$lookup" -d "metadata[addon]=$kind" ${interval:+-d "$interval"} | jq -r '.id // empty')
		[ -n "$price" ] || {
			echo "Stripe returned no price for $lookup." >&2
			exit 1
		}
		echo "made $lookup"
	fi
	if [ -z "$key" ]; then
		# Its input is closed so it cannot swallow the rows this loop is still reading.
		sql -q -c "update public.add_on_products set stripe_price_id = '$price' where id = '$id' and stripe_price_id is distinct from '$price'" </dev/null
	fi
done

IN_LIST=$(printf '%s' "$SLOT_PLATFORMS" | tr -s ' ' '\n' | sed "s/.*/'&'/" | paste -sd, -)
sql -q -c "update public.add_on_products set active = (platform in ($IN_LIST)) where kind = 'slots' and active is distinct from (platform in ($IN_LIST))"

echo "Add-ons on sale now:"
sql -c "select '  ' || name || ' (' || billing || ', \$' || trim(to_char(price_cents / 100.0, 'FM999990.00')) || ')' from public.add_on_products where active order by kind, sort, price_cents"
