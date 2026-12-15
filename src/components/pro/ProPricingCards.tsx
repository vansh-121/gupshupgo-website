import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Crown,
  Flame,
  Globe,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import DownloadButton from "@/components/DownloadButton";
import Pill from "@/components/Pill";
import {
  FREE_CARD_FEATURES,
  PRO_ADDONS,
  PRO_CARD_FEATURES,
  PRO_PLANS,
  type ProPlanOption,
} from "@/data/proBenefits";
import {
  POPULAR_PRICING_REGIONS,
  SUPPORTED_PRICING_REGIONS,
  getRegionDisplayName,
  useRegionalPricing,
} from "@/lib/pricingRegion";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE_COUNT = 7;

export interface ProPricingCardsProps {
  /**
   * When true (on the dedicated `/pro` page), omits the link to `/pro` below
   * the cards since the user is already on that page.
   */
  readonly onProPage?: boolean;
  /** Surface class for the cards so they stay raised against the parent band. */
  readonly cardSurface?: string;
  readonly className?: string;
}

/**
 * Side-by-side Free vs. GupShupGo Pro comparison block + Pro Plan Options + Add-On Packs.
 *
 * - Every checklist row `i` on Free pairs head-to-head with row `i` on Pro.
 * - Free limits / missing Pro perks render with `-` (`Minus`) vs highlighted
 *   `✓` (`Check`) on Pro so the upgrade difference stands out immediately.
 * - The "Compare all features" / "Show fewer features" toggle lives inside the
 *   comparison block itself (directly under the two columns), keeping the
 *   layout cohesive and responsive on every viewport.
 * - The Pro CTA deep-links directly into the Android app's Pro screen when
 *   installed, automatically falling back to Google Play when not installed.
 */
