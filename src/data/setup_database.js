import pool from "../config/db.js";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initSql = readFileSync(path.join(__dirname, "db_init.sql"), "utf8");

async function setUpDatabase() {
  try {
    const sql = initSql.toString();
    await pool.query(sql);
    console.log("✅ Database initialized from db_init.sql");
  } catch (error) {
    console.error("❌ Error running init.sql:", error);
  }
}

export default setUpDatabase;
