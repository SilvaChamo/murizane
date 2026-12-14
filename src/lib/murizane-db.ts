import { Pool } from "pg";

// Ligação só ao schema da Murizane, com o papel murizane_app (sem acesso às outras divisões).
const guardado = globalThis as unknown as { murizanePool?: Pool };

function criarPool() {
  const schema = process.env.MURIZANE_DB_SCHEMA ?? "murizane";
  if (!/^[a-z_]+$/.test(schema)) throw new Error("Schema inválido");
  return new Pool({
    host: process.env.MURIZANE_DB_HOST,
    port: Number(process.env.MURIZANE_DB_PORT ?? 5432),
    user: process.env.MURIZANE_DB_USER,
    password: process.env.MURIZANE_DB_PASSWORD,
    database: process.env.MURIZANE_DB_NAME ?? "postgres",
    max: 5,
    options: `-c search_path=${schema}`,
  });
}

export const bd = guardado.murizanePool ?? (guardado.murizanePool = criarPool());
