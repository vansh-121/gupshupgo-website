/**
 * Public release history for `/changelog`.
 *
 * Source of truth: git history, release tags, and `whats_new_dialog.dart` in
 * the GupShupGo Android app repository. Small patch builds are folded into the
 * version they shipped with. When a new version ships, add it to the TOP of
 * this list.
 */

export type ChangeKind = "new" | "improved" | "fixed" | "security";

export interface ChangeItem {
  readonly kind: ChangeKind;
  readonly text: string;
  /** Set when the item is a GupShupGo Pro feature. */
  readonly pro?: boolean;
}

export interface Release {
  readonly version: string;
  /** ISO date (YYYY-MM-DD) of the release. */
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly changes: readonly ChangeItem[];
}

export const RELEASES: readonly Release[] = [
  {
    version: "1.2.5",
    date: "2026-12-15",
    title: "GupShupGo Pro, Voice AI & Chat Lock",
    summary:
      "The launch of GupShupGo Pro with flexible plans and a Founder Lifetime pass, plus AI voice transcription, unread catch-up summaries, and biometric chat lock.",
    changes: [
      {
        kind: "new",
        text: "GupShupGo Pro: Weekly, Monthly, Yearly (with a free trial), and one-time Founder Lifetime plans with live localized Google Play pricing across 174 countries.",
        pro: true,
      },
      {
        kind: "new",
        text: "100% ad-free experience across the app, plus dynamic app icon variants, custom chat wallpapers, and a Pro profile badge.",
        pro: true,
      },
      {
        kind: "new",
        text: "Voice Note Transcription and Catch-Up summaries for long unread threads — unlimited with Pro, or unlockable one-off with a short rewarded ad.",
      },
      {
        kind: "new",
        text: "Biometric Chat Lock: lock individual chats behind your fingerprint or screen lock with configurable auto-relock (1 chat free, unlimited with Pro).",
      },
      {
        kind: "new",
        text: "One-time add-on packs (100 Gup AI Messages and 3 Streak Freezes) available without a subscription.",
      },
      {
        kind: "improved",
        text: "Real-time Google Play subscription sync, seamless plan switching, and automatic billing recovery.",
      },
      {
        kind: "security",
        text: "Server-verified Google Play purchase validation and hardened entitlement checks.",
      },
    ],
  },
  {
    version: "1.2.4",
    date: "2026-11-11",
    title: "Deep Links & Bond Streak Restore",
    summary:
      "Open profiles, contacts, Gup Arcade, and conversations straight from links, and restore broken daily bond streaks.",
    changes: [
      {
        kind: "new",
        text: "Deep link navigation: open user profiles, contacts, Gup Arcade, and direct conversations instantly via shared links and invite cards.",
      },
      {
        kind: "new",
        text: "Bond Streak Restore prompt on the home screen so you can save a daily streak before it resets.",
      },
      {
        kind: "improved",
        text: "Email link handling and faster in-app routing.",
      },
    ],
  },
  {
    version: "1.2.3",
    date: "2026-10-31",
    title: "Native Lock-Screen Incoming Calls",
    summary:
      "Answer voice and video calls directly from the lock screen, even when GupShupGo is closed.",
    changes: [
      {
        kind: "new",
        text: "Native full-screen incoming call alerts with ringtones and direct answer controls while your phone is locked or the app is closed.",
      },
      {
        kind: "new",
        text: "High-priority VoIP push notifications for faster call wake-up and lower signaling latency.",
      },
      {
        kind: "new",
        text: "Incoming Call Settings & Readiness check in Settings to verify microphone, camera, notifications, full-screen intent, and battery optimization permissions.",
      },
      {
        kind: "improved",
        text: "Picture-in-Picture (PiP) video calls and native Android call signaling compatibility.",
      },
    ],
  },
  {
    version: "1.2.2",
    date: "2026-10-24",
    title: "16 Languages, Invite Cards & In-Chat Gup AI",
    summary:
      "GupShupGo speaks 16 languages, introduces shareable profile links, and brings Gup AI directly into your conversations.",
    changes: [
      {
        kind: "new",
        text: "Full localization across 16 languages, including English, Hindi, Spanish, Arabic, French, German, Japanese, Portuguese, Russian, Indonesian, Turkish, Chinese, Bengali, Tamil, Telugu, and Urdu.",
      },
      {
        kind: "new",
        text: "Personalized invite cards and direct profile links (gupshupgo.app/u/your_handle) to connect with friends instantly.",
      },
      {
        kind: "improved",
        text: "Enhanced in-chat Gup AI to rewrite drafts, translate messages, and trigger smart actions on the fly.",
      },
      {
        kind: "improved",
        text: "Smoother chat scrolling and improved message stream retention across conversations.",
      },
    ],
  },
  {
    version: "1.2.1",
    date: "2026-10-13",
    title: "Meet Gup AI",
    summary:
      "A fast, built-in AI assistant inside GupShupGo, plus encrypted Moments status upgrades.",
    changes: [
      {
        kind: "new",
        text: "Gup AI assistant in its own dedicated thread for quick answers, brainstorming, and message drafting.",
      },
      {
        kind: "improved",
        text: "Encrypted Moments status management and cloud-backed streak and notification reliability.",
      },
    ],
  },
  {
    version: "1.2.0",
    date: "2026-10-06",
    title: "Send Any File, Location Sharing & View Once",
    summary:
      "Share uncompressed files up to 64 MB, drop location pins, send View Once media, and share media safely in Anonymous Chat.",
    changes: [
      {
        kind: "new",
        text: "Send PDFs, Office documents, and archives up to 64 MB — encrypted end-to-end with no compression, over the internet or the offline mesh.",
      },
      {
        kind: "new",
        text: "Location sharing: drop a pin from the attachment menu and open it in any maps app, online or over offline mesh.",
      },
      {
        kind: "new",
        text: "View Once photos and videos that can be opened a single time, with screenshots blocked.",
      },
      {
        kind: "new",
        text: "Photos, videos, and voice notes in Anonymous Chat, blurred by default until you tap to reveal.",
      },
      {
        kind: "improved",
        text: "Unified attachment sheet across online, offline mesh, and anonymous chats, plus background sync.",
      },
    ],
  },
  {
    version: "1.1.9",
    date: "2026-09-18",
    title: "Signal Persistence & Self-Healing Delivery",
    summary:
      "Hardened Signal protocol storage and automatic background recovery for network hiccups.",
    changes: [
      {
        kind: "security",
        text: "Persistent Signal protocol stores with concurrency hardening for reliable end-to-end encryption across restarts.",
      },
      {
        kind: "fixed",
        text: "Fixed an issue where encrypted messages could occasionally fail to open after restarting the app.",
      },
      {
        kind: "improved",
        text: "Automatic background message recovery and smoother delivery when receiving multiple messages in the background.",
      },
    ],
  },
  {
    version: "1.1.8",
    date: "2026-09-12",
    title: "Video Messaging & Live Screen Sharing",
    summary:
      "Send videos in encrypted chats and over the offline mesh, share your screen on calls, and feel refined haptics.",
    changes: [
      {
        kind: "new",
        text: "Video attachments with true aspect-ratio thumbnails in both encrypted chats and offline mesh chat.",
      },
      {
        kind: "new",
        text: "Incoming screen share request and live viewer flow during calls.",
        pro: true,
      },
      {
        kind: "new",
        text: "Centralized haptic feedback across the app and flexible in-app update notifications with manual check in Settings.",
      },
    ],
  },
  {
    version: "1.1.7",
    date: "2026-09-05",
    title: "Chat Themes & Styled PDF Export",
    summary:
      "Personalize conversations with light and dark themes and export chat histories as plain text or styled PDFs.",
    changes: [
      {
        kind: "new",
        text: "Custom chat themes with paired light and dark palettes.",
      },
      {
        kind: "new",
        text: "Chat history export in plain text (.txt) for everyone, and styled PDFs with message bubbles, dates, and photos (Pro or unlocked one-off via a short ad).",
      },
      {
        kind: "new",
        text: "In-app Report a Problem dialog accessible from Home and Settings.",
      },
      {
        kind: "improved",
        text: "Android build optimizations and server-verified rewarded ad support.",
      },
    ],
  },
  {
    version: "1.1.6",
    date: "2026-08-22",
    title: "Message Editing, Replies & 16 KB Compliance",
    summary:
      "Edit or delete sent messages, quote replies with link previews, and enjoy faster background message sync.",
    changes: [
      {
        kind: "new",
        text: "Edit and delete sent messages, plus reply quotes and rich link previews.",
      },
      {
        kind: "new",
        text: "Improved numeric PIN handling with keyboard toggle in the zero-knowledge Secret Vault.",
      },
      {
        kind: "improved",
        text: "Ultra-fast background auto-sync and E2EE resend wakeup protocol for reliable delivery.",
      },
      {
        kind: "improved",
        text: "Android 16 KB page-size compliance and a smaller APK footprint.",
      },
    ],
  },
  {
    version: "1.1.3",
    date: "2026-08-11",
    title: "Picture-in-Picture Calls, QR Contacts & Bond Streaks",
    summary:
      "Float video calls while multitasking, connect by @username or QR code, and build daily Bond Streaks.",
    changes: [
      {
        kind: "new",
        text: "Picture-in-Picture (PiP) mode for video calls so you can keep talking while using other apps.",
      },
      {
        kind: "new",
        text: "Unique @usernames, QR code profile sharing and scanning, and friend requests.",
      },
      {
        kind: "new",
        text: "Daily Bond Streaks to track consecutive days chatting with close friends.",
      },
      {
        kind: "improved",
        text: "Edge-to-edge display support on Android 10–14 and smoother phone OTP auto-verification.",
      },
      {
        kind: "security",
        text: "Hardened friend-request permissions and token-based call channel authentication.",
      },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-07-29",
    title: "UI Revamp, Anonymous Chat & Screen Sharing",
    summary:
      "A ground-up interface redesign introducing Anonymous 1-on-1 Chat, Nearby Peers radar, and Screen Sharing.",
    changes: [
      {
        kind: "new",
        text: "Anonymous 1-on-1 Chat with pseudonym matchmaking, zero phone-number exposure, and mutual friend requests.",
      },
      {
        kind: "new",
        text: "Redesigned Home, Chat, Gup Arcade, and Nearby Peers radar screens with a refreshed brand identity.",
      },
      {
        kind: "new",
        text: "Screen sharing broadcaster and viewer support with background minimization.",
      },
      {
        kind: "improved",
        text: "Updated to Android API 36 with streamlined phone verification and refreshed settings.",
      },
    ],
  },
  {
    version: "1.0.7",
    date: "2026-05-23",
    title: "Signal-Protocol End-to-End Encryption",
    summary:
      "Always-on Signal-protocol end-to-end encryption for private messages and media.",
    changes: [
      {
        kind: "security",
        text: "Default Signal-protocol end-to-end encryption across private chats with safety-number verification.",
      },
      {
        kind: "improved",
        text: "Encryption performance optimizations and realtime database upgrades (v1.0.9).",
      },
    ],
  },
  {
    version: "1.0.3",
    date: "2026-05-02",
    title: "Offline Mesh Mode & Dark Theme",
    summary:
      "Text nearby friends without internet over Bluetooth and Wi-Fi Direct, plus system-aware Dark Mode.",
    changes: [
      {
        kind: "new",
        text: "Offline Mesh Mode: discover nearby peers and chat without cell service or Wi-Fi.",
      },
      {
        kind: "new",
        text: "Dark Mode across the entire app (v1.0.2) and hold-to-record voice messages.",
      },
      {
        kind: "fixed",
        text: "Device compatibility fixes for Redmi and MIUI phones (v1.0.4) and stability improvements.",
      },
    ],
  },
  {
    version: "1.0.0",
    date: "2026-04-24",
    title: "First Release",
    summary:
      "Private messaging and adaptive HD voice and video calls for Android.",
    changes: [
      {
        kind: "new",
        text: "Real-time private messaging and adaptive HD voice and video calling for Android.",
      },
      {
        kind: "new",
        text: "Phone-number sign-in, caching optimizations, and a compact APK footprint.",
      },
    ],
  },
] as const;

export function formatReleaseDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function releaseAnchorId(version: string): string {
  return `v${version.replace(/\./g, "-")}`;
}
