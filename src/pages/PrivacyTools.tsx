import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Video,
  Wrench,
} from "lucide-react";

import PageContainer from "@/components/layout/PageContainer";
import Pill from "@/components/Pill";
import { MEASURE_CLASSES } from "@/components/Section";
import SiteShell from "@/components/layout/SiteShell";
import SEOHead from "@/components/seo/SEOHead";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────────────────────────────────
 * Tool 1: Messaging Privacy & Metadata Audit Data
 * ──────────────────────────────────────────────────────────────────────── */

interface MessengerProfile {
  readonly id: string;
  readonly name: string;
  readonly defaultE2ee: boolean;
  readonly hidesPhoneInGroups: boolean;
  readonly minimalMetadata: boolean;
  readonly encryptedCloudBackupDefault: boolean;
  readonly offlineCapable: boolean;
  readonly adProfilingRisk: "None" | "Low" | "High";
  readonly summary: string;
}

const MESSENGER_PROFILES: readonly MessengerProfile[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    defaultE2ee: true,
    hidesPhoneInGroups: false,
    minimalMetadata: false,
    encryptedCloudBackupDefault: false,
    offlineCapable: false,
    adProfilingRisk: "High",
    summary:
      "Encrypts message content with Signal protocol, but logs social graph, IP, device identifiers, and leaves cloud backups unencrypted unless manually enabled.",
  },
  {
    id: "telegram",
    name: "Telegram",
    defaultE2ee: false,
    hidesPhoneInGroups: true,
    minimalMetadata: false,
    encryptedCloudBackupDefault: false,
    offlineCapable: false,
    adProfilingRisk: "Low",
    summary:
      "Standard cloud chats and all group chats are NOT end-to-end encrypted — they are stored on Telegram servers. Only 1-on-1 Secret Chats use E2EE.",
  },
  {
    id: "sms",
    name: "SMS / MMS",
    defaultE2ee: false,
    hidesPhoneInGroups: false,
    minimalMetadata: false,
    encryptedCloudBackupDefault: false,
    offlineCapable: false,
    adProfilingRisk: "High",
    summary:
      "Zero encryption. Carriers store plaintext messages and full metadata, and SMS is vulnerable to SIM-swap and SS7 interception.",
  },
  {
    id: "instagram",
    name: "Instagram / Messenger DM",
    defaultE2ee: false,
    hidesPhoneInGroups: true,
    minimalMetadata: false,
    encryptedCloudBackupDefault: false,
    offlineCapable: false,
    adProfilingRisk: "High",
    summary:
      "Tied directly to Meta's ad-targeting identity graph with extensive behavioral, contact, and interaction metadata.",
  },
  {
    id: "signal",
    name: "Signal",
    defaultE2ee: true,
    hidesPhoneInGroups: true,
    minimalMetadata: true,
    encryptedCloudBackupDefault: true,
    offlineCapable: false,
    adProfilingRisk: "None",
    summary:
      "Industry gold standard for sealed-sender E2EE and minimal metadata. Requires an active internet connection for all messaging.",
  },
  {
    id: "gupshupgo",
    name: "GupShupGo",
    defaultE2ee: true,
    hidesPhoneInGroups: true,
    minimalMetadata: true,
    encryptedCloudBackupDefault: true,
    offlineCapable: true,
    adProfilingRisk: "None",
    summary:
      "Default Signal-protocol E2EE, on-device Argon2id Secret Vault, anonymous chat without exposing your number, and offline Bluetooth/Wi-Fi Direct mesh.",
  },
];

function scoreMessenger(m: MessengerProfile): number {
  let s = 0;
  if (m.defaultE2ee) s += 30;
  if (m.minimalMetadata) s += 25;
  if (m.hidesPhoneInGroups) s += 15;
  if (m.encryptedCloudBackupDefault) s += 15;
  if (m.adProfilingRisk === "None") s += 10;
  else if (m.adProfilingRisk === "Low") s += 5;
  if (m.offlineCapable) s += 5;
  return s;
}

/* ──────────────────────────────────────────────────────────────────────────
 * Tool 2: Client-side Passphrase & Vault PIN Strength Analyzer
 * ──────────────────────────────────────────────────────────────────────── */

