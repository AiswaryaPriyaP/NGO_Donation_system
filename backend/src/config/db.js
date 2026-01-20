const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

pool.on("connect", () => {
  console.log("Connected to PostgreSQL (Supabase)");
});
console.log("DB HOST:", process.env.DATABASE_URL);

module.exports = pool;
