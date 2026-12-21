export function databaseConfig(env) {
  if (env.DATABASE_URL) {
    return { connectionString: env.DATABASE_URL, ssl: true };
  }

  return {
    host: env.POSTGRES_HOST,
    port: Number(env.POSTGRES_PORT),
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
  };
}
