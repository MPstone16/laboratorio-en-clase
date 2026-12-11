import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { pool } from "./db.ts";
import { sqlitePool } from "./db-sqlite.ts";
import type { ContactRequest } from "./types.ts";

const app = express();
app.use(cors());
app.use(express.json());

const db = process.env.USE_SQLITE === "1" ? sqlitePool : pool;

const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("client connected:", socket.id);

  socket.on("ping", (cb) => cb("pong"));

  socket.on("disconnect", () => {
    console.log("client disconnected:", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/contact", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM contact_requests ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "failed to fetch contact requests" });
  }
});

app.post("/contact", async (req, res) => {
  const { name, email } = req.body as Partial<ContactRequest>;

  if (!name || !email) {
    res.status(400).json({ error: "name and email are required" });
    return;
  }

  try {
    const result = await db.query(
      "INSERT INTO contact_requests (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    const contact = result.rows[0] as ContactRequest;
    io.emit("contact:created", contact);
    res.status(201).json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "failed to create contact request" });
  }
});

app.delete("/contact/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {
    const result = await db.query(
      "DELETE FROM contact_requests WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "contact not found" });
      return;
    }
    const contact = result.rows[0] as ContactRequest;
    io.emit("contact:deleted", contact);
    res.json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "failed to delete contact request" });
  }
});

server.listen(8080, () => console.log("server on :8080"));