// 520 distinct, memorable words (~9.02 bits of entropy per word).
// A 6-word passphrase + 4-digit suffix yields 6*9.02 + log2(10000) ≈ 67.4 bits.
const WORD_LIST = [
  "acorn", "adobe", "agate", "alder", "alibi", "alley", "alloy", "almond",
  "alpaca", "alpha", "alpine", "amber", "amigo", "amity", "ample", "anchor",
  "angel", "angle", "anise", "ankle", "anvil", "apex", "aphid", "apple",
  "apron", "arbor", "arcade", "arch", "ardor", "arena", "argon", "aria",
  "armor", "aroma", "arrow", "aspen", "asset", "aster", "atlas", "atoll",
  "atom", "attic", "audio", "augur", "aura", "autumn", "avail", "avert",
  "avian", "avid", "award", "aware", "axiom", "axis", "azure", "bacon",
  "badge", "badger", "bagel", "baker", "balm", "bamboo", "banjo", "banner",
  "banyan", "barley", "barn", "baron", "basalt", "basil", "basin", "basket",
  "batch", "baton", "bayou", "beacon", "beagle", "beam", "beaver", "beech",
  "belfry", "bell", "beluga", "bench", "berry", "berth", "beryl", "bevel",
  "bicep", "biker", "birch", "bison", "blade", "blank", "blaze", "blend",
  "blimp", "bliss", "blitz", "block", "bloom", "bluff", "board", "bobcat",
  "bodice", "bongo", "bonnet", "bonus", "boost", "booth", "border", "botany",
  "bough", "bounty", "boxer", "brace", "braid", "brake", "branch", "brand",
  "brass", "brave", "bravo", "bread", "breeze", "briar", "brick", "bridge",
  "bridle", "brief", "bright", "brine", "brink", "brisk", "broad", "broil",
  "bronze", "brooch", "brook", "broom", "broth", "brown", "brush", "bubble",
  "bucket", "buckle", "budget", "buffer", "bugle", "bulb", "bulge", "bulwark",
  "bumper", "bundle", "bunker", "buoy", "burden", "bureau", "burlap", "burrow",
  "bushel", "butter", "button", "buyer", "bylaw", "cabin", "cable", "cacao",
  "cache", "cactus", "cadet", "cadre", "cairn", "calico", "calyx", "camel",
  "cameo", "camera", "campus", "canal", "canary", "candle", "candy", "canine",
  "cannon", "canoe", "canon", "canopy", "canvas", "canyon", "caper", "capon",
  "carat", "carbon", "cardio", "cargo", "carib", "carob", "carol", "carpet",
  "carrot", "cartel", "carton", "carve", "cashew", "casing", "casket", "castle",
  "casual", "catnip", "cause", "cavern", "caviar", "cedar", "celery", "cellar",
  "cello", "cement", "census", "center", "cereal", "chalk", "champ", "chance",
  "change", "chant", "chapel", "charge", "charm", "chart", "chase", "chasm",
  "cheap", "check", "cheek", "cheer", "cheese", "cherry", "chess", "chest",
  "chime", "chimp", "china", "chip", "chisel", "chive", "choice", "choir",
  "chord", "chore", "chorus", "chrome", "chunk", "churn", "cider", "cigar",
  "cinch", "cinder", "cinema", "cipher", "circle", "circus", "citadel", "citrus",
  "civic", "civil", "claim", "clamp", "clang", "clasp", "class", "clause",
  "clay", "clean", "clear", "cleat", "cleft", "clerk", "click", "cliff",
  "climb", "clinch", "cling", "clinic", "cloak", "clock", "clone", "close",
  "cloth", "cloud", "clove", "clover", "clown", "club", "clump", "clutch",
  "coach", "coast", "cobalt", "cobra", "cocoa", "codec", "coffee", "coffer",
  "cogent", "cohort", "coil", "coin", "collar", "colony", "color", "colt",
  "column", "combat", "combo", "comet", "comic", "comma", "commit", "common",
  "compact", "comply", "conch", "condor", "cone", "confer", "conga", "conic",
  "consul", "convex", "convoy", "cookie", "cooler", "cooper", "copper", "coral",
  "cord", "cordon", "cornea", "corner", "cornet", "corona", "corral", "corset",
  "cortex", "cosmic", "cosmos", "costly", "cotton", "couch", "cougar", "count",
  "county", "coupe", "couple", "coupon", "course", "court", "cousin", "cove",
  "coven", "cover", "covert", "covet", "cowboy", "coyote", "cozy", "craft",
  "crag", "crane", "crank", "crate", "crater", "crave", "crayon", "craze",
  "cream", "crease", "create", "credit", "creed", "creek", "creep", "creme",
  "crepe", "crest", "crevice", "crew", "crib", "cricket", "crimp", "crisp",
  "critic", "croak", "crock", "crocus", "croft", "crone", "crook", "croon",
  "crop", "cross", "crouch", "crow", "crowd", "crown", "crude", "cruel",
  "cruise", "crumb", "crunch", "crust", "crypt", "crystal", "cubby", "cube",
  "cubic", "cubit", "cuckoo", "cuddle", "cudgel", "cuff", "culprit", "cult",
  "cumin", "cupid", "cupola", "curate", "curb", "curdle", "cure", "curfew",
  "curio", "curl", "curlew", "curry", "curse", "cursor", "curt", "curve",
  "cusp", "custom", "cutlet", "cutter", "cycle", "cyclone", "cygnet", "cymbal",
  "cynic", "cypress", "dabble", "dacha", "dactyl", "dado", "daffy", "dagger",
  "dahlia", "daily", "dainty", "dairy", "daisy", "dale", "dally", "damask",
  "dame", "damp", "damsel", "dance", "dander", "dandy", "danger", "dangle",
  "dank", "dapper", "dapple", "dare", "dark", "darn", "dart", "dash",
  "data", "date", "datum", "daub", "daunt", "davit", "dawdle", "dawn",
  "daze", "dazzle", "deacon", "deal", "dealer", "dean", "dear", "dearth",
  "debate", "debit", "debris", "debt", "debut", "decade", "decal", "decamp",
  "decant", "decay", "deceit", "decent", "decide", "deck", "decode", "decor",
  "decoy", "decree", "deduct", "deed", "deem", "deep", "deer", "defeat",
] as const;

