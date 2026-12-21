import { Pool } from "pg";
import { databaseConfig } from "../../../../infra/database.js";

const pool = new Pool({
  ...databaseConfig(process.env),
  connectionTimeoutMillis: 5000,
});

export async function GET() {
  const { rows } = await pool.query(`
    SELECT current_setting('server_version') AS version,
           current_setting('max_connections')::int AS max_connections,
           count(*)::int AS opened_connections
      FROM pg_stat_activity
     WHERE datname = current_database()
       AND backend_type = 'client backend'
  `);

  return Response.json(
    {
      updated_at: new Date().toISOString(),
      dependencies: { database: rows[0] },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
