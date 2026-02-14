const fs = require("fs");
const path = require("path");
const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const multer = require("multer");

const ROOT_DIR = __dirname;
const STORAGE_DIR = path.join(ROOT_DIR, ".storage");
const SITE_DATA_PATH = path.join(STORAGE_DIR, "site-data.json");
const ADMIN_PATH = path.join(STORAGE_DIR, "admin.json");
const DEFAULT_CONTENT_PATH = path.join(ROOT_DIR, "default-content.json");
const UPLOAD_DIR = path.join(ROOT_DIR, "images", "uploads");

const PORT = Number(process.env.PORT || 3000);
const SESSION_SECRET = process.env.SESSION_SECRET || "oceanica-change-session-secret";
const ADMIN_BOOTSTRAP_PASSWORD = process.env.ADMIN_PASSWORD || "admin12345";
const isProd = process.env.NODE_ENV === "production";

const MAX_DATA_SIZE = 2 * 1024 * 1024;
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_BLOCK_MS = 15 * 60 * 1000;

fs.mkdirSync(STORAGE_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

function readJson(filePath, fallback = null) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
    return JSON.parse(raw);
  } catch (_error) {
    return fallback;
  }
}

function writeJson(filePath, data) {
  const serialized = JSON.stringify(data, null, 2);
  if (serialized.length > MAX_DATA_SIZE) {
    throw new Error("Контент слишком большой для сохранения");
  }
  fs.writeFileSync(filePath, `${serialized}\n`, "utf8");
}

function readDefaultContent() {
  const raw = fs.readFileSync(DEFAULT_CONTENT_PATH, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw);
}

function getSiteData() {
  return readJson(SITE_DATA_PATH, readDefaultContent());
}

function saveSiteData(data) {
  writeJson(SITE_DATA_PATH, data);
}

function getAdminAuth() {
  return readJson(ADMIN_PATH, null);
}

function saveAdminAuth(payload) {
  writeJson(ADMIN_PATH, payload);
}

function ensureBootstrapData() {
  if (!fs.existsSync(SITE_DATA_PATH)) {
    saveSiteData(readDefaultContent());
    console.log("[init] Загружен default-content.json в локальную JSON-БД");
  }

  const admin = getAdminAuth();
  if (!admin || !admin.passwordHash) {
    const hash = bcrypt.hashSync(ADMIN_BOOTSTRAP_PASSWORD, 12);
    saveAdminAuth({ passwordHash: hash, updatedAt: new Date().toISOString() });
    console.log("[init] Создан админ-пользователь");
    if (ADMIN_BOOTSTRAP_PASSWORD === "admin12345") {
      console.log("[warn] Используется пароль по умолчанию admin12345. Смените его в админке после входа.");
    }
  }
}

ensureBootstrapData();

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"].includes(ext) ? ext : ".jpg";
    const stem = path
      .basename(file.originalname || "image", ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 50) || "image";

    cb(null, `${Date.now()}-${stem}${safeExt}`);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: {
    fileSize: 8 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const isImage = (file.mimetype || "").startsWith("image/");
    if (!isImage) {
      cb(new Error("Разрешены только изображения"));
      return;
    }
    cb(null, true);
  },
});

const attempts = new Map();

function getAttempt(ip) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current) {
    return { count: 0, first: now, blockedUntil: 0 };
  }

  if (current.blockedUntil && current.blockedUntil <= now) {
    attempts.delete(ip);
    return { count: 0, first: now, blockedUntil: 0 };
  }

  if (now - current.first > LOGIN_WINDOW_MS) {
    attempts.delete(ip);
    return { count: 0, first: now, blockedUntil: 0 };
  }

  return current;
}

function registerFailedAttempt(ip) {
  const now = Date.now();
  const current = getAttempt(ip);
  const next = {
    count: current.count + 1,
    first: current.count === 0 ? now : current.first,
    blockedUntil: 0,
  };

  if (next.count >= LOGIN_MAX_ATTEMPTS) {
    next.blockedUntil = now + LOGIN_BLOCK_MS;
  }

  attempts.set(ip, next);
  return next;
}

