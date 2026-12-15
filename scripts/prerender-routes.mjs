#!/usr/bin/env node
/**
 * Build-time static route HTML generator.
 *
 * Emits a route-specific `dist/<route>/index.html` for every public page in
 * `sitemap.xml` with its own unique <title>, <meta name="description">,
 * self-referencing <link rel="canonical">, Open Graph/Twitter metadata, and
 * rich <noscript> semantic content so crawlers (Googlebot, Mediapartners-Google
 * for AdSense, social scrapers) never see a duplicate empty SPA shell.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_ORIGIN = 'https://www.gupshupgo.app';
const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(projectRoot, 'dist');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Static metadata & summary HTML for non-blog public routes. */
const STATIC_ROUTES = [
  {
    path: '/pro',
    title: 'GupShupGo Pro — Ad-Free Messaging, Expanded AI & Unlimited Privacy | GupShupGo',
    description:
      'Compare Free Core vs GupShupGo Pro with regional PPP pricing across 174 countries. Remove all ads and unlock 100 Gup AI messages/day, unlimited Voice Transcription, Catch-Up summaries, Unlimited Chat Lock, Ghost Status, and Founder Lifetime.',
    heading: 'GupShupGo Pro — Simple, Honest Plans. Free Core Forever.',
    body: '<p>Core end-to-end encrypted messaging, HD calls, offline Bluetooth mesh, and the Secret Vault are free forever. Upgrade to GupShupGo Pro via Google Play (Weekly, Monthly, Yearly with a free trial, or a one-time Founder Lifetime pass) for a 100% ad-free experience, 100 Gup AI messages/day, unlimited Voice Transcription and Catch-Up summaries, Unlimited Biometric Chat Lock, Ghost Status, 90-second HD Moments, Screen Sharing, and styled PDF chat export.</p>',
  },
  {
    path: '/tools',
    title: 'Free Privacy & Messaging Tools — Audit, PIN Strength & Call Data Calculator | GupShupGo',
    description:
      'Free 100% browser-side privacy utilities: Messaging Privacy & Metadata Risk Checker, Argon2id Vault PIN & Passphrase Strength Analyzer, and Voice & Video Call Data Usage Calculator.',
    heading: 'Free Privacy & Messaging Tools',
    body: '<p>Three browser-based utilities that run 100% locally on your device: (1) Messaging Privacy &amp; Metadata Risk Checker to audit WhatsApp, Telegram, Signal, SMS, Instagram DM, and GupShupGo; (2) Vault PIN &amp; Passphrase Strength Analyzer comparing Argon2id vs fast hash brute-force resistance with a secure generator; (3) Voice &amp; Video Call Data Usage Calculator for Opus voice, 480p, 720p HD, 1080p, and Screen Sharing.</p>',
  },
  {
    path: '/changelog',
    title: "Changelog — What's New in GupShupGo",
    description:
      'Every GupShupGo Android release from v1.0.0 to v1.2.5: GupShupGo Pro, Gup AI, lock-screen calls, offline mesh chat, Signal E2EE, and the security fixes behind them.',
    heading: 'GupShupGo Changelog',
    body: '<p>Every GupShupGo Android release, newest first — from v1.0.0 to v1.2.5 including GupShupGo Pro, Voice Note Transcription and Catch-Up AI summaries, Biometric Chat Lock, Deep Links, Native Lock-Screen Incoming Calls, 16-language localization, Send Any File up to 64 MB, View Once media, Offline Mesh Mode, and default Signal-protocol end-to-end encryption.</p>',
  },
  {
    path: '/compare',
    title: 'Compare GupShupGo vs WhatsApp & Telegram — Private Android Messaging',
    description:
      'Side-by-side comparisons of GupShupGo against WhatsApp and Telegram covering default end-to-end encryption, offline mesh chat, metadata privacy, HD calls, and local Vault security.',
    heading: 'Compare GupShupGo With Other Messengers',
    body: '<p>Honest, feature-by-feature comparisons of GupShupGo against WhatsApp and Telegram — covering default Signal-protocol end-to-end encryption, offline Bluetooth and Wi-Fi Direct mesh messaging, zero-knowledge Vault protection, adaptive HD video calls, and metadata minimization.</p>',
  },
  {
    path: '/gupshupgo-vs-whatsapp',
    title: 'GupShupGo vs WhatsApp — Privacy, Offline Mesh & Feature Comparison',
    description:
      'Detailed comparison of GupShupGo vs WhatsApp on Android: Signal-protocol E2EE, metadata collection, offline Bluetooth mesh messaging, zero-knowledge Vault, HD calls, and anonymous chat.',
    heading: 'GupShupGo vs WhatsApp: Complete Privacy & Feature Comparison',
    body: '<p>Both GupShupGo and WhatsApp use the Signal protocol for message encryption, but GupShupGo goes further with offline Bluetooth and Wi-Fi Direct mesh chat, a zero-knowledge Argon2id Secret Vault, anonymous 1-on-1 chat without sharing your phone number, and no Meta advertising graph.</p>',
  },
  {
    path: '/gupshupgo-vs-telegram',
    title: 'GupShupGo vs Telegram — Default Encryption & Offline Chat Comparison',
    description:
      'Compare GupShupGo vs Telegram on Android: always-on Signal E2EE vs opt-in Secret Chats, offline Bluetooth mesh messaging, HD video calls, and on-device Vault security.',
    heading: 'GupShupGo vs Telegram: Default Encryption & Privacy Comparison',
    body: '<p>Unlike Telegram, where standard cloud chats and group chats are stored unencrypted on servers, GupShupGo encrypts every chat, photo, video, and call end-to-end by default with the Signal protocol — and works offline over Bluetooth and Wi-Fi Direct when the internet drops.</p>',
  },
  {
    path: '/blog',
    title: 'GupShupGo Blog — Privacy Guides, Offline Mesh & Messaging Security',
    description:
      'In-depth guides on Signal-protocol end-to-end encryption, offline Bluetooth mesh texting, low-bandwidth HD video calling, anonymous chat safety, and private WhatsApp alternatives.',
    heading: 'Privacy, Offline Mesh & Modern Communication Guides',
    body: '<p>Practical, research-backed guides on messaging privacy, Signal-protocol encryption, texting without internet or cell service, locking private Android chats, low-bandwidth HD video calling, and staying safe in anonymous chats.</p>',
  },
  {
    path: '/about',
    title: 'About GupShupGo — Private Messaging, Built in India',
    description:
      'GupShupGo is a private, end-to-end encrypted messaging app for Android. Learn who builds it, the privacy principles behind it, and why offline chat matters.',
    heading: 'About GupShupGo',
    body: '<p>GupShupGo is built by an independent team on a simple belief: staying in touch with the people you care about should never cost you your privacy. Every message, photo, and call is end-to-end encrypted by default with the Signal protocol, and offline mesh chat keeps conversations alive even without cell service.</p>',
  },
  {
    path: '/faq',
    title: 'GupShupGo FAQ — Privacy, Encryption, Pro Billing, Calls & Offline Chat',
    description:
      'Answers to the most common questions about GupShupGo: Signal encryption, the Vault, GupShupGo Pro, offline nearby chat, HD video calls, anonymous chat, and account deletion.',
    heading: 'Frequently Asked Questions',
    body: '<p>Answers covering getting started, GupShupGo Pro subscriptions and one-time add-on packs, Signal-protocol end-to-end encryption, the zero-knowledge Vault, offline Bluetooth mesh chat, Gup AI, HD calls, and account data export or deletion.</p>',
  },
  {
    path: '/support',
    title: 'GupShupGo Support & Help Centre — Guides, FAQ & Contact',
    description:
      'Get help with GupShupGo: troubleshooting notifications, offline mesh discovery, Google Play Pro purchase restoration, video call quality, and direct email support.',
    heading: 'Support & Help Centre',
    body: '<p>Browse help topics, quick troubleshooting steps for notifications, offline mesh chat, Google Play Pro billing, and video calling, or reach our support team directly by email.</p>',
  },
  {
    path: '/contact',
    title: 'Contact GupShupGo — Support, Privacy Inquiries & Feedback',
    description:
      'Contact the GupShupGo team for technical support, privacy requests, billing help, bug reports, or partnership inquiries.',
    heading: 'Contact GupShupGo',
    body: '<p>Have a question, bug report, privacy inquiry, or feedback? Reach the GupShupGo team directly via our contact form or support email.</p>',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — GupShupGo | How We Protect Your Data',
    description:
      'See how GupShupGo protects your data with Signal-protocol end-to-end encryption, local Argon2id Vault storage, Google Play billing verification, and zero message tracking.',
    heading: 'Privacy Policy',
    body: '<p>Detailed explanation of what data GupShupGo collects, how Signal-protocol end-to-end encryption and the local Argon2id Vault protect your chats, third-party services (Firebase, Agora, Google Play Billing, AdMob, and website AdSense), and your CCPA/CPRA and GDPR privacy rights.</p>',
  },
  {
    path: '/terms',
    title: 'Terms of Service — GupShupGo | Usage Terms & Conditions',
    description:
      'Review the terms and conditions for using GupShupGo encrypted messaging, HD calls, offline mesh chat, GupShupGo Pro subscriptions, and add-on packs.',
    heading: 'Terms of Service',
    body: '<p>Usage terms, eligibility, acceptable use, content ownership, GupShupGo Pro recurring subscriptions and Founder Lifetime terms via Google Play Billing, MIT open-source license disclosure, and account termination rules.</p>',
  },
  {
    path: '/delete-account',
    title: 'Delete Your GupShupGo Account — Data Removal Steps',
    description:
      'Learn how to permanently delete your GupShupGo account instantly in-app or by email, what data is removed, and how to export your data beforehand.',
    heading: 'Delete Account',
    body: '<p>Step-by-step instructions to delete your GupShupGo account instantly inside the Android app under Settings → Delete account or via email request, plus full details on deleted data, retention schedules, and data export.</p>',
  },
];

