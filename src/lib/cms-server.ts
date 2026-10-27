import fs from "fs";
import path from "path";
import crypto from "crypto";
import { PORTFOLIO_DATA, PortfolioData } from "./portfolio-data";
import { validateAndRepairPortfolioData } from "./cms-validator";

export interface CMSStoreData {
  auth: {
    username: string;
    passwordHash: string;
    salt: string;
    sessions: string[];
    updatedAt: string;
  };
  assets: {
    heroBg: string;
    xRayPortrait: string;
    cvPhoto: string;
    accentColor: string;
  };
  data: PortfolioData;
}

export interface SnapshotMeta {
  filename: string;
  timestamp: string;
  sizeBytes: number;
  label: string;
}

const DATA_DIR = path.join(process.cwd(), "src", "data");
const STORE_PATH = path.join(DATA_DIR, "cms-store.json");
const BACKUP_PATH = path.join(DATA_DIR, "cms-store.json.bak");
const SNAPSHOTS_DIR = path.join(DATA_DIR, "snapshots");

// Failed Login Tracker in memory: { ip/identifier: { count: number, lockedUntil: number, lastAttempt: number } }
interface RateLimitEntry {
  count: number;
  lockedUntil: number;
  lastAttempt: number;
}
const rateLimitMap = new Map<string, RateLimitEntry>();

function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 12000, 64, "sha512").toString("hex");
}

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(SNAPSHOTS_DIR)) {
    fs.mkdirSync(SNAPSHOTS_DIR, { recursive: true });
  }
}

export function initializeStore(): CMSStoreData {
  ensureDirectories();

  const salt = crypto.randomBytes(16).toString("hex");
  // Default credentials: zora / zoraadmin
  const passwordHash = hashPassword("zoraadmin", salt);

  const initialData: CMSStoreData = {
    auth: {
      username: "zora",
      passwordHash,
      salt,
      sessions: [],
      updatedAt: new Date().toISOString(),
    },
    assets: {
      heroBg: "/bg.jpg",
      xRayPortrait: "/tp.png",
      cvPhoto: "/tp.png",
      accentColor: "#10b981",
    },
    data: JSON.parse(JSON.stringify(PORTFOLIO_DATA)),
  };

  saveCMSStore(initialData, "Initial System Bootstrap");
  return initialData;
}

export function getCMSStore(): CMSStoreData {
  ensureDirectories();
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return initializeStore();
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as CMSStoreData;

    // Self-healing: Ensure essential structure exists
    if (!parsed.auth || !parsed.data || !parsed.assets) {
      throw new Error("Struktur JSON CMS rusak");
    }
    return parsed;
  } catch (err) {
    // Attempt recovery from backup file
    if (fs.existsSync(BACKUP_PATH)) {
      try {
        const bakRaw = fs.readFileSync(BACKUP_PATH, "utf-8");
        const bakParsed = JSON.parse(bakRaw) as CMSStoreData;
        fs.writeFileSync(STORE_PATH, bakRaw, "utf-8");
        return bakParsed;
      } catch {}
    }

    // Attempt recovery from latest snapshot
    const snapshots = listSnapshots();
    if (snapshots.length > 0) {
      try {
        const latestSnapPath = path.join(SNAPSHOTS_DIR, snapshots[0].filename);
        const snapRaw = fs.readFileSync(latestSnapPath, "utf-8");
        const snapParsed = JSON.parse(snapRaw) as CMSStoreData;
        fs.writeFileSync(STORE_PATH, snapRaw, "utf-8");
        return snapParsed;
      } catch {}
    }

    // Ultimate fallback: Reinitialize clean store
    return initializeStore();
  }
}

export function saveCMSStore(store: CMSStoreData, snapshotLabel?: string): boolean {
  ensureDirectories();
  const tmpPath = path.join(DATA_DIR, `cms-store-${Date.now()}.tmp`);

  try {
    const serialized = JSON.stringify(store, null, 2);

    // Write to temporary file first (atomic write pattern)
    fs.writeFileSync(tmpPath, serialized, "utf-8");

    // Verify temp file is valid JSON before committing
    JSON.parse(fs.readFileSync(tmpPath, "utf-8"));

    // Rotate existing store to backup
    if (fs.existsSync(STORE_PATH)) {
      try {
        fs.copyFileSync(STORE_PATH, BACKUP_PATH);
      } catch {}
    }

    // Atomically rename temp file to live store
    fs.renameSync(tmpPath, STORE_PATH);

    // Save snapshot rotation (keeps latest 10 snapshots)
    createSnapshot(serialized, snapshotLabel);

    return true;
  } catch (err) {
    // Clean up temporary file on failure
    if (fs.existsSync(tmpPath)) {
      try {
        fs.unlinkSync(tmpPath);
      } catch {}
    }
    return false;
  }
}

