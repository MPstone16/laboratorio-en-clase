#!/bin/sh
# Runs once on first init (via /docker-entrypoint-initdb.d) to allow
# replication connections from any host. Regular client auth is already
# covered by POSTGRES_HOST_AUTH_METHOD=trust.
echo 'host replication all all trust' >> "$PGDATA/pg_hba.conf"
