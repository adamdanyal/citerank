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
docker compose up -d "$@"
