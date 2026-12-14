import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Crown,
  Infinity as InfinityIcon,
  Lock,
  Minus,
  Plus,
  Radio,
  Shield,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import DownloadButton from "@/components/DownloadButton";
import Pill from "@/components/Pill";
import PageContainer from "@/components/layout/PageContainer";
import SiteShell from "@/components/layout/SiteShell";
import { MEASURE_CLASSES } from "@/components/Section";
import SEOHead from "@/components/seo/SEOHead";
import ProPricingCards from "@/components/pro/ProPricingCards";
import { PACKAGE_NAME, SITE_URL } from "@/config/app";
import {
  PRO_COMPARISON_CATEGORIES,
  PRO_PAGE_FAQ,
  type FreeCellType,
  type ProCellType,
} from "@/data/proBenefits";
import { cn } from "@/lib/utils";

const TRUST_STRIP = [
  {
    Icon: InfinityIcon,
    title: "Flexible Plans + Lifetime",
    body: "Choose Weekly, Monthly, Yearly (with a free trial), or a one-time Founder Lifetime pass with zero renewals.",
  },
  {
    Icon: ShieldCheck,
    title: "Zero-Risk Free Tier",
    body: "Signal E2EE, HD calls, offline mesh, the Vault, and 30s photo/video Moments are free forever — no card needed.",
  },
  {
    Icon: Sparkles,
    title: "Taste of Pro (Rewarded Ads)",
    body: "Not ready to subscribe? Watch a short rewarded ad anytime to unlock a single styled PDF export or Voice Transcription.",
  },
  {
    Icon: Zap,
    title: "Secure Google Play Billing",
    body: "Localized pricing in your currency, instant activation, one-tap Restore Purchases, and easy cancellation in Google Play.",
  },
] as const;

const SHARED_GUARANTEES = [
  {
    Icon: Lock,
    title: "Same Signal Protocol Cryptography",
    body: "End-to-end encryption on every personal chat, voice note, media file, and call on both tiers. Upgrading never buys “better” encryption.",
  },
  {
    Icon: Shield,
    title: "Zero-Knowledge PIN Vault",
    body: "Your Vault stays encrypted locally on your device using Argon2id key derivation — nobody, including us, can reset or read it.",
  },
  {
    Icon: Radio,
    title: "100% Offline Bluetooth & Wi-Fi Mesh",
    body: "Off-grid peer-to-peer messaging works identically on Free and Pro, with zero internet, zero mobile data, and zero SIM required.",
  },
  {
    Icon: CheckCircle2,
    title: "No Data Selling, Ever",
    body: "We never read your encrypted conversations or contacts to build ad profiles. Free ads respect your regional UMP privacy consent, and Pro removes every ad.",
  },
] as const;

function FreeCell({ type, value }: { type: FreeCellType; value: string }) {
  if (type === "check") {
    return (
      <span className="inline-flex items-center gap-8px text-14 leading-140 text-ink-high">
        <span
          className="inline-flex h-20px w-20px shrink-0 items-center justify-center rounded-full bg-layer-2"
          aria-hidden="true"
        >
          <Check className="h-3 w-3 text-ink-high" />
        </span>
        <span>{value}</span>
      </span>
    );
  }
  if (type === "limit") {
    return (
      <span className="inline-flex items-center rounded-pill bg-layer-2 px-10px py-4px text-12 leading-130 text-ink-secondary shadow-hairline-12">
        {value}
      </span>
    );
  }
  if (type === "cross") {
    return (
      <span className="inline-flex items-center gap-6px text-14 leading-140 text-ink-secondary/75">
        <Minus className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Not included</span>
      </span>
    );
  }
  return <span className="text-14 font-medium leading-140 text-ink-high">{value}</span>;
}

