import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
const DIST_DIR = path.join(ROOT_DIR, "dist");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    fs.writeFileSync(INQUIRIES_FILE, "[]", "utf-8");
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "portfolio-api", timestamp: new Date().toISOString() });
});

app.get("/api/inquiries", (_req, res) => {
  ensureStore();
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, "utf-8");
    const items = JSON.parse(raw);
    res.json({ count: items.length, inquiries: items });
  } catch {
    res.status(500).json({ error: "Failed to read inquiries." });
  }
});

app.post("/api/inquiries", (req, res) => {
  const { name, email, collection, date, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({
      error: "Please fill in your name, email address, and project brief.",
    });
  }

  ensureStore();
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, "utf-8");
    const items = JSON.parse(raw);
    const entry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name: name.trim(),
      email: email.trim(),
      collection: collection?.trim() || "General Commission",
      date: date?.trim() || "Flexible 2026–2027",
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    items.unshift(entry);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(items, null, 2), "utf-8");
    return res.status(201).json({ ok: true, inquiry: entry });
  } catch {
    return res.status(500).json({ error: "Could not store inquiry." });
  }
});

// Serve built production React bundle when present
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Portfolio Node.js server listening on http://localhost:${PORT}`);
});