function createSnapshot(content: string, label = "Auto-save"): void {
  try {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const snapPath = path.join(SNAPSHOTS_DIR, `snapshot-${timestamp}.json`);
    fs.writeFileSync(snapPath, content, "utf-8");

    // Rotate and prune old snapshots (retain max 10)
    const files = fs
      .readdirSync(SNAPSHOTS_DIR)
      .filter((f) => f.startsWith("snapshot-") && f.endsWith(".json"))
      .sort()
      .reverse();

    if (files.length > 10) {
      files.slice(10).forEach((file) => {
        try {
          fs.unlinkSync(path.join(SNAPSHOTS_DIR, file));
        } catch {}
      });
    }
  } catch {}
}

export function listSnapshots(): SnapshotMeta[] {
  ensureDirectories();
  try {
    const files = fs
      .readdirSync(SNAPSHOTS_DIR)
      .filter((f) => f.startsWith("snapshot-") && f.endsWith(".json"))
      .sort()
      .reverse();

    return files.map((filename) => {
      const filePath = path.join(SNAPSHOTS_DIR, filename);
      const stat = fs.statSync(filePath);
      return {
        filename,
        timestamp: stat.mtime.toISOString(),
        sizeBytes: stat.size,
        label: filename.replace("snapshot-", "").replace(".json", ""),
      };
    });
  } catch {
    return [];
  }
}

export function restoreSnapshot(filename: string): { success: boolean; message: string } {
  ensureDirectories();
  const safeFilename = path.basename(filename);
  const snapPath = path.join(SNAPSHOTS_DIR, safeFilename);

  if (!fs.existsSync(snapPath)) {
    return { success: false, message: "Berkas snapshot tidak ditemukan." };
  }

  try {
    const raw = fs.readFileSync(snapPath, "utf-8");
    const parsed = JSON.parse(raw) as CMSStoreData;

    // Validate before restoring
    if (!parsed.auth || !parsed.data) {
      return { success: false, message: "Snapshot rusak atau tidak valid." };
    }

    saveCMSStore(parsed, `Restored from ${safeFilename}`);
    return { success: true, message: `Snapshot ${safeFilename} berhasil dipulihkan.` };
  } catch {
    return { success: false, message: "Gagal memproses snapshot terpilih." };
  }
}

export function resetToDefaults(): { success: boolean; message: string } {
  try {
    const currentStore = getCMSStore();
    // Create a snapshot of current state before wiping
    saveCMSStore(currentStore, "Pre-Reset Baseline Snapshot");

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = hashPassword("zoraadmin", salt);

    const freshStore: CMSStoreData = {
      auth: {
        username: "zora",
        passwordHash,
        salt,
        sessions: [],
        updatedAt: new Date().toISOString(),
      },
      assets: {
        heroBg: "/bg.jpg",
        xRayPortrait: "/tp.png",
        cvPhoto: "/tp.png",
        accentColor: "#10b981",
      },
      data: JSON.parse(JSON.stringify(PORTFOLIO_DATA)),
    };

    saveCMSStore(freshStore, "Factory Reset Defaults");
    return { success: true, message: "Data CMS berhasil direset ke standar bawaan pabrik." };
  } catch {
    return { success: false, message: "Gagal melakukan reset sistem." };
  }
}

// -----------------------------------------------------------------
// AUTHENTICATION & BRUTE-FORCE DEFENSE ENGINE
// -----------------------------------------------------------------
export function checkRateLimit(key: string): { isLocked: boolean; remainingSeconds: number } {
  const entry = rateLimitMap.get(key);
  if (!entry) return { isLocked: false, remainingSeconds: 0 };

  const now = Date.now();
  if (entry.lockedUntil > now) {
    const remaining = Math.ceil((entry.lockedUntil - now) / 1000);
    return { isLocked: true, remainingSeconds: remaining };
  }

  // Clear stale lock
  if (now - entry.lastAttempt > 15 * 60 * 1000) {
    rateLimitMap.delete(key);
  }

  return { isLocked: false, remainingSeconds: 0 };
}

export function recordFailedAttempt(key: string): number {
  const now = Date.now();
  const entry = rateLimitMap.get(key) || { count: 0, lockedUntil: 0, lastAttempt: now };
  entry.count += 1;
  entry.lastAttempt = now;

  // If 5 or more failed attempts, lock for 10 minutes
  if (entry.count >= 5) {
    entry.lockedUntil = now + 10 * 60 * 1000;
  }

  rateLimitMap.set(key, entry);
  return entry.count;
}

export function clearRateLimit(key: string): void {
  rateLimitMap.delete(key);
}

