import { Pool } from "pg";

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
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
