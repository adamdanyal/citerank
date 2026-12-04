#!/bin/sh
# One-time setup of a fresh Debian server for the platform: Docker from its own
# apt repository, automatic security updates with a restart when one needs it,
# swap for the builds, and a cap on log size.
#   sudo ./deploy/platform/server-setup.sh
set -eu

[ "$(id -u)" -eq 0 ] || {
	echo "Run this with sudo." >&2
	exit 1
}
OWNER=${SUDO_USER:?run this with sudo from your own login}

export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq ca-certificates curl cron git jq openssl unattended-upgrades >/dev/null

if ! command -v docker >/dev/null 2>&1; then
	install -m 0755 -d /etc/apt/keyrings
	curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
	chmod a+r /etc/apt/keyrings/docker.asc
	. /etc/os-release
	echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $VERSION_CODENAME stable" >/etc/apt/sources.list.d/docker.list
	apt-get update -qq
	apt-get install -y -qq docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin >/dev/null
fi
usermod -aG docker "$OWNER"

if [ ! -f /etc/docker/daemon.json ]; then
	mkdir -p /etc/docker
	printf '{\n  "log-driver": "json-file",\n  "log-opts": { "max-size": "10m", "max-file": "5" }\n}\n' >/etc/docker/daemon.json
	systemctl restart docker
fi

printf 'APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";\n' >/etc/apt/apt.conf.d/20auto-upgrades
# A new kernel only takes hold after a restart. 04:00 UTC comes after the nightly tracking run.
printf 'Unattended-Upgrade::Automatic-Reboot "true";\nUnattended-Upgrade::Automatic-Reboot-Time "04:00";\n' >/etc/apt/apt.conf.d/52citerank-reboot

if [ ! -f /swapfile ]; then
	fallocate -l 4G /swapfile
	chmod 600 /swapfile
	mkswap /swapfile >/dev/null
	swapon /swapfile
	echo "/swapfile none swap sw 0 0" >>/etc/fstab
fi

echo
echo "Done. Close this SSH window and open a new one, so your login can use Docker."