/**
 * Extract blog post slugs, titles, metaDescriptions, excerpts, and first section
 * headings directly from `src/data/blogPosts.ts` without needing a TS compiler.
 */
async function extractBlogRoutes() {
  const src = await readFile(join(projectRoot, 'src', 'data', 'blogPosts.ts'), 'utf8');
  const routes = [];
  const postChunks = src.split(/\n\s*\{\s*\n\s*slug:\s*"/).slice(1);

  for (const chunk of postChunks) {
    const slugMatch = chunk.match(/^([^"]+)"/);
    const titleMatch = chunk.match(/title:\s*"([^"]+)"/);
    const descMatch = chunk.match(/metaDescription:\s*"([^"]+)"/);
    const excerptMatch = chunk.match(/excerpt:\s*"([^"]+)"/);
    if (!slugMatch || !titleMatch) continue;

    const slug = slugMatch[1];
    const title = titleMatch[1];
    const description = descMatch ? descMatch[1] : excerptMatch ? excerptMatch[1] : title;
    const excerpt = excerptMatch ? excerptMatch[1] : description;

    // Collect up to 6 section headings for rich crawlable outline
    const headings = [...chunk.matchAll(/heading:\s*"([^"]+)"/g)]
      .slice(0, 6)
      .map((m) => `<li>${escapeHtml(m[1])}</li>`)
      .join('');

    routes.push({
      path: `/blog/${slug}`,
      title: `${title} — GupShupGo Blog`,
      description,
      heading: title,
      body: `<p>${escapeHtml(excerpt)}</p>${headings ? `<h2>In this guide</h2><ul>${headings}</ul>` : ''}`,
    });
  }
  return routes;
}

function renderRouteHtml(template, route) {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);

  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  );
  html = html.replace(
    /(<link\s+rel="alternate"\s+hreflang="(?:en|en-IN|x-default)"\s+href=")[^"]*("\s*\/>)/g,
    `$1${canonicalUrl}$2`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  );

  // Replace the generic <noscript> fallback with route-specific semantic content
  const routeNoscript = `<noscript>
    <main style="max-width:800px;margin:40px auto;padding:0 20px;font-family:system-ui,sans-serif;line-height:1.6;">
      <p><a href="/">GupShupGo Home</a> · <a href="/pro">Pro</a> · <a href="/tools">Free Privacy Tools</a> · <a href="/compare">Compare</a> · <a href="/blog">Blog</a></p>
      <h1>${escapeHtml(route.heading)}</h1>
      ${route.body}
    </main>
  </noscript>`;

  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, routeNoscript);
  return html;
}

async function main() {
  const template = await readFile(join(distDir, 'index.html'), 'utf8');
  const blogRoutes = await extractBlogRoutes();
  const allRoutes = [...STATIC_ROUTES, ...blogRoutes];

  for (const route of allRoutes) {
    const outFile = join(distDir, route.path.replace(/^\//, ''), 'index.html');
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(outFile, renderRouteHtml(template, route), 'utf8');
  }

  console.log(`Pre-rendered ${allRoutes.length} static route HTML files into dist/.`);
}

main().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
