import type { LucideIcon } from 'lucide-react';
// Per-icon named imports so Rollup can tree-shake the rest of the icon set.
import {
  Bell,
  CircleDashed,
  CirclePlay,
  Crown,
  Download,
  Eye,
  FileText,
  Globe,
  KeyRound,
  Link,
  Link2,
  Lock,
  MapPin,
  MessageSquare,
  PhoneOutgoing,
  QrCode,
  Radio,
  ScreenShare,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SunMoon,
  UserX,
  Users,
  Video,
} from 'lucide-react';

import { PRO_LAUNCHED } from '@/config/app';
import type { SectionId } from '@/data/sections';

/**
 * Feature content module — the single source of truth for the 26 shipped app
 * capabilities (Requirements 4.1, 4.2, 4.3, 4.4, 4.5).
 *
 * Every description states only capabilities that the Android app ships today.
 * No claim here may go beyond App_Feature_Set.
 *
 * ## Pro gating
 *
 * `FEATURES` always holds all 26 entries so nothing is lost if the app's
 * `pro_enabled` flag is toggled. Consumers render `VISIBLE_FEATURES` and ask
 * `showProLabel(feature)` before drawing a Pro badge, so the whole Pro surface
 * follows `PRO_LAUNCHED` (see `src/config/app.ts`) rather than being deleted.
 */

export type FeatureCategory =
  | 'messaging'
  | 'privacy'
  | 'calling'
  | 'social'
  | 'arcade'
  | 'connectivity'
  | 'account';

export interface Feature {
  /** Stable slug, used as the React key and as a test selector. */
  readonly id: string;
  /** Rendered heading text. */
  readonly name: string;
  /** Exactly one sentence. Never mentions Pro — see `proNote`. */
  readonly description: string;
  /**
   * The Pro-only part of this capability, kept out of `description` so the base
   * copy makes no Pro claim. Surfaced only when `PRO_LAUNCHED`.
   */
  readonly proNote?: string;
  /** Short visible pill label accompanying `proNote` when `PRO_LAUNCHED`. */
  readonly proBadge?: string;
  /** Requirement 4.2 — every entry carries an icon. */
  readonly Icon: LucideIcon;
  readonly category: FeatureCategory;
  /** Requirement 4.4 — true only when the whole feature is Pro-gated. */
  readonly isPro: boolean;
  /** Links the card to its deep-dive section (Requirement 5). */
  readonly detailSectionId?: SectionId;
}

