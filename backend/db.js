import sql from "mssql";

const dbConfig = {
  user: process.env.DB_USER || "Firm",
  password: process.env.DB_PASSWORD || "Password",
  server: process.env.DB_SERVER || "UsernameT",
  database: process.env.DB_NAME || "HulmDB",
  port: 1433,
  options: {
    encrypt: false,               // true for Azure
    trustServerCertificate: true  // required for local SQL Server
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let pool;

/* -------------------- Connect DB -------------------- */
const connectDB = async () => {
  try {
    if (pool) return pool;

    pool = await sql.connect(dbConfig);
    console.log("✅ SQL Server Connected");

    return pool;
  } catch (error) {
    console.error("❌ SQL Server connection failed:", error.message);
    process.exit(1);
  }
};

export { sql, connectDB };
