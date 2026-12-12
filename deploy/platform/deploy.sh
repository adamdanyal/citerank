#!/bin/sh
# Builds what changed and starts it, without slowing the live site. The build
# runs in a builder fenced to the upper half of the processors and three
# quarters of the memory, so the running services always keep the rest. A plain
# `docker compose build` takes every processor, and on a small server the site
# crawls until it ends.
#   git pull && ./deploy/platform/deploy.sh            every service
#   git pull && ./deploy/platform/deploy.sh web www    only these
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
BUILDER=fenced

if ! docker buildx inspect "$BUILDER" >/dev/null 2>&1; then
	COUNT=$(nproc)
	FIRST=$((COUNT / 2))
	LAST=$((COUNT - 1))
	if [ "$FIRST" -eq "$LAST" ]; then CPUS=$FIRST; else CPUS="$FIRST-$LAST"; fi
	MEMORY=$(awk '/MemTotal/ { printf "%d", $2 / 1024 * 0.75 }' /proc/meminfo)
	docker buildx create --name "$BUILDER" --driver docker-container \
		--driver-opt "cpuset-cpus=$CPUS" --driver-opt cpu-shares=128 \
		--driver-opt "memory=${MEMORY}m" --driver-opt "memory-swap=$((MEMORY + 3072))m" \
		--driver-opt default-load=true --bootstrap >/dev/null
	echo "Made the builder: processors $CPUS, ${MEMORY} MB of memory."
fi

cd "$HERE"
docker compose build --builder "$BUILDER" "$@"
# Named services start alone. Without --no-deps, starting the app also starts
# the server it depends on again whenever the server's settings file has
# changed, and that cuts off whatever the server is doing.
if [ "$#" -gt 0 ]; then
	docker compose up -d --no-deps "$@"
else
	docker compose up -d
fi

# The Caddyfile is mounted as a single file, and a running container keeps the
# copy it started with. Hand it the current one, so a change takes effect on a
# deploy and without a restart. An invalid file is refused and the running one stays.
docker compose exec -T caddy sh -c 'cat > /etc/caddy/Caddyfile.now && caddy reload --config /etc/caddy/Caddyfile.now --adapter caddyfile' <Caddyfile

# The Caddyfile turns away what does not come from Cloudflare's addresses, so a
# range Cloudflare adds later has to be added there too.
for LIST in ips-v4 ips-v6; do
	for RANGE in $(curl -fsS --max-time 10 "https://www.cloudflare.com/$LIST" 2>/dev/null || true); do
		grep -qF -- "$RANGE" Caddyfile || echo "WARNING: Cloudflare now uses $RANGE, which the Caddyfile does not list. Add it to both lists there." >&2
	done
done

# Each deploy leaves the images it replaced and the builder's cache, and a few
# of them fill the disk. They go once the services have stayed up for half a
# minute; if one has not, the image it replaced is still there to go back to.
SERVICES=${*:-$(docker compose config --services)}
started() {
	for SERVICE in $SERVICES; do
		ID=$(docker compose ps -q "$SERVICE")
		[ -n "$ID" ] || return 1
		docker inspect -f '{{.State.Status}} {{.State.StartedAt}}' "$ID"
	done
}
sleep 10
FIRST=$(started) || FIRST=down
sleep 20
SECOND=$(started) || SECOND=down
if [ "$SECOND" = down ] || [ "$FIRST" != "$SECOND" ] || echo "$SECOND" | grep -qv '^running '; then
	echo "A service did not stay up. The replaced images and the build cache are kept." >&2
	exit 1
fi
docker image prune -af >/dev/null
docker buildx prune --builder "$BUILDER" -af >/dev/null
echo "Cleared the replaced images and the build cache."
