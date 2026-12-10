import crypto from "crypto";
import fs from "fs";
import path from "path";

const hashCache = new Map();

function getFileHash(relPath) {
  const fullPath = path.resolve("public", relPath);
  try {
    const stat = fs.statSync(fullPath);
    const cached = hashCache.get(relPath);
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
      return cached.hash;
    }
    const buf = fs.readFileSync(fullPath);
    const hash = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10);
    hashCache.set(relPath, { mtimeMs: stat.mtimeMs, size: stat.size, hash });
    return hash;
  } catch {
    return "1";
  }
}

export function getVersionedAssetUrls() {
  return {
    appCss: `/css/app.min.css?v=${getFileHash("css/app.min.css")}`,
    mainJs: `/js/main.js?v=${getFileHash("js/main.js")}`,
    chatbotJs: `/js/chatbot.js?v=${getFileHash("js/chatbot.js")}`
  };
}
