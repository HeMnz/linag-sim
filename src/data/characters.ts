import type React from "react";

export type Character = {
  id: string; name: string; role: string; element: React.ReactNode; elementIdx: number
  dmgPerHit: number; interval: number; buffAll: number; badgeColor: string
  avatarHex: string; projHex: string; desc: string
}

export const BOSS_MAX_HP = 340000
export const RAID_DURATION = 30
export const BASE_BOSS_VECTOR = [1.5, 0.5, 1]
export const CHARACTERS: Character[] = [
  {
    id: "angry_ben",
    name: "Angry Ben",
    role: "Main DPS",
    element: "Api",
    elementIdx: 0,
    dmgPerHit: 9000,
    interval: 2,
    buffAll: 0,
    badgeColor: "bg-orange-500/5 text-orange-600 border-orange-500/30",
    avatarHex: "#f97316",
    projHex: "#fb923c",
    desc: "Mengakibatkan 9.000 DMG Api setiap 2,0 detik.",
  },
  {
    id: "blix",
    name: "Blix",
    role: "Sub-DPS",
    element: "Es",
    elementIdx: 2,
    dmgPerHit: 5250,
    interval: 1.5,
    buffAll: 0,
    badgeColor: "bg-blue-500/5 text-blue-600 border-blue-500/30",
    avatarHex: "#22d3ee",
    projHex: "#22d3ee",
    desc: "Mengakibatkan 5.250 DMG Listrik setiap 1,5 detik.",
  },
  {
    id: "bob",
    name: "Bob",
    role: "Healer",
    element: "Air",
    elementIdx: 1,
    dmgPerHit: 1500,
    interval: 3,
    buffAll: 0,
    badgeColor: "bg-sky-500/5 text-sky-600 border-sky-500/30",
    avatarHex: "#2563eb",
    projHex: "#60a5fa",
    desc: "Mengakibatkan 1.500 DMG Air setiap 3,0 detik (fokus heal).",
  },
  {
    id: "friendly_ben",
    name: "Friendly Ben",
    role: "Buffer",
    element: "Api",
    elementIdx: 0,
    dmgPerHit: 10000,
    interval: 0.1,
    buffAll: 0.4,
    badgeColor: "bg-orange-500/5 text-orange-600 border-orange-500/30",
    avatarHex: "#f97316",
    projHex: "#fb923c",
    desc: "0 DMG, mengurangi resistensi semua elemen Boss (+0.4x).",
  },
];
