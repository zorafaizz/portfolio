import fs from "fs";
import path from "path";
import crypto from "crypto";
import { PORTFOLIO_DATA, PortfolioData } from "./portfolio-data";

export interface CMSStoreData {
  auth: {
    username: string;
    passwordHash: string;
    salt: string;
    sessions: string[];
  };
  assets: {
    heroBg: string;
    xRayPortrait: string;
    cvPhoto: string;
    accentColor: string;
  };
  data: PortfolioData;
}

const DATA_DIR = path.join(process.cwd(), "src", "data");
const STORE_PATH = path.join(DATA_DIR, "cms-store.json");

function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
}

function initializeStore(): CMSStoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const salt = crypto.randomBytes(16).toString("hex");
  // Default credentials: faiz / tkj-root-2026
  const passwordHash = hashPassword("tkj-root-2026", salt);

  const initialData: CMSStoreData = {
    auth: {
      username: "faiz",
      passwordHash,
      salt,
      sessions: [],
    },
    assets: {
      heroBg: "/bg.jpg",
      xRayPortrait: "/tp.png",
      cvPhoto: "/tp.png",
      accentColor: "#10b981",
    },
    data: PORTFOLIO_DATA,
  };

  fs.writeFileSync(STORE_PATH, JSON.stringify(initialData, null, 2), "utf-8");
  return initialData;
}

export function getCMSStore(): CMSStoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return initializeStore();
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    return JSON.parse(raw) as CMSStoreData;
  } catch {
    return initializeStore();
  }
}

export function saveCMSStore(store: CMSStoreData): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export function verifyCredentials(username: string, password: string): { success: boolean; token?: string } {
  const store = getCMSStore();
  if (username !== store.auth.username) {
    return { success: false };
  }

  const computedHash = hashPassword(password, store.auth.salt);
  if (computedHash !== store.auth.passwordHash) {
    return { success: false };
  }

  const token = crypto.randomBytes(32).toString("hex");
  store.auth.sessions.push(token);

  // Keep last 10 sessions
  if (store.auth.sessions.length > 10) {
    store.auth.sessions.shift();
  }

  saveCMSStore(store);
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
  saveCMSStore(store);
}

export function updateCredentials(
  currentPass: string,
  newUsername: string,
  newPass: string
): { success: boolean; message: string } {
  const store = getCMSStore();
  const currentHash = hashPassword(currentPass, store.auth.salt);

  if (currentHash !== store.auth.passwordHash) {
    return { success: false, message: "Password saat ini salah." };
  }

  const newSalt = crypto.randomBytes(16).toString("hex");
  const newPasswordHash = hashPassword(newPass, newSalt);

  store.auth.username = newUsername.trim() || store.auth.username;
  store.auth.salt = newSalt;
  store.auth.passwordHash = newPasswordHash;
  store.auth.sessions = []; // Revoke all existing sessions

  saveCMSStore(store);
  return { success: true, message: "Kredensial berhasil diperbarui." };
}

export function updateCMSPortfolioData(newData: PortfolioData): boolean {
  const store = getCMSStore();
  store.data = newData;
  return saveCMSStore(store);
}

export function updateCMSAssets(newAssets: Partial<CMSStoreData["assets"]>): boolean {
  const store = getCMSStore();
  store.assets = { ...store.assets, ...newAssets };
  return saveCMSStore(store);
}
