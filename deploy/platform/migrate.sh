#!/bin/sh
# Applies the platform's database changes that this database has not had yet,
# in order, each one whole or not at all, and records it the way Supabase's own
# command-line tool does, so either can be used from here on.
#   ./deploy/platform/migrate.sh
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
MIGRATIONS=$(cd "$HERE/../../platform/supabase/migrations" && pwd)

. "$HERE/.env.keys"
. "$HERE/db.sh"

psql_db -q -c "create schema if not exists supabase_migrations;" \
	-c "create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);"

APPLIED=$(psql_db -At -c "select version from supabase_migrations.schema_migrations")

count=0
for file in "$MIGRATIONS"/*.sql; do
	base=$(basename "$file" .sql)
	version=${base%%_*}
	name=${base#*_}
	if printf '%s\n' "$APPLIED" | grep -qx "$version"; then
		continue
	fi
	if ! psql_db -q -1 -f - <"$file" >/dev/null; then
		echo "Stopped at $base: the database refused it. Nothing of that file was kept." >&2
		exit 1
	fi
	psql_db -q -c "insert into supabase_migrations.schema_migrations (version, name) values ('$version', '$name');"
	count=$((count + 1))
done

# Our own changes to the platform's tables (sql/). Each file is safe to run again,
# so all of them run every time: a release that rebuilds a table gets them back.
for file in "$HERE"/sql/*.sql; do
	[ -e "$file" ] || continue
	if ! psql_db -q -1 -f - <"$file" >/dev/null; then
		echo "Stopped at our own change $(basename "$file"): the database refused it." >&2
		exit 1
	fi
done

echo "Applied $count change(s). The database is at $(psql_db -At -c "select max(version) from supabase_migrations.schema_migrations")."