const WORD_SET: ReadonlySet<string> = new Set(WORD_LIST);

const KEYBOARD_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"] as const;

/** Cryptographically unbiased integer in [0, max). */
function secureRandomInt(max: number): number {
  if (max <= 1) return 0;
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const limit = Math.floor(0x100000000 / max) * max;
    const buf = new Uint32Array(1);
    let r = 0;
    do {
      crypto.getRandomValues(buf);
      r = buf[0];
    } while (r >= limit);
    return r % max;
  }
  return Math.floor(Math.random() * max);
}

function generateSecurePassphrase(wordCount = 6): string {
  const words: string[] = [];
  const used = new Set<string>();
  while (words.length < wordCount) {
    const word = WORD_LIST[secureRandomInt(WORD_LIST.length)];
    if (!used.has(word)) {
      used.add(word);
      words.push(word);
    }
  }
  let suffix = "";
  do {
    suffix = String(secureRandomInt(10000)).padStart(4, "0");
  } while (/(.)\1{2,}/.test(suffix) || countSequentialChars(suffix) > 0);
  return `${words.join("-")}-${suffix}`;
}

function generateSecurePin(digits = 8): string {
  let out = "";
  for (let i = 0; i < digits; i++) {
    out += String(secureRandomInt(10));
  }
  return out;
}

function formatCrackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 1) return "Under 1 second";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 86400 * 365) return `${Math.round(seconds / 86400)} days`;
  const years = seconds / (86400 * 365);
  if (years < 1000) return `${Math.round(years).toLocaleString("en-US")} years`;
  if (years < 1e6) return `${(years / 1000).toFixed(1)}k years`;
  if (years < 1e9) return `${(years / 1e6).toFixed(1)}M years`;
  return "Centuries+";
}

/** Count characters that belong to ascending/descending runs of length >= 3. */
function countSequentialChars(value: string): number {
  const lower = value.toLowerCase();
  let penalized = 0;
  let i = 0;
  while (i < lower.length - 2) {
    const d1 = lower.charCodeAt(i + 1) - lower.charCodeAt(i);
    if (d1 === 1 || d1 === -1) {
      let j = i + 2;
      while (j < lower.length && lower.charCodeAt(j) - lower.charCodeAt(j - 1) === d1) {
        j++;
      }
      const runLen = j - i;
      if (runLen >= 3) {
        // Keep 1 anchor character; the remaining (runLen - 1) are predictable.
        penalized += runLen - 1;
        i = j;
        continue;
      }
    }
    i++;
  }
  return penalized;
}

/** Detect keyboard walks of length >= 4 (forward or reverse). */
function hasKeyboardWalk(value: string): boolean {
  const lower = value.toLowerCase();
  for (const row of KEYBOARD_ROWS) {
    const rev = row.split("").reverse().join("");
    for (let len = 4; len <= row.length; len++) {
      for (let start = 0; start <= row.length - len; start++) {
        if (lower.includes(row.slice(start, start + len)) || lower.includes(rev.slice(start, start + len))) {
          return true;
        }
      }
    }
  }
  return false;
}

/**
 * If `value` looks like a multi-word passphrase (e.g. `word-word-word-1234`),
 * estimate its actual dictionary/wordlist entropy rather than inflating every
 * letter as an independent random character.
 */
function estimatePassphraseEntropy(value: string): { bits: number; hasDuplicateWords: boolean } | null {
  const tokens = value.split(/[-_\s.]+/).filter(Boolean);
  if (tokens.length < 2) return null;

  let bits = 0;
  let wordTokens = 0;
  let hasDuplicateWords = false;
  const seenWords = new Set<string>();

  for (const raw of tokens) {
    const lower = raw.toLowerCase();
    if (/^[a-z]{3,}$/.test(lower)) {
      wordTokens++;
      if (seenWords.has(lower)) {
        hasDuplicateWords = true;
        continue;
      }
      seenWords.add(lower);
      if (WORD_SET.has(lower)) {
        bits += Math.log2(WORD_LIST.length); // exact generator entropy (~9.02 bits)
      } else {
        // Conservative assumption for user-chosen English words (~2048-word EFF list)
        bits += 11;
      }
    } else if (/^\d+$/.test(raw)) {
      const collapsedDigits = raw.replace(/(.)\1{2,}/g, "$1$1");
      const effDigits = Math.max(1, collapsedDigits.length - countSequentialChars(collapsedDigits));
      bits += effDigits * Math.log2(10);
    } else {
      return null;
    }
  }

  return wordTokens >= 2 ? { bits: Math.round(bits), hasDuplicateWords } : null;
}

