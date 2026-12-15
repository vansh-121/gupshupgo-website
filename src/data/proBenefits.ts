/**
 * Single source of truth for GupShupGo Pro — powers both the landing page
 * `#pro` section (`ProSection.tsx` / `ProPricingCards.tsx`) and the dedicated
 * `/pro` page (`ProPage.tsx`).
 *
 * Pricing rule: no currency symbol or hardcoded price appears here — Google
 * Play Billing handles localized pricing and free-trial eligibility inside the
 * Android app.
 */

export interface ProBenefit {
  readonly id: string;
  readonly label: string;
  readonly freeTier: string;
  readonly proTier: string;
}

/** Flat 11-row benefit summary (retained for compatibility and tests). */
export const PRO_BENEFITS: readonly ProBenefit[] = [
  {
    id: 'ad-free',
    label: 'Ad-free experience',
    freeTier: 'Supported by privacy-respecting ads',
    proTier: '100% ad-free across the entire app',
  },
  {
    id: 'gup-ai',
    label: 'Gup AI, Voice Transcription & Catch-Up',
    freeTier: 'Daily Gup AI messages (plus rewarded-ad top-ups & 1-off transcription)',
    proTier: 'Expanded daily Gup AI + unlimited Voice Transcription & Catch-Up summaries',
  },
  {
    id: 'chat-lock',
    label: 'Biometric Chat Lock',
    freeTier: 'Lock 1 chat with fingerprint or screen lock',
    proTier: 'Unlimited locked chats with custom auto-relock timer',
  },
  {
    id: 'media-statuses',
    label: 'Moments (24h statuses)',
    freeTier: 'Text, photo & 30-second video Moments',
    proTier: 'HD photo & 90-second video Moments',
  },
  {
    id: 'ghost-status',
    label: 'Ghost Status (private viewing)',
    freeTier: 'Standard viewer list',
    proTier: 'View Moments privately without appearing in viewer lists',
  },
  {
    id: 'voice-messages',
    label: 'Voice-note duration',
    freeTier: 'Up to 2 minutes per voice note',
    proTier: 'Unlimited voice-note duration',
  },
  {
    id: 'chat-export',
    label: 'On-device chat export',
    freeTier: 'Plain-text (.txt) export free; single PDF via rewarded ad',
    proTier: 'Unlimited styled PDF export with bubbles, dates & photos',
  },
  {
    id: 'hd-media',
    label: 'HD media & larger uploads',
    freeTier: 'Standard compressed uploads',
    proTier: 'Original HD photos & larger file uploads',
  },
  {
    id: 'screen-sharing',
    label: 'Live screen sharing in calls',
    freeTier: 'HD voice & video calls included',
    proTier: 'Real-time screen sharing during calls',
  },
  {
    id: 'themes-and-icons',
    label: 'Themes, wallpapers & app icons',
    freeTier: 'Light & dark themes + preset chat wallpapers',
    proTier: 'Exclusive themes, custom gallery wallpapers, custom app icons & Pro badge',
  },
  {
    id: 'bond-restore',
    label: 'Bond Restore & Streak Freezes',
    freeTier: 'Restore with Gup Points or rewarded ad',
    proTier: '1 free Bond Restore every week',
  },
];

export const PRO_BENEFIT_COUNT = PRO_BENEFITS.length;

export interface ProPlanOption {
  readonly id: 'weekly' | 'monthly' | 'yearly' | 'lifetime';
  readonly name: string;
  readonly cadence: string;
  readonly badge?: string;
  readonly highlight?: boolean;
}

export const PRO_PLANS: readonly ProPlanOption[] = [
  {
    id: 'weekly',
    name: 'Weekly',
    cadence: 'Try Pro for a week',
    badge: 'Short-term',
  },
  {
    id: 'monthly',
    name: 'Monthly',
    cadence: 'Cancel anytime',
    badge: 'Flexible',
  },
  {
    id: 'yearly',
    name: 'Yearly',
    cadence: 'Includes free trial',
    badge: 'Best value',
    highlight: true,
  },
  {
    id: 'lifetime',
    name: 'Founder Lifetime',
    cadence: 'No renewals ever',
    badge: 'Pay once',
    highlight: true,
  },
];

