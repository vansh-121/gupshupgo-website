/**
 * Shared app-wide configuration constants.
 *
 * Single source of truth for the Android package name, the Play Store listing
 * URL, the canonical site origin, and the platform availability label.
 * `DownloadButton.tsx` is the only module that imports `PLAY_STORE_URL`.
 */
export const PACKAGE_NAME = 'com.gupshupgo.app';
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}`;
export const SITE_URL = 'https://www.gupshupgo.app';
export const PLATFORM_LABEL = 'Available on Android';

/**
 * Android intent URI that opens GupShupGo's in-app Pro screen directly
 * (`https://www.gupshupgo.app/open/pro`) when installed, and automatically
 * falls back to Google Play when the app is not installed.
 */
export const PRO_ANDROID_INTENT_URL =
  `intent://www.gupshupgo.app/open/pro#Intent;scheme=https;package=${PACKAGE_NAME};` +
  `S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`;

/** True when running in an Android mobile browser. */
export function isAndroidBrowser(): boolean {
  return typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
}

/**
 * Support inbox shown on the contact, support, and account-deletion pages.
 *
 * Kept here so the address lives in exactly one place instead of being hardcoded
 * across pages. Swap this for a role alias (e.g. support@gupshupgo.app) once one
 * exists — nothing else needs to change.
 */
export const SUPPORT_EMAIL = 'support@gupshupgo.app';

/**
 * Single build-time gate for every GupShupGo Pro surface on this site.
 *
 * Mirrors the Android app's `pro_enabled` Remote Config flag. When `true`,
 * every Pro surface on the site — the Pro section, the Pro feature card and
 * its nav link, the Pro badges, and the Pro FAQ answers — is rendered.
 */
export const PRO_LAUNCHED = true;
