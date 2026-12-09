import { checkDb, closeDb } from "./db.js";

await checkDb();
console.log("DB OK");
await closeDb();