export interface ProAddonPack {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly badge: string;
}

export const PRO_ADDONS: readonly ProAddonPack[] = [
  {
    id: 'ai-credits-100',
    name: '100 Gup AI Messages',
    subtitle: 'Top up your Gup AI balance anytime. Credits never expire while your account is active.',
    badge: 'One-time pack',
  },
  {
    id: 'streak-freezes-3',
    name: '3 Streak Freezes',
    subtitle: 'Automatically protect your daily chat Bonds when life gets busy and you miss a day.',
    badge: 'One-time pack',
  },
];

export interface CardFeatureItem {
  readonly title: string;
  readonly included: boolean;
}

/**
 * Head-to-head comparison rows for the side-by-side Free vs Pro cards.
 *
 * Every index `i` in `FREE_CARD_FEATURES` maps directly to `PRO_CARD_FEATURES[i]`:
 *   - Rows 0–9 lead with exact numeric Free limits & missing perks (`included: false`
 *     → rendered with `-` on Free vs highlighted `✓` on Pro for instant visual contrast).
 *   - Rows 10–13 confirm the shared privacy & core capabilities both tiers include (`✓`).
 */
export const FREE_CARD_FEATURES: readonly CardFeatureItem[] = [
  { title: 'Ad-supported experience', included: false },
  { title: '10 Gup AI messages / day', included: false },
  { title: 'Voice Transcription via ad only (max 3 / day)', included: false },
  { title: 'Catch-Up unread summaries', included: false },
  { title: '1 locked chat max', included: false },
  { title: 'No Ghost Status (private Moments viewing)', included: false },
  { title: '30-second video & 1600px photo Moments', included: false },
  { title: '2-minute voice notes & 1280px compressed photos', included: false },
  { title: 'Plain-text (.txt) export only (no unlimited PDF)', included: false },
  { title: 'Live screen sharing, custom icons & weekly Bond Restore', included: false },
  { title: 'Signal E2EE on chats, media & calls', included: true },
  { title: 'Offline Bluetooth & Wi-Fi Direct mesh', included: true },
  { title: 'PIN-protected Vault & View-once media', included: true },
  { title: 'Anonymous chat, Gup Arcade & 16 languages', included: true },
];

export const PRO_CARD_FEATURES: readonly string[] = [
  '100% ad-free across every screen',
  '100 Gup AI messages / day (10× more)',
  'Unlimited instant Voice Note Transcription',
  'Unlimited Catch-Up unread chat summaries',
  'Unlimited Biometric Chat Lock + auto-relock',
  'Ghost Status — view Moments invisibly',
  '90-second video & HD 2560px photo Moments',
  'Unlimited voice notes & crisp HD 2560px chat photos',
  'Unlimited styled PDF export with bubbles & photos',
  'Live screen sharing, 5 app icons, wallpapers & 1 free Bond Restore / wk',
  'Signal E2EE on chats, media & calls',
  'Offline Bluetooth & Wi-Fi Direct mesh',
  'PIN-protected Vault & View-once media',
  'Anonymous chat, Gup Arcade & 16 languages',
];

export type FreeCellType = 'check' | 'limit' | 'cross' | 'badge';
export type ProCellType = 'check' | 'highlight';

export interface ComparisonMatrixRow {
  readonly name: string;
  readonly desc: string;
  readonly free: string;
  readonly freeType: FreeCellType;
  readonly pro: string;
  readonly proType: ProCellType;
}

export interface ComparisonMatrixCategory {
  readonly name: string;
  readonly description: string;
  readonly features: readonly ComparisonMatrixRow[];
}