function clearAttempts(ip) {
  attempts.delete(ip);
}

function remainingBlockTimeMs(ip) {
  const current = getAttempt(ip);
  if (!current.blockedUntil) return 0;
  return Math.max(0, current.blockedUntil - Date.now());
}

function requireAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) {
    next();
    return;
  }

  res.status(401).json({ error: "Нужна авторизация" });
}

const app = express();

app.use(express.json({ limit: "3mb" }));
app.use(
  session({
    name: "oceanica.sid",
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      maxAge: 8 * 60 * 60 * 1000,
    },
  }),
);

app.get("/health", (_req, res) => {
  res.json({ ok: true, date: new Date().toISOString() });
});

app.get("/api/public/site", (_req, res) => {
  res.json(getSiteData());
});

app.get("/api/auth/me", (req, res) => {
  res.json({ authenticated: Boolean(req.session && req.session.isAdmin) });
});

app.post("/api/auth/login", (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const blockedMs = remainingBlockTimeMs(ip);
  if (blockedMs > 0) {
    res.status(429).json({
      error: `Слишком много попыток входа. Повторите через ${Math.ceil(blockedMs / 1000)} сек.`,
    });
    return;
  }

  const password = String(req.body?.password || "");
  if (!password) {
    res.status(400).json({ error: "Введите пароль" });
    return;
  }

  const admin = getAdminAuth();
  const isValid = admin && admin.passwordHash && bcrypt.compareSync(password, admin.passwordHash);

  if (!isValid) {
    registerFailedAttempt(ip);
    res.status(401).json({ error: "Неверный пароль" });
    return;
  }

  clearAttempts(ip);
  req.session.isAdmin = true;
  req.session.save(() => {
    res.json({ ok: true });
  });
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("oceanica.sid");
    res.json({ ok: true });
  });
});

app.get("/api/admin/site", requireAdmin, (_req, res) => {
  res.json(getSiteData());
});

app.put("/api/admin/site", requireAdmin, (req, res) => {
  const nextData = req.body;
  if (!nextData || typeof nextData !== "object" || Array.isArray(nextData)) {
    res.status(400).json({ error: "Некорректный формат данных" });
    return;
  }

  try {
    saveSiteData(nextData);
    res.json({ ok: true });
  } catch (error) {
    res.status(400).json({ error: error.message || "Ошибка сохранения" });
  }
});

app.post("/api/admin/password", requireAdmin, (req, res) => {
  const currentPassword = String(req.body?.currentPassword || "");
  const newPassword = String(req.body?.newPassword || "");

  if (!currentPassword || !newPassword) {
    res.status(400).json({ error: "Заполните текущий и новый пароль" });
    return;
  }

  if (newPassword.length < 8) {
    res.status(400).json({ error: "Новый пароль должен быть не короче 8 символов" });
    return;
  }

  const admin = getAdminAuth();
  const isValid = admin && admin.passwordHash && bcrypt.compareSync(currentPassword, admin.passwordHash);
  if (!isValid) {
    res.status(401).json({ error: "Текущий пароль неверный" });
    return;
  }

  const hash = bcrypt.hashSync(newPassword, 12);
  saveAdminAuth({ passwordHash: hash, updatedAt: new Date().toISOString() });
  res.json({ ok: true });
});

app.post("/api/admin/upload", requireAdmin, (req, res) => {
  upload.single("file")(req, res, (error) => {
    if (error) {
      res.status(400).json({ error: error.message || "Ошибка загрузки файла" });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: "Файл не передан" });
      return;
    }

    const relativePath = path.posix.join("images", "uploads", req.file.filename);
    res.json({ ok: true, path: relativePath });
  });
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found" });
});

app.use(
  express.static(ROOT_DIR, {
    extensions: ["html"],
    dotfiles: "ignore",
  }),
);

app.listen(PORT, () => {
  console.log(`[server] http://localhost:${PORT}`);
  console.log(`[server] Local DB folder: ${STORAGE_DIR}`);
});
