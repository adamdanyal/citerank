#!/bin/sh
# Puts the app's two timed jobs on the server's clock, at the hours the
# platform's own hosting uses: tracking at 02:00 UTC, the health report at 06:00.
#   sudo ./deploy/platform/install-timers.sh
set -eu

[ "$(id -u)" -eq 0 ] || {
	echo "Run this with sudo." >&2
	exit 1
}
OWNER=${SUDO_USER:?run this with sudo from your own login}
HERE=$(cd "$(dirname "$0")" && pwd)
LOG=/var/log/citerank-platform.log

touch "$LOG"
chown "$OWNER" "$LOG"
{
	echo 'PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin'
	echo "0 2 * * * $OWNER $HERE/nightly.sh daily-tracking >>$LOG 2>&1"
	echo "0 6 * * * $OWNER $HERE/nightly.sh health-report >>$LOG 2>&1"
} >/etc/cron.d/citerank-platform
chmod 644 /etc/cron.d/citerank-platform
echo "Timers installed. Their output goes to $LOG."
