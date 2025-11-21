import pkg from "pg"

const { Pool } = pkg

export const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "admin", //ganti pakai passDB mu
  database: "tht",
  port: 5432,
});

