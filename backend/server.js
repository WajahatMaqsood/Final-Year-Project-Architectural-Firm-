import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, sql } from "./db.js";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/* -------------------- Middlewares -------------------- */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.get("/ping", (req, res) => {
  res.json({ message: "pong" });
});
/* -------------------- Routes -------------------- */

// Test DB connection
app.get("/test-db", async (req, res) => {
  try {
    const result = await sql.query`SELECT 1 AS number`;
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ Test query failed:", err.message);
    res.status(500).json({ error: "Database query failed" });
  }
});

/* -------------------- CONTACT FORM -------------------- */

// Save contact form data
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await sql.query`
      INSERT INTO Contacts (Name, Email, Message)
      VALUES (${name}, ${email}, ${message})
    `;

    res.json({ message: "Message saved successfully" });
  } catch (err) {
    console.error("❌ Error saving contact:", err.message);
    res.status(500).json({ message: "Database error" });
  }
});

/* -------------------- ADMIN LOGIN -------------------- */

app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password required" });
  }

  try {
    const result = await sql.query`
      SELECT * FROM AdminLogin 
      WHERE Username = ${username} AND PasswordHash = ${password}
    `;

    if (result.recordset.length === 0) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (err) {
    console.error("❌ Admin login failed:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

/* -------------------- FETCH CONTACTS (Protected) -------------------- */

app.get("/api/admin/contacts", async (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    jwt.verify(token, process.env.JWT_SECRET || "secretkey");

    const result = await sql.query`SELECT * FROM Contacts`;

    res.json(result.recordset);
  } catch (err) {
    console.error("❌ Error fetching contacts:", err.message);
    res.status(401).json({ message: "Unauthorized or server error" });
  }
});

/* -------------------- Start Server -------------------- */

const startServer = async () => {
  try {
    await connectDB();
    console.log("✅ Database connected");

    app.listen(PORT, () => {
      console.log(`🚀 Backend running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Server failed to start:", err.message);
  }
};

startServer();
