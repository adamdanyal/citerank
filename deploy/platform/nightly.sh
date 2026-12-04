#!/bin/sh
# Calls one of the app's timed jobs. In paid mode the platform does not start
# them itself: its owners' hosting calls these addresses on a timer, so here a
# cron line does.
#   ./deploy/platform/nightly.sh daily-tracking
#   ./deploy/platform/nightly.sh health-report
set -eu

JOB=${1:?Name the job: daily-tracking or health-report}
HERE=$(cd "$(dirname "$0")" && pwd)
. "$HERE/.env"
. "$HERE/.env.secrets"

printf '%s %s: ' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$JOB"
# The secret goes to curl on standard input, never on a command line.
printf 'header = "Authorization: Bearer %s"\n' "$CRON_SECRET" | curl -sS -m 300 -K - "https://$APP_HOST/api/cron/$JOB"
echo
