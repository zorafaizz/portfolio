"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import {
  CloseCrossIcon,
  VoxelClusterIcon,
  RuntimeDieIcon,
  ShieldLockIcon,
  DatabaseStackIcon,
  ConsolePromptIcon,
  VerifiedMarkIcon,
  SlidersGlyphIcon,
} from "@/components/icons/CustomIcons";

interface MinecraftSpecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MinecraftSpecModal({ isOpen, onClose }: MinecraftSpecModalProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"smp" | "vanilla" | "oneblock" | "jvm" | "plugins">("vanilla");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Minecraft Server Architecture Inspector"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col border border-[rgba(166,175,185,0.22)] bg-[#101114] shadow-2xl text-[#DEDDD5] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(166,175,185,0.16)] bg-[#16181D]">
          <div className="flex items-center space-x-3">
            <VoxelClusterIcon className="w-4 h-4 text-[#E04D55]" strokeWidth={1.5} />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-sm">{t.minecraftModal.title}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#C72E36]/15 text-[#E04D55] border border-[#C72E36]/35">
                  {t.minecraftModal.tpsBadge}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[#A6AFB9]">
                {t.minecraftModal.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t.minecraftModal.closeBtn}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center border border-[rgba(166,175,185,0.22)] hover:bg-[#DEDDD5] hover:text-[#101114] text-[#DEDDD5] transition-colors cursor-pointer"
          >
            <CloseCrossIcon className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[rgba(166,175,185,0.16)] bg-[#181A1F] px-6 overflow-x-auto text-xs font-mono">
          <button
            onClick={() => setActiveTab("vanilla")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
              activeTab === "vanilla"
                ? "border-[#C72E36] text-[#DEDDD5]"
                : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
            }`}
          >
            <RuntimeDieIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.minecraftModal.tabs.vanilla}</span>
          </button>
          <button
            onClick={() => setActiveTab("smp")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
              activeTab === "smp"
                ? "border-[#C72E36] text-[#DEDDD5]"
                : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
            }`}
          >
            <ShieldLockIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.minecraftModal.tabs.smp}</span>
          </button>
          <button
            onClick={() => setActiveTab("oneblock")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
              activeTab === "oneblock"
                ? "border-[#C72E36] text-[#DEDDD5]"
                : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
            }`}
          >
            <SlidersGlyphIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.minecraftModal.tabs.oneblock}</span>
          </button>
          <button
            onClick={() => setActiveTab("jvm")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
              activeTab === "jvm"
                ? "border-[#C72E36] text-[#DEDDD5]"
                : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
            }`}
          >
            <ConsolePromptIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.minecraftModal.tabs.jvm}</span>
          </button>
          <button
            onClick={() => setActiveTab("plugins")}
            className={`py-3 px-4 border-b-2 font-medium transition-colors whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
              activeTab === "plugins"
                ? "border-[#C72E36] text-[#DEDDD5]"
                : "border-transparent text-[#A6AFB9] hover:text-[#DEDDD5]"
            }`}
          >
            <DatabaseStackIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{t.minecraftModal.tabs.plugins}</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* TAB 1: VANILLA 20 TPS */}
          {activeTab === "vanilla" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 border border-[rgba(166,175,185,0.16)] bg-[#181A1F]">
                  <span className="text-[#A6AFB9] block">TICK FREQUENCY</span>
                  <span className="text-[#E04D55] font-semibold text-lg">20.00 TPS</span>
                  <span className="text-[#A6AFB9] text-[11px] block mt-1">MSPT: 14.2ms / 50.0ms</span>
                </div>
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/60">
                  <span className="text-zinc-500 block">FORK ENGINE</span>
                  <span className="text-zinc-100 font-semibold text-lg">Purpur / Folia</span>
                  <span className="text-zinc-400 text-[11px] block mt-1">Multi-Threaded Ticks</span>
                </div>
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/60">
                  <span className="text-zinc-500 block">CHUNK PIPELINE</span>
                  <span className="text-zinc-100 font-semibold text-lg">Async I/O</span>
                  <span className="text-zinc-400 text-[11px] block mt-1">Zero Main-Thread Block</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">
                  Penalaan Parameter Kritis (purpur.yml & paper-world-defaults.yml):
                </h4>
                <div className="rounded border border-white/[0.08] bg-zinc-950 p-4 font-mono text-xs text-zinc-300 overflow-x-auto space-y-1">
                  <p className="text-zinc-500"># purpur.yml & paper-world-defaults.yml optimizations</p>
                  <p><span className="text-[#DEDDD5]">entity-activation-range:</span></p>
                  <p>&nbsp;&nbsp;animals: 16</p>
                  <p>&nbsp;&nbsp;monsters: 24</p>
                  <p>&nbsp;&nbsp;misc: 4</p>
                  <p>&nbsp;&nbsp;water: 8</p>
                  <p>&nbsp;&nbsp;tick-inactive-villagers: false</p>
                  <p><span className="text-[#DEDDD5]">tick-rates:</span></p>
                  <p>&nbsp;&nbsp;sensor: 4</p>
                  <p>&nbsp;&nbsp;behavior: 4</p>
                  <p><span className="text-[#E04D55]">redstone-implementation:</span> ALTERNATE_CURRENT</p>
                  <p><span className="text-[#E04D55]">async-chunks:</span> true</p>
                  <p><span className="text-[#E04D55]">max-auto-save-chunks-per-tick:</span> 8</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#A6AFB9] leading-relaxed">
                <p className="flex items-start space-x-2">
                  <VerifiedMarkIcon className="w-4 h-4 text-[#E04D55] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    <strong>Alternate Current Redstone:</strong> Menggantikan algoritma redstone vanilla yang rekursif dengan komputasi diferensial linier, memangkas lag mesin redstone masif hingga 85%.
                  </span>
                </p>
                <p className="flex items-start space-x-2">
                  <VerifiedMarkIcon className="w-4 h-4 text-[#E04D55] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    <strong>Despawn Radius Dynamism:</strong> Pembatasan jarak despawn soft (30 blocks) dan hard (56 blocks) saat mob count melebihi ambang batas per-chunk.
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: SMP FULL CONFIG */}
          {activeTab === "smp" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">Arsitektur Modul SMP Skala Komunitas:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                    <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                      1. SISTEM EKONOMI TERPUSAT
                    </span>
                    <p className="text-xs text-[#A6AFB9] leading-relaxed">
                      Integrasi Vault dengan database MariaDB pool. Menyediakan pasar pemain dinamis (ChestShop / QuickShop-Hikari), lelang real-time, dan sistem pajak inflasi terkontrol untuk menjaga kestabilan mata uang game.
                    </p>
                  </div>
                  <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                    <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                      2. PROTEKSI KLAIM & PERANG WILAYAH
                    </span>
                    <p className="text-xs text-[#A6AFB9] leading-relaxed">
                      Konfigurasi Lands / Towny Advanced. Pemain dapat membentuk aliansi bangsa, menetapkan izin sub-area, serta mengaktifkan perang terstruktur dengan perlindungan penuh terhadap griefing di luar jam perang.
                    </p>
                  </div>
                  <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                    <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                      3. HEURISTIC ANTI-CHEAT (GRIMAC)
                    </span>
                    <p className="text-xs text-[#A6AFB9] leading-relaxed">
                      Implementasi Grim AntiCheat versi modern 100% prediksi paket pergerakan client di thread terpisah. Mendeteksi Killaura, Speed, Fly, dan BadPackets dengan nol false-positive pada koneksi latensi tinggi.
                    </p>
                  </div>
                  <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] space-y-2">
                    <span className="font-mono text-xs text-[#E04D55] font-semibold block">
                      4. DISCORDSRV TWO-WAY SYNC
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Jembatan webhook live antara in-game chat dan channel Discord. Sinkronisasi role donatur otomatis, audit log eksekusi komando moderator, dan verifikasi akun Minecraft ke ID Discord.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ONE-BLOCK PROGRESSION */}
          {activeTab === "oneblock" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-zinc-100 mb-2">Struktur Pipeline Fase Progresi Blok:</h4>
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 01: PLAINS & TEMPERATE BIOME</span>
                      <p className="text-[11px] text-zinc-500">Dirt, Oak Wood, Grass, Clay, Friendly Farm Spawners</p>
                    </div>
                    <span className="text-zinc-400">0 - 500 Blocks</span>
                  </div>
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 02: UNDERGROUND CAVERNS</span>
                      <p className="text-[11px] text-zinc-500">Cobblestone, Coal, Iron Ore, Copper, Cave Spiders</p>
                    </div>
                    <span className="text-zinc-400">501 - 1,500 Blocks</span>
                  </div>
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 03: DEEP SLATE & PRECIOUS GEMS</span>
                      <p className="text-[11px] text-zinc-500">Gold, Lapis, Redstone, Diamond Ores, Wardens</p>
                    </div>
                    <span className="text-zinc-400">1,501 - 3,500 Blocks</span>
                  </div>
                  <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-200 font-semibold">PHASE 04: NETHER HELLSCAPE & THE END</span>
                      <p className="text-[11px] text-zinc-500">Netherrack, Ancient Debris, End Stone, Shulkers, Elytra</p>
                    </div>
                    <span className="text-zinc-400">3,501 - 7,000+ Blocks</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] font-mono text-xs text-[#A6AFB9] space-y-1">
                <span className="text-[#E04D55] block mb-1">DeluxeMenus Custom GUI Interaction:</span>
                <p>• Modular dynamic menus for island upgrades, size expansion, and minion automation.</p>
                <p>• Conditional requirement checks: [has_permission], [balance &gt; 50000], [blocks_mined &gt; 1000].</p>
              </div>
            </div>
          )}

          {/* TAB 4: JVM AIKAR FLAGS */}
          {activeTab === "jvm" && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-[#DEDDD5] mb-2">Java 21 LTS High-Performance JVM Launch String:</h4>
                <div className="p-4 border border-[rgba(166,175,185,0.16)] bg-[#16181D] font-mono text-xs text-[#E04D55] break-all leading-relaxed">
                  java -Xms12G -Xmx12G -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 -Dusing.aikars.flags=https://mcflags.emc.gs -Daikars.new.flags=true -jar purpur.jar --nogui
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40">
                  <span className="text-zinc-200 font-semibold block">-XX:+AlwaysPreTouch</span>
                  <p className="text-zinc-500 mt-1">Mengalokasikan seluruh RAM ke memori fisik sebelum server boot, mencegah lag spike alokasi paging Linux saat pemain baru login bersamaan.</p>
                </div>
                <div className="p-3 rounded border border-white/[0.08] bg-zinc-900/40">
                  <span className="text-zinc-200 font-semibold block">-XX:InitiatingHeapOccupancyPercent=15</span>
                  <p className="text-zinc-500 mt-1">Memulai siklus Garbage Collection lebih awal sebelum heap terisi penuh, memastikan GC pause time selalu di bawah 8ms.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PLUGIN HIERARCHY */}
          {activeTab === "plugins" && (
            <div className="space-y-4">
              <h4 className="font-semibold text-zinc-100">Matriks Dependensi & Hierarki Plugin Inti:</h4>
              <div className="border border-white/[0.08] rounded-lg overflow-hidden font-mono text-xs">
                <table className="w-full text-left">
                  <thead className="bg-zinc-900/80 text-zinc-400 border-b border-white/[0.08]">
                    <tr>
                      <th className="p-3">Plugin</th>
                      <th className="p-3">Peran Arsitektur</th>
                      <th className="p-3">Tipe Storage</th>
                      <th className="p-3">Tuning Khusus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-zinc-300">
                    <tr>
                      <td className="p-3 text-[#E04D55] font-semibold">LuckPerms</td>
                      <td className="p-3">Permission Matrix & Role Inheritance</td>
                      <td className="p-3">MariaDB / Redis Sync</td>
                      <td className="p-3">Contextual world & server scopes</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-[#E04D55] font-semibold">Vault</td>
                      <td className="p-3">Central Economy Hooking API</td>
                      <td className="p-3">Memory Cache</td>
                      <td className="p-3">Thread-safe balance reads</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-[#E04D55] font-semibold">WorldGuard</td>
                      <td className="p-3">Flag Isolation & Territory Protection</td>
                      <td className="p-3">SQLite Local</td>
                      <td className="p-3">PVP/Build/Explosion event filters</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-[#E04D55] font-semibold">DeluxeMenus</td>
                      <td className="p-3">Interactive GUI & Shop Engine</td>
                      <td className="p-3">YAML Configs</td>
                      <td className="p-3">Asynchronous click handling</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-[#E04D55] font-semibold">GrimAC</td>
                      <td className="p-3">Movement Packet Simulation Anti-Cheat</td>
                      <td className="p-3">In-Memory Async</td>
                      <td className="p-3">Sub-tick precision verification</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[rgba(166,175,185,0.16)] bg-[#16181D] flex items-center justify-between text-xs font-mono text-[#A6AFB9]">
          <span>{t.minecraftModal.statusFooter}</span>
          <button
            onClick={onClose}
            className="min-h-[40px] px-4 py-1.5 border border-[rgba(166,175,185,0.28)] bg-[#26282D] hover:bg-[#DEDDD5] hover:text-[#101114] text-[#DEDDD5] font-medium transition-colors cursor-pointer"
          >
            {t.minecraftModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