export default function ProPricingCards({
  onProPage = false,
  cardSurface = "bg-layer-0",
  className,
}: ProPricingCardsProps) {
  const [showAll, setShowAll] = useState(false);
  const {
    region,
    regionName,
    pricing,
    yearlySavingsPercent,
    isManual,
    setRegion,
    resetToAuto,
    formatPrice,
  } = useRegionalPricing();

  const visibleFree = showAll
    ? FREE_CARD_FEATURES
    : FREE_CARD_FEATURES.slice(0, INITIAL_VISIBLE_COUNT);
  const visiblePro = showAll
    ? PRO_CARD_FEATURES
    : PRO_CARD_FEATURES.slice(0, INITIAL_VISIBLE_COUNT);

  const totalCount = FREE_CARD_FEATURES.length;

  const regionOptions = useMemo(() => {
    const popularSet = new Set(POPULAR_PRICING_REGIONS);
    const popular = POPULAR_PRICING_REGIONS.map((code) => ({
      code,
      label: getRegionDisplayName(code),
    }));
    const others = SUPPORTED_PRICING_REGIONS.filter((code) => !popularSet.has(code))
      .map((code) => ({ code, label: getRegionDisplayName(code) }))
      .sort((a, b) => a.label.localeCompare(b.label));
    return { popular, others };
  }, []);

  const planPriceFor = (id: ProPlanOption["id"]): { price: string; suffix: string } => {
    switch (id) {
      case "weekly":
        return { price: formatPrice(pricing.weekly), suffix: "/ wk" };
      case "monthly":
        return { price: formatPrice(pricing.monthly), suffix: "/ mo" };
      case "yearly":
        return { price: formatPrice(pricing.yearly), suffix: "/ yr" };
      case "lifetime":
        return { price: formatPrice(pricing.lifetime), suffix: "once" };
    }
  };

  const addonPriceFor = (id: string): string =>
    id === "ai-credits-100"
      ? formatPrice(pricing.aiCredits100)
      : formatPrice(pricing.freezePack3);

  return (
    <div className={cn("mx-auto w-full max-w-[880px]", className)}>
      {/* Compact region / currency selector bar */}
      <div className="mb-16px flex flex-wrap items-center justify-between gap-12px">
        <p className="inline-flex items-center gap-6px text-13 leading-140 text-ink-secondary">
          <Globe className="h-4 w-4 shrink-0 text-ink-accent" aria-hidden="true" />
          <span>
            Local Google Play pricing for{" "}
            <strong className="font-medium text-ink-high">{regionName}</strong> ({pricing.currency})
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-8px">
          {isManual ? (
            <button
              type="button"
              onClick={resetToAuto}
              className="text-12 font-medium text-ink-accent underline-offset-4 transition-standard hover:underline"
            >
              Auto-detect
            </button>
          ) : null}
          <label className="inline-flex min-w-0 items-center gap-8px text-13 text-ink-secondary">
            <span className="sr-only">Select country or region for pricing</span>
            <select
              data-testid="pricing-region-select"
              aria-label="Pricing country or region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className={cn(
                "h-9 w-full max-w-[220px] min-w-0 cursor-pointer rounded-8 px-12px text-13 font-medium leading-100 text-ink-high shadow-hairline-12 transition-standard focus:outline-none focus:ring-2 focus:ring-brand/40",
                cardSurface,
              )}
            >
              <optgroup label="Popular regions">
                {regionOptions.popular.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label} ({opt.code})
                  </option>
                ))}
              </optgroup>
              <optgroup label="All regions (174)">
                {regionOptions.others.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label} ({opt.code})
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>
      </div>

      {/* Unified responsive Free vs Pro comparison container */}
      <div
        data-testid="pro-comparison-container"
        className={cn(
          "overflow-hidden rounded-8 shadow-hairline-12-elevated",
          cardSurface,
        )}
      >
        <div className="grid items-stretch bp810:grid-cols-2">
          {/* Free card */}
          <div
            data-testid="pro-card-free"
            className="flex flex-col border-b border-hairline-divider p-24px bp810:border-b-0 bp810:border-r bp810:p-28px"
          >
            <div className="flex flex-wrap items-center justify-between gap-12px">
              <p className="text-14 font-medium leading-140 text-ink-secondary">Free Core</p>
              <Pill tint="mid">Free forever</Pill>
            </div>

            <p className="mt-16px flex flex-wrap items-baseline gap-8px">
              <span className="text-h2-xs font-medium text-ink-high">
                {formatPrice(0)}
              </span>
              <span className="text-14 leading-140 text-ink-secondary">forever</span>
            </p>
            <p className="mt-8px text-14 leading-140 text-ink-secondary bp810:min-h-[40px]">
              Full Signal-protocol encryption, HD calls, offline Bluetooth mesh, and the Vault — no
              card required.
            </p>

            <div className="mt-20px">
              <DownloadButton
                variant="header"
                className="h-11 w-full justify-center bg-layer-2 px-20px text-14 text-ink-high shadow-hairline-12 hover:bg-layer-3 dark:bg-layer-2 dark:text-ink-high dark:hover:bg-layer-3 sm:w-full"
              >
                Download Free on Google Play
              </DownloadButton>
            </div>

            <div aria-hidden="true" className="my-24px h-px w-full bg-hairline-12" />

            <ul className="space-y-12px">
              {visibleFree.map((item) => (
                <li
                  key={item.title}
                  className={cn(
                    "flex items-start gap-12px text-14 leading-140",
                    item.included ? "text-ink-high" : "text-ink-secondary/80",
                  )}
                >
                  {item.included ? (
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-high/80"
                      aria-hidden="true"
                    />
                  ) : (
                    <Minus
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-secondary/60"
                      aria-hidden="true"
                    />
                  )}
                  <span className="min-w-0">
                    {item.title}
                    {!item.included && <span className="sr-only"> (limited or not in free)</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro card */}
          <div
            data-testid="pro-card-upgrade"
            className="relative flex flex-col p-24px bp810:p-28px"
          >
            {/* Subtle top brand accent bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand"
            />

            <div className="flex flex-wrap items-center justify-between gap-12px">
              <p className="inline-flex items-center gap-8px text-14 font-medium leading-140 text-ink-high">
                <Crown className="h-4 w-4 text-ink-accent" aria-hidden="true" />
                GupShupGo Pro
              </p>
              <Pill tint="soft">Free trial · Lifetime pass</Pill>
            </div>

            <p
              data-testid="pro-card-price"
              className="mt-16px flex flex-wrap items-baseline gap-x-8px gap-y-4px"
            >
              <span className="text-h2-xs font-medium text-ink-high">
                {formatPrice(pricing.monthly)}
              </span>
              <span className="text-14 leading-140 text-ink-secondary">/ month</span>
            </p>
            <p className="mt-8px text-14 leading-140 text-ink-secondary bp810:min-h-[40px]">
              Or {formatPrice(pricing.yearly)}/yr
              {yearlySavingsPercent > 0 ? ` (save ${yearlySavingsPercent}%)` : ""} with a free
              trial, or {formatPrice(pricing.lifetime)} Founder Lifetime.
            </p>

            <div className="mt-20px">
              <DownloadButton
                variant="hero"
                deepLink="pro"
                className="h-11 w-full justify-center px-20px text-14 sm:w-full"
              >
                Get GupShupGo Pro
              </DownloadButton>
            </div>

            <div aria-hidden="true" className="my-24px h-px w-full bg-hairline-12" />

            <ul className="space-y-12px">
              {visiblePro.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-12px text-14 leading-140 text-ink-high"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-accent"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Inline comparison footer bar — lives inside the comparison table */}
        <div className="flex flex-col items-center justify-between gap-12px border-t border-hairline-divider bg-layer-1 px-20px py-12px bp810:flex-row bp810:px-28px">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            data-testid="pro-compare-toggle"
            className="inline-flex min-h-[44px] items-center gap-8px text-14 font-medium leading-140 text-ink-high transition-standard hover:text-ink-accent"
          >
            <span>
              {showAll ? "Show fewer features" : `Compare all ${totalCount} features`}
            </span>
            <ChevronDown
              className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")}
              aria-hidden="true"
            />
          </button>

          {!onProPage ? (
            <Link
              to="/pro"
              className="inline-flex min-h-[44px] items-center gap-6px text-14 font-medium leading-140 text-ink-accent underline-offset-4 transition-standard hover:underline"
            >
              See full Pro matrix &amp; FAQ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : (
            <a
              href="#compare"
              className="inline-flex min-h-[44px] items-center gap-6px text-14 font-medium leading-140 text-ink-accent underline-offset-4 transition-standard hover:underline"
            >
              Jump to full feature matrix
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Flexible Pro Plans strip — 4 equal padded cards with exact regional prices */}
      <div
        data-testid="pro-plans-strip"
        className={cn(
          "mt-20px rounded-8 p-24px shadow-hairline-12 bp810:p-28px",
          cardSurface,
        )}
      >
        <div className="flex flex-col justify-between gap-8px bp810:flex-row bp810:items-baseline">
          <h3 className="text-19 font-medium leading-130 text-ink-high">
            Four ways to unlock GupShupGo Pro
          </h3>
          <p className="text-12 leading-130 text-ink-secondary">
            {regionName} ({pricing.currency}) · Managed via Google Play
          </p>
        </div>

        <div className="mt-20px grid gap-12px sm:grid-cols-2 bp810:grid-cols-4">
          {PRO_PLANS.map((plan) => {
            const { price, suffix } = planPriceFor(plan.id);
            const badgeText =
              plan.id === "yearly" && yearlySavingsPercent > 0
                ? `Save ${yearlySavingsPercent}%`
                : plan.badge;
            return (
              <div
                key={plan.id}
                data-testid={`pro-plan-${plan.id}`}
                className={cn(
                  "flex min-w-0 flex-col rounded-8 p-16px shadow-hairline-12",
                  plan.highlight ? "bg-pill-soft/60 ring-1 ring-brand/30" : "bg-layer-1",
                )}
              >
                <div className="flex items-center">
                  <span
                    className={cn(
                      "inline-flex rounded-pill px-8px py-4px text-11 font-medium leading-100",
                      plan.highlight
                        ? "bg-pill-soft text-pill-soft-fg"
                        : "bg-layer-2 text-ink-secondary",
                    )}
                  >
                    {badgeText}
                  </span>
                </div>

                <p className="mt-12px truncate text-14 font-medium leading-130 text-ink-high">
                  {plan.name}
                </p>

                <p className="mt-8px flex flex-wrap items-baseline gap-x-4px gap-y-2px tabular-nums">
                  <span className="text-19 font-medium leading-110 text-ink-high bp1024:text-21">
                    {price}
                  </span>
                  <span className="text-12 leading-130 text-ink-secondary">{suffix}</span>
                </p>

                <p className="mt-8px text-12 leading-130 text-ink-secondary">{plan.cadence}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* One-time add-on packs strip */}
      <div
        data-testid="pro-addons-strip"
        className={cn(
          "mt-16px rounded-8 p-24px shadow-hairline-12 bp810:p-28px",
          cardSurface,
        )}
      >
        <div>
          <p className="text-12 font-medium uppercase leading-130 tracking-wider text-ink-accent">
            No subscription required
          </p>
          <h3 className="mt-4px text-19 font-medium leading-130 text-ink-high">
            One-Time Add-On Packs &amp; Taste of Pro
          </h3>
          <p className="mt-8px text-14 leading-140 text-ink-secondary">
            Need extra AI messages or streak protection without subscribing? Top up inside the app,
            or watch a short rewarded ad to unlock a single PDF export or Voice Transcription free.
          </p>
        </div>

        <div className="mt-20px grid gap-12px bp810:grid-cols-2">
          {PRO_ADDONS.map((addon, index) => {
            const Icon = index === 0 ? Sparkles : Flame;
            return (
              <div
                key={addon.id}
                data-testid={`pro-addon-${addon.id}`}
                className="flex items-start gap-12px rounded-8 bg-layer-1 p-16px shadow-hairline-12"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-36px w-36px shrink-0 items-center justify-center rounded-8 bg-pill-soft text-pill-soft-fg"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-8px">
                    <p className="text-16 font-medium leading-130 text-ink-high">{addon.name}</p>
                    <span className="shrink-0 text-16 font-medium leading-130 text-ink-accent">
                      {addonPriceFor(addon.id)}
                    </span>
                  </div>
                  <p className="mt-6px text-14 leading-140 text-ink-secondary">{addon.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Google Play billing trust note */}
      <p className="mt-20px flex flex-wrap items-center justify-center gap-x-8px gap-y-4px text-center text-12 leading-130 text-ink-secondary">
        <ShieldCheck className="h-4 w-4 shrink-0 text-ink-accent" aria-hidden="true" />
        <span>
          Billed via Google Play · Final price &amp; local taxes confirmed at checkout · See our{" "}
          <Link
            to="/terms"
            className="text-ink-high underline underline-offset-4 transition-standard hover:text-ink-accent"
          >
            subscription terms
          </Link>
        </span>
      </p>
    </div>
  );
}