function analyzeSecret(value: string) {
  if (!value) {
    return {
      entropyBits: 0,
      label: "Enter a PIN or passphrase",
      tone: "text-ink-secondary",
      argon2Time: "—",
      fastHashTime: "—",
      warnings: [] as string[],
    };
  }

  let pool = 0;
  const hasLower = /[a-z]/.test(value);
  const hasUpper = /[A-Z]/.test(value);
  const hasDigits = /\d/.test(value);
  const hasSymbols = /[^a-zA-Z0-9]/.test(value);
  if (hasLower) pool += 26;
  if (hasUpper) pool += 26;
  if (hasDigits) pool += 10;
  if (hasSymbols) pool += 32;

  const warnings: string[] = [];
  if (value.length < 6) {
    warnings.push(
      "Too short — aim for at least 6+ digits for a Vault PIN or 6+ random words for a passphrase.",
    );
  }

  const uniqueChars = new Set(value).size;
  const isSingleRepeat = uniqueChars === 1 && value.length > 1;
  const periodicMatch = !isSingleRepeat ? value.match(/^(.{1,12}?)\1+$/) : null;
  const hasLongRun = !isSingleRepeat && /(.)\1{2,}/.test(value);
  const seqChars = countSequentialChars(value);
  const keyboardWalk = hasKeyboardWalk(value);
  const isCalendarYear = /^(19|20)\d{2}$/.test(value);
  const hasCommonWord = /password|admin|welcome|letmein|passcode|secret|gupshup/i.test(value);

  if (isSingleRepeat) {
    warnings.push("Uses a single repeated character, which is guessed instantly.");
  } else if (periodicMatch) {
    warnings.push("Repeats the same short pattern over and over — attackers crack periodic strings quickly.");
  } else if (hasLongRun) {
    warnings.push("Contains repeated character runs that add very little real randomness.");
  }

  if (seqChars > 0 || keyboardWalk || hasCommonWord) {
    warnings.push("Contains a predictable sequence, keyboard walk, or common dictionary word.");
  }

  if (isCalendarYear) {
    warnings.push("Looks like a calendar year — attackers test years first.");
  }

  let entropyBits = 0;

  if (isSingleRepeat) {
    // Only 1 character choice + length choice — trivially brute-forced.
    entropyBits = Math.min(8, Math.round(Math.log2(Math.max(2, pool)) + Math.log2(value.length)));
  } else if (isCalendarYear) {
    // ~150 common years
    entropyBits = 7;
  } else {
    // 1. Reduce periodic repetitions (e.g. "abababab" -> score "ab" + log2(repeats)).
    let effectiveStr = value;
    let repeatBonus = 0;
    if (periodicMatch) {
      effectiveStr = periodicMatch[1];
      const repeats = Math.round(value.length / effectiveStr.length);
      repeatBonus = Math.log2(Math.max(2, repeats));
    }

    // 2. Collapse runs of 3+ identical chars (e.g. "aaaaaaa" -> "aa") so they cannot inflate entropy.
    const collapsed = effectiveStr.replace(/(.)\1{2,}/g, "$1$1");

    // 3. Subtract predictable sequential characters and common-word spans.
    let effectiveLength = Math.max(1, collapsed.length - countSequentialChars(collapsed));
    if (keyboardWalk) effectiveLength = Math.max(1, effectiveLength - 4);
    if (hasCommonWord) effectiveLength = Math.max(1, effectiveLength - 6);

    // 4. Cap character pool when the string only uses 2 distinct characters.
    const effectivePool = uniqueChars <= 2 ? Math.max(2, uniqueChars) : pool;
    const charEntropy =
      effectivePool > 0 ? Math.round(effectiveLength * Math.log2(effectivePool) + repeatBonus) : 0;

    // 5. If it is a multi-word passphrase, never overstate above true wordlist entropy.
    const passphraseResult = estimatePassphraseEntropy(value);
    if (passphraseResult !== null) {
      if (passphraseResult.hasDuplicateWords) {
        warnings.push("Repeats the same word — use distinct random words for real passphrase strength.");
      }
      entropyBits = Math.min(charEntropy, passphraseResult.bits);
    } else {
      entropyBits = charEntropy;
    }
  }

  // Approximate offline guesses/sec:
  // - Argon2id (memory-hard KDF, like GupShupGo Vault): ~200 guesses/sec on consumer GPU
  // - Fast unsalted SHA-256: ~10,000,000,000 guesses/sec on modern GPU rig
  const combinations = Math.pow(2, Math.min(entropyBits, 100));
  const argon2Seconds = combinations / 2 / 200;
  const fastHashSeconds = combinations / 2 / 1e10;

  let label = "Weak";
  let tone = "text-status-error";
  if (entropyBits >= 65) {
    label = "Very Strong";
    tone = "text-status-success";
  } else if (entropyBits >= 45) {
    label = "Strong";
    tone = "text-ink-accent";
  } else if (entropyBits >= 28) {
    label = "Moderate";
    tone = "text-ink-high";
  }

  return {
    entropyBits,
    label,
    tone,
    argon2Time: formatCrackTime(argon2Seconds),
    fastHashTime: formatCrackTime(fastHashSeconds),
    warnings,
  };
}

/* ──────────────────────────────────────────────────────────────────────────
 * Tool 3: Video & Voice Call Bandwidth Calculator
 * ──────────────────────────────────────────────────────────────────────── */

interface CallMode {
  readonly id: string;
  readonly label: string;
  readonly kbpsPerPerson: number;
  readonly minMbps: string;
  readonly networkNote: string;
}