export function verifyCredentials(
  username: string,
  pass: string,
  clientKey = "default"
): { success: boolean; token?: string; error?: string; remainingSeconds?: number } {
  const rateLimit = checkRateLimit(clientKey);
  if (rateLimit.isLocked) {
    return {
      success: false,
      error: `Akun terkunci sementara karena percobaan berulang. Coba lagi dalam ${rateLimit.remainingSeconds} detik.`,
      remainingSeconds: rateLimit.remainingSeconds,
    };
  }

  const store = getCMSStore();
  const cleanUser = username.trim();

  // Timing-safe comparison using fixed 32-byte sha256 digests to prevent buffer length mismatch crashes
  const userHashA = crypto.createHash("sha256").update(cleanUser).digest();
  const userHashB = crypto.createHash("sha256").update(store.auth.username).digest();
  const isUserMatch = crypto.timingSafeEqual(userHashA, userHashB);

  const computedHash = hashPassword(pass, store.auth.salt);
  const passHashA = crypto.createHash("sha256").update(computedHash).digest();
  const passHashB = crypto.createHash("sha256").update(store.auth.passwordHash).digest();
  const isPassMatch = crypto.timingSafeEqual(passHashA, passHashB);

  if (!isUserMatch || !isPassMatch) {
    const fails = recordFailedAttempt(clientKey);
    const attemptsLeft = Math.max(0, 5 - fails);
    return {
      success: false,
      error: attemptsLeft > 0
        ? `Kredensial root tidak valid. Sisa percobaan: ${attemptsLeft}`
        : "Batas percobaan terlampaui. Akun dikunci selama 10 menit demi keamanan sistem.",
    };
  }

  // Clear failures on success
  clearRateLimit(clientKey);

  const token = crypto.randomBytes(32).toString("hex");
  store.auth.sessions.push(token);

  if (store.auth.sessions.length > 15) {
    store.auth.sessions.shift();
  }

  saveCMSStore(store, "Session Authorized");
  return { success: true, token };
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const store = getCMSStore();
  return store.auth.sessions.includes(token);
}

export function revokeSessionToken(token: string | undefined): void {
  if (!token) return;
  const store = getCMSStore();
  store.auth.sessions = store.auth.sessions.filter((t) => t !== token);
  saveCMSStore(store, "Session Revoked");
}

export function updateCredentials(
  currentPass: string,
  newUsername: string,
  newPass: string
): { success: boolean; message: string } {
  const store = getCMSStore();
  const currentHash = hashPassword(currentPass, store.auth.salt);

  if (currentHash !== store.auth.passwordHash) {
    return { success: false, message: "Password saat ini tidak cocok." };
  }

  if (newPass.length < 6) {
    return { success: false, message: "Password baru minimal 6 karakter." };
  }

  const newSalt = crypto.randomBytes(16).toString("hex");
  const newPasswordHash = hashPassword(newPass, newSalt);

  store.auth.username = newUsername.trim() || store.auth.username;
  store.auth.salt = newSalt;
  store.auth.passwordHash = newPasswordHash;
  store.auth.updatedAt = new Date().toISOString();
  store.auth.sessions = []; // Revoke existing sessions

  saveCMSStore(store, "Credentials Rotated");
  return { success: true, message: "Kredensial root berhasil diperbarui secara aman." };
}

export function updateCMSPortfolioData(
  newData: PortfolioData
): { success: boolean; fixes: string[]; anomalies: string[] } {
  const report = validateAndRepairPortfolioData(newData);
  const store = getCMSStore();
  store.data = report.sanitizedData;

  const ok = saveCMSStore(store, "Portfolio Data Synchronized");
  return {
    success: ok,
    fixes: report.fixesApplied,
    anomalies: report.anomalies,
  };
}

export function updateCMSAssets(newAssets: Partial<CMSStoreData["assets"]>): boolean {
  const store = getCMSStore();
  store.assets = { ...store.assets, ...newAssets };
  return saveCMSStore(store, "Theme Assets Updated");
}

// -----------------------------------------------------------------
// SYSTEM DIAGNOSTICS & INTEGRITY AUDITOR
// -----------------------------------------------------------------
export function runSystemDiagnostics() {
  const store = getCMSStore();
  const report = validateAndRepairPortfolioData(store.data);
  const snapshots = listSnapshots();

  const publicDir = path.join(process.cwd(), "public");
  const heroBgExists = fs.existsSync(path.join(publicDir, "bg.jpg"));
  const tpPngExists = fs.existsSync(path.join(publicDir, "tp.png"));

  const mem = process.memoryUsage();

  return {
    timestamp: new Date().toISOString(),
    status: report.isValid && heroBgExists && tpPngExists ? "HEALTHY" : "DEGRADED",
    integrity: {
      jsonStoreExists: fs.existsSync(STORE_PATH),
      backupStoreExists: fs.existsSync(BACKUP_PATH),
      snapshotCount: snapshots.length,
      heroBgAsset: heroBgExists,
      xRayAsset: tpPngExists,
    },
    performance: {
      heapUsedMB: Math.round(mem.heapUsed / 1024 / 1024),
      rssMB: Math.round(mem.rss / 1024 / 1024),
      uptimeSeconds: Math.round(process.uptime()),
    },
    validation: {
      anomaliesFound: report.anomalies,
      autoRepairsAvailable: report.fixesApplied,
    },
    credentialsLastRotated: store.auth.updatedAt,
    activeSessionsCount: store.auth.sessions.length,
  };
}
