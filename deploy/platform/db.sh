# Sourced by the scripts that read or change the platform's database, after
# .env.keys: psql_db runs psql against it. With SUPABASE_DB_HOST there, that is
# the project on Supabase's own hosting, reached through its session pooler;
# otherwise the database container on this server.

if [ -n "${SUPABASE_DB_HOST:-}" ]; then
	: "${SUPABASE_DB_USER:?Set SUPABASE_DB_USER in deploy/platform/.env.keys}"
	: "${SUPABASE_DB_PASSWORD:?Set SUPABASE_DB_PASSWORD in deploy/platform/.env.keys}"
	# psql takes these from its environment, so the password is on no command line.
	export PGHOST="$SUPABASE_DB_HOST" PGPORT="${SUPABASE_DB_PORT:-5432}" PGUSER="$SUPABASE_DB_USER"
	export PGPASSWORD="$SUPABASE_DB_PASSWORD" PGDATABASE=postgres PGSSLMODE="${SUPABASE_DB_SSLMODE:-require}"
	psql_db() {
		docker run --rm -i --network host \
			-e PGHOST -e PGPORT -e PGUSER -e PGPASSWORD -e PGDATABASE -e PGSSLMODE \
			"${PSQL_IMAGE:-postgres:17-alpine}" psql -v ON_ERROR_STOP=1 "$@"
	}
else
	psql_db() {
		docker exec -i supabase-db psql -v ON_ERROR_STOP=1 -U postgres -d postgres "$@"
	}
fi