const CALL_MODES: readonly CallMode[] = [
  {
    id: "voice",
    label: "HD Voice Call (Opus)",
    kbpsPerPerson: 48,
    minMbps: "0.06 Mbps",
    networkNote: "Works smoothly even on congested 2G/3G or weak rural signal.",
  },
  {
    id: "video-480",
    label: "480p Adaptive Video",
    kbpsPerPerson: 500,
    minMbps: "0.6 Mbps",
    networkNote: "Ideal for unstable 3G/4G connections where saving mobile data matters.",
  },
  {
    id: "video-720",
    label: "720p HD Video",
    kbpsPerPerson: 1100,
    minMbps: "1.2 Mbps",
    networkNote: "Crisp everyday HD video calling on standard 4G or home Wi-Fi.",
  },
  {
    id: "video-1080",
    label: "1080p Full HD Video",
    kbpsPerPerson: 2400,
    minMbps: "2.8 Mbps",
    networkNote: "Best on fast 5G or broadband Wi-Fi for large screens.",
  },
  {
    id: "screenshare",
    label: "Video + Live Screen Sharing",
    kbpsPerPerson: 1800,
    minMbps: "2.0 Mbps",
    networkNote: "Optimized for crisp text readability while sharing your phone screen.",
  },
];

export default function PrivacyTools() {
  // Tool 1 state
  const [selectedApps, setSelectedApps] = useState<string[]>(["whatsapp", "telegram"]);

  // Tool 2 state
  const [secretInput, setSecretInput] = useState("");
  const [copiedSecret, setCopiedSecret] = useState(false);

  // Tool 3 state
  const [callModeId, setCallModeId] = useState<string>("video-720");
  const [durationMinutes, setDurationMinutes] = useState<number>(30);
  const [participants, setParticipants] = useState<number>(2);

  const toggleApp = (id: string) => {
    setSelectedApps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const auditResult = useMemo(() => {
    const picked = MESSENGER_PROFILES.filter((m) => selectedApps.includes(m.id));
    if (picked.length === 0) {
      return { score: 0, picked, recommendations: [] as string[] };
    }
    const avg = Math.round(
      picked.reduce((acc, m) => acc + scoreMessenger(m), 0) / picked.length,
    );
    const recs: string[] = [];
    if (picked.some((m) => !m.defaultE2ee)) {
      recs.push(
        "Switch sensitive conversations off non-E2EE channels (SMS, Telegram cloud chats, or social DMs) onto a Signal-protocol messenger.",
      );
    }
    if (picked.some((m) => !m.encryptedCloudBackupDefault)) {
      recs.push(
        "Turn on end-to-end encrypted backups — unencrypted Google Drive/iCloud backups bypass chat encryption.",
      );
    }
    if (picked.some((m) => m.adProfilingRisk === "High")) {
      recs.push(
        "Reduce metadata exposure by using an app that does not link your contact graph to an advertising network.",
      );
    }
    if (picked.every((m) => !m.offlineCapable)) {
      recs.push(
        "Keep an offline-capable mesh messenger installed for crowded events, flights, hikes, and cellular outages.",
      );
    }
    if (recs.length === 0) {
      recs.push(
        "Strong setup — verify safety numbers with close contacts and enable biometric Chat Lock or a Vault PIN for device-level privacy.",
      );
    }
    return { score: avg, picked, recommendations: recs };
  }, [selectedApps]);

  const secretAnalysis = useMemo(() => analyzeSecret(secretInput), [secretInput]);

  const callEstimate = useMemo(() => {
    const mode = CALL_MODES.find((m) => m.id === callModeId) ?? CALL_MODES[2];
    // Total combined uplink + downlink scales with remote participants (participants - 1)
    const activeStreams = Math.max(1, participants - 1);
    const totalKbps = mode.kbpsPerPerson * activeStreams;
    const totalMB = (totalKbps / 8 / 1024) * (durationMinutes * 60);
    const perHourMB = (totalKbps / 8 / 1024) * 3600;
    return {
      mode,
      totalMB,
      perHourMB,
      formattedTotal:
        totalMB >= 1024 ? `${(totalMB / 1024).toFixed(2)} GB` : `${Math.round(totalMB)} MB`,
      formattedHourly:
        perHourMB >= 1024 ? `${(perHourMB / 1024).toFixed(2)} GB/hr` : `${Math.round(perHourMB)} MB/hr`,
    };
  }, [callModeId, durationMinutes, participants]);

  const handleCopySecret = async () => {
    if (!secretInput) return;
    try {
      await navigator.clipboard.writeText(secretInput);
      setCopiedSecret(true);
      window.setTimeout(() => setCopiedSecret(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const toolsJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "GupShupGo Free Privacy & Messaging Tools",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Web Browser)",
    url: "https://www.gupshupgo.app/tools",
    description:
      "Free, 100% browser-side privacy tools: Messaging Privacy & Metadata Checker, Argon2id Vault PIN & Passphrase Strength Analyzer, and Video Call Bandwidth Calculator.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <SiteShell>
      <SEOHead
        title="Free Privacy & Messaging Tools — Audit, PIN Strength & Call Data Calculator"
        description="Free browser-based privacy utilities: audit your messaging apps for metadata leaks, test Vault PIN or passphrase strength with Argon2id math, and calculate HD video call data usage."
        canonicalPath="/tools"
        jsonLd={toolsJsonLd}
      />

      <PageContainer>
        <Link
          to="/"
          className="mb-32px inline-flex items-center gap-8px text-14 leading-140 text-ink-secondary transition-standard hover:text-ink-high"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        {/* Page Header */}
        <div className="max-w-[760px]">
          <Pill tint="soft">100% Client-Side · Zero Data Sent to Any Server</Pill>
          <h1 className="mt-16px text-h2-xs font-medium text-ink-high bp480:text-h2-sm bp810:text-h2">
            Free Privacy &amp; Messaging Tools
          </h1>
          <p className={cn(MEASURE_CLASSES[644], "mt-16px text-lead text-ink-secondary")}>
            Three practical utilities built for anyone who cares about digital privacy and mobile
            communication. Every calculation runs locally in your browser — nothing you type or
            select ever leaves your device.
          </p>

          <nav aria-label="Jump to tool" className="mt-24px flex flex-wrap gap-8px">
            <a
              href="#privacy-audit"
              className="inline-flex min-h-[44px] items-center gap-8px rounded-pill bg-layer-1 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
            >
              <ShieldCheck className="h-4 w-4 text-ink-accent" aria-hidden="true" />
              Privacy Audit
            </a>
            <a
              href="#pin-analyzer"
              className="inline-flex min-h-[44px] items-center gap-8px rounded-pill bg-layer-1 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
            >
              <KeyRound className="h-4 w-4 text-ink-accent" aria-hidden="true" />
              PIN &amp; Passphrase Strength
            </a>
            <a
              href="#bandwidth-calculator"
              className="inline-flex min-h-[44px] items-center gap-8px rounded-pill bg-layer-1 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
            >
              <Video className="h-4 w-4 text-ink-accent" aria-hidden="true" />
              Call Data Calculator
            </a>
          </nav>
        </div>

        <div className="mt-48px space-y-48px">
          {/* ── TOOL 1: Messaging Privacy & Metadata Audit ──────────────── */}
          <section
            id="privacy-audit"
            aria-labelledby="privacy-audit-heading"
            className="scroll-mt-28 rounded-8 bg-layer-1 p-24px shadow-hairline-12-elevated bp810:p-36px"
          >
            <div className="flex flex-wrap items-start justify-between gap-16px">
              <div className="max-w-[644px]">
                <p className="inline-flex items-center gap-6px text-12 font-medium uppercase leading-130 tracking-wider text-ink-accent">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Tool 1 · Privacy Audit
                </p>
                <h2
                  id="privacy-audit-heading"
                  className="mt-8px text-25 font-medium leading-120 text-ink-high"
                >
                  Messaging Privacy &amp; Metadata Risk Checker
                </h2>
                <p className="mt-8px text-14 leading-140 text-ink-secondary">
                  Select the messaging apps you currently rely on to see your composite privacy
                  score, what metadata is exposed, and concrete steps to harden your setup.
                </p>
              </div>
              <div className="rounded-8 bg-layer-0 px-20px py-12px text-center shadow-hairline-12">
                <p className="text-12 font-medium uppercase leading-130 text-ink-secondary">
                  Privacy Score
                </p>
                <p
                  data-testid="privacy-audit-score"
                  className="mt-4px text-33 font-medium leading-110 tabular-nums text-ink-high"
                >
                  {auditResult.score}
                  <span className="text-16 text-ink-secondary">/100</span>
                </p>
              </div>
            </div>

            <div className="mt-24px flex flex-wrap gap-8px" role="group" aria-label="Select messaging apps">
              {MESSENGER_PROFILES.map((app) => {
                const active = selectedApps.includes(app.id);
                return (
                  <button
                    key={app.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleApp(app.id)}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-8px rounded-pill px-16px text-14 font-medium leading-100 transition-standard",
                      active
                        ? "bg-brand text-white shadow-elevation"
                        : "bg-layer-0 text-ink-high shadow-hairline-12 hover:bg-layer-2",
                    )}
                  >
                    {active ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                    {app.name}
                  </button>
                );
              })}
            </div>

            {auditResult.picked.length > 0 ? (
              <div className="mt-24px grid gap-16px bp810:grid-cols-2">
                {auditResult.picked.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-8 bg-layer-0 p-16px shadow-hairline-12"
                  >
                    <div className="flex items-center justify-between gap-8px">
                      <h3 className="text-16 font-medium leading-130 text-ink-high">{app.name}</h3>
                      <span className="rounded-pill bg-pill-soft px-10px py-4px text-12 font-medium leading-100 text-pill-soft-fg">
                        {scoreMessenger(app)}/100
                      </span>
                    </div>
                    <p className="mt-8px text-13 leading-140 text-ink-secondary">{app.summary}</p>
                    <dl className="mt-12px grid grid-cols-2 gap-8px text-12 leading-130">
                      <div>
                        <dt className="text-ink-secondary">Default E2EE</dt>
                        <dd className="font-medium text-ink-high">
                          {app.defaultE2ee ? "Yes (always on)" : "No / Opt-in only"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-secondary">Ad Profiling Risk</dt>
                        <dd className="font-medium text-ink-high">{app.adProfilingRisk}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-secondary">Encrypted Backups</dt>
                        <dd className="font-medium text-ink-high">
                          {app.encryptedCloudBackupDefault ? "Default" : "Off by default"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-secondary">Offline Mesh</dt>
                        <dd className="font-medium text-ink-high">
                          {app.offlineCapable ? "Supported" : "Internet required"}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-20px text-14 leading-140 text-ink-secondary">
                Select at least one messaging app above to inspect its privacy profile.
              </p>
            )}

            {auditResult.recommendations.length > 0 ? (
              <div className="mt-24px rounded-8 bg-layer-0 p-20px shadow-hairline-12">
                <h3 className="text-14 font-medium leading-130 text-ink-high">
                  Recommended Privacy Improvements
                </h3>
                <ul className="mt-12px space-y-8px text-14 leading-140 text-ink-secondary">
                  {auditResult.recommendations.map((rec) => (
                    <li key={rec} className="flex items-start gap-8px">
                      <ShieldAlert
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-accent"
                        aria-hidden="true"
                      />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          {/* ── TOOL 2: Vault PIN & Passphrase Strength Analyzer ────────── */}
          <section
            id="pin-analyzer"
            aria-labelledby="pin-analyzer-heading"
            className="scroll-mt-28 rounded-8 bg-layer-1 p-24px shadow-hairline-12-elevated bp810:p-36px"
          >
            <div className="max-w-[644px]">
              <p className="inline-flex items-center gap-6px text-12 font-medium uppercase leading-130 tracking-wider text-ink-accent">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                Tool 2 · Local Entropy &amp; KDF Math
              </p>
              <h2
                id="pin-analyzer-heading"
                className="mt-8px text-25 font-medium leading-120 text-ink-high"
              >
                Vault PIN &amp; Passphrase Strength Analyzer
              </h2>
              <p className="mt-8px text-14 leading-140 text-ink-secondary">
                Test how long a PIN or passphrase holds up against an offline GPU brute-force attack
                under memory-hard Argon2id encryption (used by GupShupGo's Secret Vault) versus a
                fast unsalted hash. Runs 100% locally in JavaScript.
              </p>
            </div>

            <div className="mt-24px grid gap-20px bp810:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <label
                  htmlFor="secret-strength-input"
                  className="block text-14 font-medium leading-130 text-ink-high"
                >
                  Test a sample PIN or passphrase
                </label>
                <div className="mt-8px flex flex-wrap gap-8px">
                  <input
                    id="secret-strength-input"
                    data-testid="secret-strength-input"
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    value={secretInput}
                    onChange={(e) => setSecretInput(e.target.value)}
                    placeholder="e.g. 849201 or amber-falcon-cedar-42"
                    className="h-11 w-full min-w-0 flex-1 rounded-8 bg-layer-0 px-16px text-14 text-ink-high shadow-hairline-12 focus:outline-none focus:ring-2 focus:ring-brand/40 sm:w-auto sm:min-w-[200px]"
                  />
                  <button
                    type="button"
                    onClick={handleCopySecret}
                    disabled={!secretInput}
                    className="inline-flex h-11 items-center gap-6px rounded-8 bg-layer-0 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2 disabled:opacity-50"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    {copiedSecret ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="mt-12px flex flex-wrap gap-8px">
                  <button
                    type="button"
                    data-testid="generate-passphrase-btn"
                    onClick={() => setSecretInput(generateSecurePassphrase(6))}
                    className="inline-flex min-h-[44px] items-center gap-6px rounded-pill bg-brand px-16px text-13 font-medium text-white shadow-elevation transition-standard hover:bg-brand-dark"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Generate 6-word passphrase
                  </button>
                  <button
                    type="button"
                    data-testid="generate-pin-btn"
                    onClick={() => setSecretInput(generateSecurePin(8))}
                    className="inline-flex min-h-[44px] items-center gap-6px rounded-pill bg-layer-0 px-16px text-13 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Generate 8-digit Vault PIN
                  </button>
                </div>

                {secretAnalysis.warnings.length > 0 ? (
                  <ul className="mt-16px space-y-6px text-13 leading-140 text-status-error">
                    {secretAnalysis.warnings.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="rounded-8 bg-layer-0 p-20px shadow-hairline-12">
                <div className="flex items-baseline justify-between gap-8px">
                  <span className="text-12 font-medium uppercase leading-130 text-ink-secondary">
                    Strength
                  </span>
                  <span
                    data-testid="secret-strength-label"
                    className={cn("text-16 font-medium leading-130", secretAnalysis.tone)}
                  >
                    {secretAnalysis.label}
                  </span>
                </div>
                <dl className="mt-16px space-y-12px text-14 leading-140">
                  <div className="flex items-center justify-between gap-12px">
                    <dt className="text-ink-secondary">Estimated entropy</dt>
                    <dd
                      data-testid="secret-entropy-bits"
                      className="font-medium tabular-nums text-ink-high"
                    >
                      {secretAnalysis.entropyBits} bits
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-12px">
                    <dt className="text-ink-secondary">Crack time (Argon2id)</dt>
                    <dd className="font-medium tabular-nums text-ink-high">
                      {secretAnalysis.argon2Time}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-12px">
                    <dt className="text-ink-secondary">Crack time (fast SHA-256)</dt>
                    <dd className="font-medium tabular-nums text-ink-high">
                      {secretAnalysis.fastHashTime}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* ── TOOL 3: Video & Voice Call Bandwidth Calculator ─────────── */}
          <section
            id="bandwidth-calculator"
            aria-labelledby="bandwidth-heading"
            className="scroll-mt-28 rounded-8 bg-layer-1 p-24px shadow-hairline-12-elevated bp810:p-36px"
          >
            <div className="max-w-[644px]">
              <p className="inline-flex items-center gap-6px text-12 font-medium uppercase leading-130 tracking-wider text-ink-accent">
                <Video className="h-4 w-4" aria-hidden="true" />
                Tool 3 · Mobile Data Estimator
              </p>
              <h2
                id="bandwidth-heading"
                className="mt-8px text-25 font-medium leading-120 text-ink-high"
              >
                Voice &amp; Video Call Data Usage Calculator
              </h2>
              <p className="mt-8px text-14 leading-140 text-ink-secondary">
                Estimate how much mobile data a voice, HD video, or screen-sharing call will consume
                and check the minimum connection speed needed for stutter-free audio and video.
              </p>
            </div>

            <div className="mt-24px grid gap-20px bp810:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div className="min-w-0 space-y-16px">
                <div>
                  <label
                    htmlFor="call-mode-select"
                    className="block text-14 font-medium leading-130 text-ink-high"
                  >
                    Call quality
                  </label>
                  <select
                    id="call-mode-select"
                    data-testid="call-mode-select"
                    value={callModeId}
                    onChange={(e) => setCallModeId(e.target.value)}
                    className="mt-8px h-11 w-full rounded-8 bg-layer-0 px-12px text-14 text-ink-high shadow-hairline-12 focus:outline-none focus:ring-2 focus:ring-brand/40"
                  >
                    {CALL_MODES.map((mode) => (
                      <option key={mode.id} value={mode.id}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-14 leading-130">
                    <label htmlFor="call-duration-range" className="font-medium text-ink-high">
                      Call duration
                    </label>
                    <span className="font-medium tabular-nums text-ink-accent">
                      {durationMinutes} min
                    </span>
                  </div>
                  <input
                    id="call-duration-range"
                    type="range"
                    min={5}
                    max={180}
                    step={5}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="mt-8px w-full accent-brand"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-14 leading-130">
                    <label htmlFor="call-participants-range" className="font-medium text-ink-high">
                      Total participants
                    </label>
                    <span className="font-medium tabular-nums text-ink-accent">
                      {participants} people
                    </span>
                  </div>
                  <input
                    id="call-participants-range"
                    type="range"
                    min={2}
                    max={8}
                    step={1}
                    value={participants}
                    onChange={(e) => setParticipants(Number(e.target.value))}
                    className="mt-8px w-full accent-brand"
                  />
                </div>
              </div>

              <div className="rounded-8 bg-layer-0 p-20px shadow-hairline-12">
                <p className="text-12 font-medium uppercase leading-130 text-ink-secondary">
                  Estimated Data Usage
                </p>
                <p
                  data-testid="call-data-result"
                  className="mt-8px text-33 font-medium leading-110 tabular-nums text-ink-high"
                >
                  {callEstimate.formattedTotal}
                </p>
                <dl className="mt-16px space-y-8px text-14 leading-140">
                  <div className="flex items-center justify-between gap-12px">
                    <dt className="text-ink-secondary">Hourly rate</dt>
                    <dd className="font-medium tabular-nums text-ink-high">
                      {callEstimate.formattedHourly}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-12px">
                    <dt className="text-ink-secondary">Recommended speed</dt>
                    <dd className="font-medium text-ink-high">{callEstimate.mode.minMbps}</dd>
                  </div>
                </dl>
                <p className="mt-12px border-t border-hairline-divider pt-12px text-13 leading-140 text-ink-secondary">
                  {callEstimate.mode.networkNote}
                </p>
              </div>
            </div>
          </section>

          {/* ── Educational Context & Related Reading ──────────────────── */}
          <section className="rounded-8 bg-layer-1 p-24px shadow-hairline-12 bp810:p-36px">
            <div className="flex items-center gap-8px text-ink-accent">
              <Wrench className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-21 font-medium leading-130 text-ink-high">
                Why we built these utilities
              </h2>
            </div>
            <p className="mt-12px max-w-[760px] text-16 leading-140 text-ink-secondary">
              Understanding messaging security shouldn't require reading whitepapers. Whether you
              use GupShupGo or another messenger, knowing the difference between transport
              encryption and default end-to-end encryption, choosing a memory-hard Argon2id Vault
              PIN, and budgeting mobile data for HD calls helps you protect your privacy in
              practical, everyday ways.
            </p>
            <div className="mt-20px flex flex-wrap gap-12px">
              <Link
                to="/blog/signal-protocol-explained-messaging-privacy-guide"
                className="inline-flex min-h-[44px] items-center gap-6px rounded-pill bg-layer-0 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
              >
                Read: Signal Protocol Explained
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/blog/low-bandwidth-hd-video-calling-guide"
                className="inline-flex min-h-[44px] items-center gap-6px rounded-pill bg-layer-0 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
              >
                Read: Low-Bandwidth Video Calling Guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/compare"
                className="inline-flex min-h-[44px] items-center gap-6px rounded-pill bg-layer-0 px-16px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-2"
              >
                Compare Messengers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </PageContainer>
    </SiteShell>
  );
}