export const FEATURES: readonly Feature[] = [
  {
    id: 'messaging',
    name: 'Real-time messaging',
    description:
      'Send text, image, video, and voice-note messages one to one, with delivery and read receipts, swipe to reply, and replies to status updates.',
    Icon: MessageSquare,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'encryption',
    name: 'End-to-end encryption',
    description:
      'Messages, media, and calls are end-to-end encrypted with the Signal protocol, and you can verify a contact by safety number.',
    Icon: ShieldCheck,
    category: 'privacy',
    isPro: false,
    detailSectionId: 'privacy',
  },
  {
    id: 'vault',
    name: 'Vault',
    description: 'Keep chosen messages in a PIN-protected encrypted store on your device, unlocked with your PIN or an optional fingerprint.',
    Icon: Lock,
    category: 'privacy',
    isPro: false,
    detailSectionId: 'privacy',
  },
  {
    id: 'calls',
    name: 'HD video & voice calls',
    description:
      'Place HD video and voice calls, and take incoming calls even while the app is in the background.',
    Icon: Video,
    category: 'calling',
    isPro: false,
    detailSectionId: 'calling',
  },
  {
    id: 'call-logs',
    name: 'Call history',
    description: 'Review your call logs and past call history in one place.',
    Icon: PhoneOutgoing,
    category: 'calling',
    isPro: false,
    detailSectionId: 'calling',
  },
  {
    id: 'screen-share',
    name: 'Screen sharing',
    description:
      'Share your screen during a session, with a presenter view for you and a viewer view for the other side.',
    Icon: ScreenShare,
    category: 'calling',
    isPro: true,
    detailSectionId: 'calling',
  },
  {
    id: 'status',
    name: 'Moments (status updates)',
    description: 'Share 24-hour text, photo, and 30-second video Moments with encrypted in-chat replies.',
    proNote: 'Pro raises Moments to HD photos, 90-second videos, and private Ghost Status viewing.',
    proBadge: 'HD & 90s in Pro',
    Icon: CirclePlay,
    category: 'social',
    isPro: false,
  },
  {
    id: 'arcade',
    name: 'Gup Arcade',
    description:
      'Earn Gup Points, take on challenges, climb the leaderboard, and keep chat streaks called bonds alive with streak restore and automatic Streak Freezes.',
    Icon: CircleDashed,
    category: 'arcade',
    isPro: false,
    detailSectionId: 'arcade',
  },
  {
    id: 'pro',
    name: 'GupShupGo Pro',
    description:
      'Go completely ad-free with Weekly, Monthly, Yearly (with free trial), or Founder Lifetime plans — unlocking expanded Gup AI, Voice Transcription, Catch-Up summaries, Ghost Status, Unlimited Chat Lock, HD photos & 90s Moments, unlimited voice notes, Screen Sharing, styled PDF export, custom wallpapers & app icons, and a weekly free Bond Restore.',
    Icon: Crown,
    category: 'account',
    isPro: false,
    detailSectionId: 'pro',
  },
  {
    id: 'mesh',
    name: 'Offline nearby chat',
    description:
      'Chat with nearby devices over Bluetooth and Wi-Fi Direct with no internet connection, using multi-hop store-and-forward relaying.',
    Icon: Radio,
    category: 'connectivity',
    isPro: false,
    detailSectionId: 'mesh',
  },
  {
    id: 'anonymous',
    name: 'Anonymous chat',
    description: 'Match in a lobby and chat without revealing your identity, now with photos, video, and voice notes that stay blurred until you tap to reveal them.',
    Icon: UserX,
    category: 'social',
    isPro: false,
    detailSectionId: 'anonymous',
  },
  {
    id: 'qr-add',
    name: 'QR contact adding',
    description: 'Add a contact by scanning their QR code with the in-app scanner.',
    Icon: QrCode,
    category: 'social',
    isPro: false,
  },
  {
    id: 'public-profile',
    name: 'Public profiles',
    description: 'Share a public profile — with your level, Gup Points, and badges — that anyone can open from a link.',
    Icon: Link,
    category: 'social',
    isPro: false,
  },
  {
    id: 'contacts',
    name: 'Contacts & requests',
    description: 'Manage your contacts, friend requests, and blocked contacts.',
    Icon: Users,
    category: 'social',
    isPro: false,
  },
  {
    id: 'phone-auth',
    name: 'Phone-number sign-in',
    description:
      'Sign in with your phone number, link additional sign-in methods, and manage your device sessions.',
    Icon: Smartphone,
    category: 'account',
    isPro: false,
  },
  {
    id: 'notifications',
    name: 'Notifications & presence',
    description:
      'Get push notifications and show online presence, with privacy controls for last seen and read receipts.',
    Icon: Bell,
    category: 'account',
    isPro: false,
  },
  {
    id: 'themes',
    name: 'Themes, wallpapers & app icons',
    description: 'Switch between light and dark mode, customise per-chat bubble colours and backgrounds, and choose custom gallery wallpapers or app icons with Pro.',
    Icon: SunMoon,
    category: 'account',
    isPro: false,
  },
  {
    id: 'documents',
    name: 'Send any file',
    description:
      'Share documents, PDFs, and files from the attachment menu, encrypted end-to-end and sent even over the offline mesh.',
    Icon: FileText,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'search',
    name: 'Message search',
    description:
      'Search your entire on-device chat history instantly, and it works even with no connection.',
    Icon: Search,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'location',
    name: 'Location sharing',
    description:
      'Drop a location pin from the attachment menu and open it in any maps app, with coordinates shown before you send.',
    Icon: MapPin,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'view-once',
    name: 'View-once media',
    description:
      'Send photos and videos that can be opened only once, with screenshots blocked while they are on screen.',
    Icon: Eye,
    category: 'privacy',
    isPro: false,
    detailSectionId: 'privacy',
  },
  {
    id: 'link-previews',
    name: 'Link previews',
    description:
      'Shared links become rich preview cards built on your device, so opening a chat never pings the linked site.',
    Icon: Link2,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'ai',
    name: 'Gup AI',
    description:
      'Chat with our built-in Gup AI assistant in its own separate thread, plus transcribe voice notes and summarise unread messages on demand.',
    proNote: 'Pro expands your daily Gup AI limit and unlocks unlimited Voice Transcription and Catch-Up summaries.',
    proBadge: 'Expanded in Pro',
    Icon: Sparkles,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'chat-lock',
    name: 'Chat Lock & Ghost Mode',
    description:
      'Lock individual chats behind your fingerprint or screen lock with configurable auto-relock timing, and view Moments privately without showing up as a viewer.',
    proNote: 'Lock 1 chat free; unlock Unlimited Chat Lock and Ghost Status with Pro.',
    proBadge: '1 free · Unlimited Pro',
    Icon: KeyRound,
    category: 'privacy',
    isPro: false,
    detailSectionId: 'privacy',
  },
  {
    id: 'chat-export',
    name: 'Chat export (TXT & PDF)',
    description:
      'Export any conversation right from your device as searchable plain text (.txt) for free, or as a styled PDF with message bubbles, dates, and photos.',
    proNote: 'Styled PDF export is unlimited with Pro, or unlock a single PDF by watching a short ad.',
    proBadge: 'PDF in Pro',
    Icon: Download,
    category: 'messaging',
    isPro: false,
  },
  {
    id: 'multilingual',
    name: '16 languages',
    description:
      'Use GupShupGo natively in 16 languages including English, Hindi, Spanish, Arabic, French, German, Japanese, Tamil, Telugu, Bengali, Urdu, and more.',
    Icon: Globe,
    category: 'account',
    isPro: false,
  },
];

/**
 * Requirement 4.4 — wholly Pro-gated features. Kept exported for the Pro
 * surfaces that come back when `PRO_LAUNCHED` flips to `true`.
 */
export const PRO_FEATURES: readonly Feature[] = FEATURES.filter((f) => f.isPro);

/**
 * The entries the site is allowed to render right now: all 23 once Pro has
 * launched, otherwise every entry except the `GupShupGo Pro` capability itself.
 * This is what every renderer should map over.
 */
export const VISIBLE_FEATURES: readonly Feature[] = PRO_LAUNCHED
  ? FEATURES
  : FEATURES.filter((f) => f.id !== 'pro');

/**
 * The only permitted way to decide whether a Pro badge is drawn, so no consumer
 * reads `isPro` directly for display. While `PRO_LAUNCHED` is false this is
 * always `false`, which is why `screen-share` renders no badge today.
 */
export function showProLabel(feature: Feature): boolean {
  return PRO_LAUNCHED && feature.isPro;
}

/**
 * Consumed by the JSON-LD `featureList` consistency check (Requirement 13.5).
 * Derived from `VISIBLE_FEATURES` so the structured data follows the flag.
 */
export const FEATURE_NAMES: readonly string[] = VISIBLE_FEATURES.map((f) => f.name);