export const PRO_COMPARISON_CATEGORIES: readonly ComparisonMatrixCategory[] = [
  {
    name: 'Privacy, Encryption & Security',
    description: 'Identical Signal-protocol cryptography on both tiers — Pro adds extra privacy controls',
    features: [
      {
        name: 'Signal Protocol End-to-End Encryption',
        desc: 'Default E2EE on every personal chat, media file, call, and Moment',
        free: 'Included',
        freeType: 'check',
        pro: 'Included',
        proType: 'check',
      },
      {
        name: 'PIN-Protected Secret Vault (Argon2id)',
        desc: 'Zero-knowledge local encrypted store hidden behind a separate secret PIN',
        free: 'Included',
        freeType: 'check',
        pro: 'Included',
        proType: 'check',
      },
      {
        name: 'Biometric Chat Lock',
        desc: 'Lock individual chats behind fingerprint or screen lock with auto-relock',
        free: '1 locked chat',
        freeType: 'limit',
        pro: 'Unlimited chats',
        proType: 'highlight',
      },
      {
        name: 'Ghost Status (Private Moments Viewing)',
        desc: 'Watch Moments privately without showing up in the poster’s viewer list',
        free: 'Not included',
        freeType: 'cross',
        pro: 'Included',
        proType: 'highlight',
      },
      {
        name: 'Offline Bluetooth & Wi-Fi Direct Mesh Chat',
        desc: 'Message and send files nearby with zero internet, data, or SIM',
        free: 'Included',
        freeType: 'check',
        pro: 'Included',
        proType: 'check',
      },
    ],
  },
  {
    name: 'Gup AI & Productivity',
    description: 'Built-in assistant in its own separate thread, plus on-demand audio and chat tools',
    features: [
      {
        name: 'Gup AI Assistant Thread',
        desc: 'Chat with our built-in assistant for drafting, ideas, and quick answers',
        free: '10 messages / day',
        freeType: 'limit',
        pro: '100 messages / day',
        proType: 'highlight',
      },
      {
        name: 'Voice Note Transcription',
        desc: 'Turn long voice notes into readable text on demand inside any chat',
        free: 'Rewarded ad (max 3 / day)',
        freeType: 'limit',
        pro: 'Unlimited instant',
        proType: 'highlight',
      },
      {
        name: 'Catch-Up Unread Summaries',
        desc: 'Summarise busy unread threads into concise bullet points on demand',
        free: 'Not included',
        freeType: 'cross',
        pro: 'Unlimited',
        proType: 'highlight',
      },
      {
        name: 'On-Device Chat Export',
        desc: 'Export conversations directly on your phone for safekeeping',
        free: 'Plain text (.txt) + 1 PDF via ad',
        freeType: 'limit',
        pro: 'Unlimited styled PDF & TXT',
        proType: 'highlight',
      },
    ],
  },
  {
    name: 'Messaging, Moments & Calls',
    description: 'Higher media limits, longer voice notes, and live screen sharing',
    features: [
      {
        name: '24-Hour Moments (Status Updates)',
        desc: 'Share ephemeral text, photo, and video Moments with encrypted replies',
        free: '1600px photo & 30s video',
        freeType: 'limit',
        pro: 'HD 2560px photo & 90s video',
        proType: 'highlight',
      },
      {
        name: 'Voice-Note Duration',
        desc: 'Record and send encrypted voice messages in any chat',
        free: '2 minutes max',
        freeType: 'limit',
        pro: 'Unlimited duration',
        proType: 'highlight',
      },
      {
        name: 'HD Chat Photos & Media',
        desc: 'Send crisp high-resolution photos without aggressive downscaling',
        free: '1280px standard',
        freeType: 'limit',
        pro: 'HD 2560px quality',
        proType: 'highlight',
      },
      {
        name: 'HD Voice & Video Calls',
        desc: 'Encrypted 1-to-1 calling with full-screen lock-screen incoming alerts',
        free: 'Included',
        freeType: 'check',
        pro: 'Included',
        proType: 'check',
      },
      {
        name: 'Live Screen Sharing in Calls',
        desc: 'Share your Android screen live during a call with presenter and viewer views',
        free: 'Not included',
        freeType: 'cross',
        pro: 'Included',
        proType: 'highlight',
      },
    ],
  },
  {
    name: 'Experience, Personalization & Bonds',
    description: 'Ad-free UI, custom looks, and weekly streak protection',
    features: [
      {
        name: 'Ad-Free Experience',
        desc: 'Zero banner, native, or interstitial ads anywhere in GupShupGo',
        free: 'Ad-supported',
        freeType: 'limit',
        pro: '100% ad-free',
        proType: 'highlight',
      },
      {
        name: 'Themes, Wallpapers & App Icons',
        desc: 'Customise per-chat themes, gallery wallpapers, and launcher icons',
        free: 'Light, dark & presets',
        freeType: 'limit',
        pro: 'Exclusive themes, gallery & icons',
        proType: 'highlight',
      },
      {
        name: 'Bond Restore & Pro Badge',
        desc: 'Keep daily chat streaks alive and show a Pro badge on your profile',
        free: 'Points or rewarded ad',
        freeType: 'limit',
        pro: '1 free weekly restore + badge',
        proType: 'highlight',
      },
      {
        name: 'Billing Options',
        desc: 'Managed securely through Google Play in your local currency',
        free: 'Free forever',
        freeType: 'badge',
        pro: 'Weekly, Monthly, Yearly or Lifetime',
        proType: 'highlight',
      },
    ],
  },
];