function ProCell({ type, value }: { type: ProCellType; value: string }) {
  if (type === "highlight") {
    return (
      <span className="inline-flex items-center rounded-pill bg-pill-soft px-10px py-4px text-12 font-medium leading-130 text-pill-soft-fg">
        {value}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-8px text-14 font-medium leading-140 text-ink-high">
      <span
        className="inline-flex h-20px w-20px shrink-0 items-center justify-center rounded-full bg-pill-soft"
        aria-hidden="true"
      >
        <Check className="h-3 w-3 text-pill-soft-fg" />
      </span>
      <span>{value}</span>
    </span>
  );
}

export default function ProPage() {
  const playListingUrl = `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "GupShupGo Pro",
      applicationCategory: "CommunicationApplication",
      operatingSystem: "Android 8.0 and up",
      description:
        "GupShupGo Pro removes all ads and unlocks expanded Gup AI, unlimited Voice Transcription and Catch-Up summaries, Unlimited Chat Lock, Ghost Status, HD & 90s Moments, unlimited voice notes, Screen Sharing, styled PDF export, custom wallpapers & icons, and weekly Bond Restore.",
      url: `${SITE_URL}/pro`,
      downloadUrl: playListingUrl,
      installUrl: playListingUrl,
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "GupShupGo Pro", item: `${SITE_URL}/pro` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PRO_PAGE_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <SiteShell>
      <SEOHead
        title="GupShupGo Pro — Ad-Free Messaging, Expanded Gup AI & Lifetime Pass"
        description="Compare GupShupGo Free Core vs. GupShupGo Pro. Enjoy Signal E2EE, HD calls, and offline mesh free forever — or upgrade via Google Play (Weekly, Monthly, Yearly with free trial, or Founder Lifetime) to go 100% ad-free and remove every limit."
        canonicalPath="/pro"
        jsonLd={jsonLd}
      />

      {/* ── Page Hero (Locksy-style centered hero) ─────────────────────── */}
      <section className="bg-layer-0 pb-48px pt-96px bp810:pb-64px bp810:pt-128px">
        <PageContainer pagePadding={false}>
          <nav aria-label="Breadcrumb" className="mb-24px flex justify-center">
            <ol className="flex flex-wrap items-center justify-center gap-8px text-14 leading-140 text-ink-secondary">
              <li>
                <Link to="/" className="transition-standard hover:text-ink-high">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-ink-high" aria-current="page">
                GupShupGo Pro
              </li>
            </ol>
          </nav>

          <div className="mx-auto max-w-[760px] text-center">
            <Pill tint="soft">Google Play Billing · Free Trial + Founder Lifetime</Pill>
            <h1 className="mt-20px text-h1-xs font-medium text-ink-high bp480:text-h1-sm bp810:text-h1">
              Simple, Honest Plans.{" "}
              <span className="text-ink-accent">Free Core Forever.</span>
            </h1>
            <p className={cn(MEASURE_CLASSES[644], "mx-auto mt-20px text-lead text-ink-secondary")}>
              Get end-to-end encrypted messaging, HD calls, offline Bluetooth mesh, and the Secret
              Vault free forever. Upgrade to GupShupGo Pro inside the app — Weekly, Monthly, Yearly
              with a free trial, or a one-time Founder Lifetime pass — to go 100% ad-free and unlock
              every limit.
            </p>

            <div className="mt-28px flex flex-wrap items-center justify-center gap-x-24px gap-y-12px text-14 leading-140 text-ink-high">
              <span className="inline-flex items-center gap-8px">
                <Crown className="h-4 w-4 text-ink-accent" aria-hidden="true" />
                100% Ad-Free Experience
              </span>
              <span className="inline-flex items-center gap-8px">
                <InfinityIcon className="h-4 w-4 text-ink-accent" aria-hidden="true" />
                Weekly · Monthly · Yearly · Lifetime
              </span>
              <span className="inline-flex items-center gap-8px">
                <Sparkles className="h-4 w-4 text-ink-accent" aria-hidden="true" />
                One-Time Add-On Packs Available
              </span>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ── Side-by-Side Pricing Cards + Add-Ons ───────────────────────── */}
      <section aria-labelledby="pro-plans-heading" className="bg-layer-1 py-64px bp810:py-80px">
        <PageContainer pagePadding={false}>
          <h2 id="pro-plans-heading" className="sr-only">
            Free Core vs GupShupGo Pro plans
          </h2>
          <ProPricingCards onProPage cardSurface="bg-layer-0" />
        </PageContainer>
      </section>

      {/* ── 4-Card Trust & Guarantees Strip ────────────────────────────── */}
      <section aria-labelledby="pro-trust-heading" className="bg-layer-0 py-64px bp810:py-80px">
        <PageContainer pagePadding={false}>
          <h2 id="pro-trust-heading" className="sr-only">
            Why upgrade to GupShupGo Pro
          </h2>
          <div className="grid gap-16px sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STRIP.map(({ Icon, title, body }) => (
              <div
                key={title}
                className="rounded-8 bg-layer-1 p-24px shadow-hairline-12"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-40px w-40px items-center justify-center rounded-8 bg-pill-soft text-pill-soft-fg"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-16px text-16 font-medium leading-130 text-ink-high">{title}</h3>
                <p className="mt-8px text-14 leading-140 text-ink-secondary">{body}</p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ── Full Categorized Side-by-Side Comparison Matrix ────────────── */}
      <section
        id="compare"
        aria-labelledby="pro-compare-heading"
        className="bg-layer-1 py-64px bp810:py-96px"
      >
        <PageContainer pagePadding={false}>
          <div className={cn(MEASURE_CLASSES[644], "mx-auto text-center")}>
            <Pill tint="soft">Side-by-Side Comparison</Pill>
            <h2
              id="pro-compare-heading"
              className="mt-16px text-h2-xs font-medium text-ink-high bp480:text-h2-sm bp810:text-h2"
            >
              Compare Free Core vs. GupShupGo Pro
            </h2>
            <p className="mt-16px text-lead text-ink-secondary">
              Free is not a crippled demo — it runs the exact same Signal encryption and offline
              mesh. Here is every feature and limit side by side.
            </p>
          </div>

          <div className="mt-48px overflow-hidden rounded-8 bg-layer-0 shadow-hairline-12-elevated">
            {/* Mobile swipe hint */}
            <div className="flex items-center justify-between border-b border-hairline-divider px-20px py-10px text-12 text-ink-secondary bp810:hidden">
              <span>Feature Breakdown</span>
              <span className="font-medium text-ink-high">Swipe to compare →</span>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[640px] bp810:min-w-0">
                {/* Table Header */}
                <div className="grid grid-cols-12 border-b border-hairline-divider px-24px py-16px text-14 font-medium">
                  <div className="col-span-6 text-ink-secondary">Features &amp; Capabilities</div>
                  <div className="col-span-3 text-center text-ink-secondary bp810:text-left">
                    Free Core
                  </div>
                  <div className="col-span-3 text-center text-ink-high bp810:text-left">
                    GupShupGo Pro
                  </div>
                </div>

                {/* Category Groups */}
                {PRO_COMPARISON_CATEGORIES.map((category) => (
                  <div key={category.name}>
                    <div className="border-b border-hairline-divider bg-layer-1 px-24px py-12px">
                      <h3 className="text-14 font-medium leading-130 text-ink-high">
                        {category.name}
                      </h3>
                      <p className="mt-2px text-12 leading-130 text-ink-secondary">
                        {category.description}
                      </p>
                    </div>

                    {category.features.map((feature) => (
                      <div
                        key={feature.name}
                        className="grid grid-cols-12 items-center border-b border-hairline-divider px-24px py-16px last:border-b-0"
                      >
                        <div className="col-span-6 pr-16px">
                          <div className="text-14 font-medium leading-130 text-ink-high">
                            {feature.name}
                          </div>
                          <div className="mt-4px text-12 leading-140 text-ink-secondary">
                            {feature.desc}
                          </div>
                        </div>

                        <div className="col-span-3 flex items-center justify-center bp810:justify-start">
                          <FreeCell type={feature.freeType} value={feature.free} />
                        </div>

                        <div className="col-span-3 flex items-center justify-center bp810:justify-start">
                          <ProCell type={feature.proType} value={feature.pro} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ── Foundational Privacy Model (What Both Tiers Share) ─────────── */}
      <section
        aria-labelledby="pro-shared-heading"
        className="bg-layer-0 py-64px bp810:py-96px"
      >
        <PageContainer pagePadding={false}>
          <div className="rounded-8 bg-layer-1 p-24px shadow-hairline-12-elevated bp810:p-48px">
            <div className="max-w-[680px]">
              <Pill tint="soft">Foundational Privacy Model</Pill>
              <h2
                id="pro-shared-heading"
                className="mt-16px text-h2-xs font-medium text-ink-high bp480:text-h2-sm"
              >
                Encryption is Never Compromised for Free Users
              </h2>
              <p className="mt-16px text-16 leading-140 text-ink-secondary">
                Paying for GupShupGo Pro removes ads and unlocks productivity, AI, and media
                superpowers. It does not buy “better” encryption — both tiers run on the exact same
                Signal-protocol privacy foundation.
              </p>
            </div>

            <div className="mt-32px grid gap-16px sm:grid-cols-2">
              {SHARED_GUARANTEES.map(({ Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-8 bg-layer-0 p-24px shadow-hairline-12"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-40px w-40px items-center justify-center rounded-8 bg-pill-soft text-pill-soft-fg"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-16px text-16 font-medium leading-130 text-ink-high">
                    {title}
                  </h3>
                  <p className="mt-8px text-14 leading-140 text-ink-secondary">{body}</p>
                </div>
              ))}
            </div>

            <div className="mt-32px flex flex-col items-start justify-between gap-12px border-t border-hairline-divider pt-24px sm:flex-row sm:items-center">
              <p className="text-14 leading-140 text-ink-secondary">
                Want the full details on encryption, billing, and data handling?
              </p>
              <Link
                to="/privacy"
                className="inline-flex items-center gap-6px text-14 font-medium text-ink-accent underline-offset-4 transition-standard hover:underline"
              >
                Read our Privacy Policy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ── Sticky-Sidebar Pro FAQ ─────────────────────────────────────── */}
      <section
        id="pro-faq"
        aria-labelledby="pro-faq-heading"
        className="bg-layer-1 py-64px bp810:py-96px"
      >
        <PageContainer
          pagePadding={false}
          innerClassName="grid gap-40px lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-64px"
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Pill tint="soft">Frequently Asked Questions</Pill>
            <h2
              id="pro-faq-heading"
              className="mt-16px text-h2-xs font-medium text-ink-high bp480:text-h2-sm"
            >
              GupShupGo Pro &amp; Billing FAQ
            </h2>
            <p className="mt-16px text-16 leading-140 text-ink-secondary">
              Everything you need to know about plans, free trials, Founder Lifetime, add-on packs,
              and Google Play Billing.
            </p>
          </div>

          <div className="divide-y divide-hairline-divider border-y border-hairline-divider">
            {PRO_PAGE_FAQ.map(({ question, answer }, idx) => (
              <details key={question} open={idx === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-16px py-20px text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-16 font-medium leading-130 text-ink-high bp810:text-19">
                    {question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-28px w-28px shrink-0 items-center justify-center rounded-full bg-layer-0 text-ink-secondary shadow-hairline-12 transition-transform duration-200 group-open:rotate-45"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <div className="pb-20px pr-36px text-14 leading-140 text-ink-secondary bp810:text-16">
                  {answer}
                </div>
              </details>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ── Final Conversion CTA ───────────────────────────────────────── */}
      <section className="bg-layer-0 py-64px bp810:py-96px">
        <PageContainer pagePadding={false}>
          <div className="relative overflow-hidden rounded-8 bg-layer-1 px-24px py-48px text-center shadow-hairline-12-elevated ring-1 ring-brand/30 bp810:px-48px bp810:py-64px">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand"
            />
            <div className="mx-auto max-w-[640px]">
              <Pill tint="soft">Available on Android</Pill>
              <h2 className="mt-20px text-h2-xs font-medium text-ink-high bp480:text-h2-sm bp810:text-h2">
                Ready for Ad-Free, Unlimited Private Messaging?
              </h2>
              <p className="mt-16px text-lead text-ink-secondary">
                Download GupShupGo free from Google Play and upgrade to Pro anytime inside the app
                — Weekly, Monthly, Yearly with a free trial, or Founder Lifetime.
              </p>

              <div className="mt-32px flex flex-col items-center justify-center gap-12px sm:flex-row">
                <DownloadButton variant="hero" deepLink="pro" className="w-full sm:w-auto">
                  Get GupShupGo Pro
                </DownloadButton>
                <Link
                  to="/compare"
                  className="inline-flex min-h-[56px] w-full items-center justify-center gap-8px rounded-pill bg-layer-2 px-24px text-16 font-medium leading-100 text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-3 sm:w-auto"
                >
                  Compare vs WhatsApp &amp; Telegram
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-20px text-12 leading-130 text-ink-secondary">
                Signal E2EE by default · Offline Bluetooth mesh · Managed via Google Play Billing
              </p>
            </div>
          </div>
        </PageContainer>
      </section>
    </SiteShell>
  );
}
