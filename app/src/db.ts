import { Pool, type QueryResultRow } from 'pg'
import { config } from './config.js'


const pool = new Pool({
    connectionString: config.DATABASE_URL,
    connectionTimeoutMillis: 5000
})

pool.on("error", (err) =>{
  console.error("Connexion PostgreSQL inactive perdue :", err);

})

export function query<T extends QueryResultRow>(text: string, params?: unknown[]) {
  return pool.query<T>(text, params);
}

// 3. Vérifier que la base répond (utilisé par /health)
export async function checkDb(): Promise<void> {
  // à toi : une requête minimale
  await pool.query('SELECT 1');
}

// 4. Fermer proprement (utilisé à l'arrêt de l'appli)
export async function closeDb(): Promise<void> {
  // à toi : regarde la méthode .end() du pool
  await pool.end();
}