export interface ProFaqItem {
  readonly question: string;
  readonly answer: string;
}

export const PRO_PAGE_FAQ: readonly ProFaqItem[] = [
  {
    question: 'Does the Free tier expire or limit core encryption?',
    answer:
      'Never. Core messaging, HD voice and video calls, offline Bluetooth mesh chat, Signal-protocol end-to-end encryption, the PIN-protected Vault, Anonymous Chat, Gup Arcade, photo & 30-second video Moments, 1 locked chat, and plain-text chat export are free forever.',
  },
  {
    question: 'What is the difference between Weekly, Monthly, Yearly, and Founder Lifetime?',
    answer:
      'Every Pro plan unlocks the exact same full feature set and removes all ads. Weekly, Monthly, and Yearly (which includes a free trial for eligible new subscribers) renew automatically through Google Play until you cancel. Founder Lifetime is a single one-time purchase with no recurring charges for the life of your account.',
  },
  {
    question: 'How does regional pricing work?',
    answer:
      'GupShupGo uses purchasing-power-parity (PPP) pricing across 174 Google Play regions so Pro stays fair in every country. The website automatically displays your local currency and lets you preview other regions; final checkout price, taxes, and free-trial eligibility are always confirmed by Google Play inside the app.',
  },
  {
    question: 'Can I try Pro features like PDF Export or Voice Transcription without subscribing?',
    answer:
      'Yes. With Taste of Pro, free users can watch a short, server-verified rewarded ad right inside the app to unlock a single styled PDF chat export or a single Voice Note Transcription — no subscription required.',
  },
  {
    question: 'How do one-time Add-On Packs work?',
    answer:
      'Inside the Pro screen you can purchase standalone consumable packs — 100 Gup AI Messages or 3 Streak Freezes — with or without a Pro subscription. Purchased credits are verified server-side and stay on your account until you use them.',
  },
  {
    question: 'How do I cancel, switch plans, or restore my purchase on a new phone?',
    answer:
      'You can switch plans or cancel any recurring subscription anytime in Google Play → Payments & subscriptions. If you reinstall GupShupGo or switch Android devices, sign in with the same Google Play account and tap Restore Purchases on the Pro screen.',
  },
  {
    question: 'Does Gup AI read my encrypted chats?',
    answer:
      'No. Your end-to-end encrypted conversations are never read by Gup AI automatically. Gup AI only processes messages you send inside its separate assistant thread, or specific voice notes / unread excerpts you explicitly ask it to transcribe or summarise.',
  },
];
