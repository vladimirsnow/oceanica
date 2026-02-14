const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const newPassword = process.argv[2];
if (!newPassword || newPassword.length < 8) {
  console.error("Usage: node scripts/reset-admin-password.js <new-password> (min 8 chars)");
  process.exit(1);
}

const storageDir = path.join(__dirname, "..", ".storage");
const adminPath = path.join(storageDir, "admin.json");
fs.mkdirSync(storageDir, { recursive: true });

const hash = bcrypt.hashSync(newPassword, 12);
const payload = {
  passwordHash: hash,
  updatedAt: new Date().toISOString(),
};

fs.writeFileSync(adminPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
console.log("Admin password updated successfully.");
