import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";

import ProPage from "@/pages/ProPage";
import { PLAY_STORE_URL, PRO_ANDROID_INTENT_URL } from "@/config/app";
import { getRegionPricing, SUPPORTED_PRICING_REGIONS } from "@/data/pppPricing";
import {
  PRO_ADDONS,
  PRO_COMPARISON_CATEGORIES,
  PRO_PAGE_FAQ,
  PRO_PLANS,
} from "@/data/proBenefits";
import { _resetEdgeRegionCacheForTests } from "@/lib/pricingRegion";
import { renderWithProviders } from "@/test/renderWithProviders";

function readJsonLd(): Array<Record<string, unknown>> {
  const el = document.querySelector('script[data-dynamic-seo="true"]');
  if (!el?.textContent) return [];
  const parsed = JSON.parse(el.textContent);
  return Array.isArray(parsed) ? parsed : [parsed];
}

function mainText(): string {
  return (document.querySelector("main")?.textContent ?? "").replace(/\s+/g, " ").trim();
}

describe("GupShupGo Pro page (/pro)", () => {
  it("renders a single h1 inside the shared shell landmarks with no skipped heading levels", () => {
    renderWithProviders(<ProPage />, { route: "/pro" });

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);

    const headings = Array.from(document.querySelectorAll("main h1, main h2, main h3, main h4")).map(
      (el) => Number(el.tagName.slice(1)),
    );
    for (let i = 1; i < headings.length; i += 1) {
      expect(headings[i] - headings[i - 1]).toBeLessThanOrEqual(1);
    }
  });

  it("displays Free and Pro cards, all 4 Google Play plans, and one-time add-on packs", () => {
    renderWithProviders(<ProPage />, { route: "/pro" });

    expect(screen.getByTestId("pro-card-free")).toBeInTheDocument();
    expect(screen.getByTestId("pro-card-upgrade")).toBeInTheDocument();
    expect(screen.getByTestId("pro-addons-strip")).toBeInTheDocument();

    const text = mainText();
    for (const plan of PRO_PLANS) {
      expect(text, `missing plan: ${plan.name}`).toContain(plan.name);
    }
    for (const addon of PRO_ADDONS) {
      expect(text, `missing add-on: ${addon.name}`).toContain(addon.name);
    }
  });

  it("renders every categorized comparison row and FAQ question", () => {
    renderWithProviders(<ProPage />, { route: "/pro" });
    const text = mainText();

    for (const category of PRO_COMPARISON_CATEGORIES) {
      expect(text, `missing category: ${category.name}`).toContain(category.name);
      for (const row of category.features) {
        expect(text, `missing comparison row: ${row.name}`).toContain(row.name);
      }
    }

    for (const item of PRO_PAGE_FAQ) {
      expect(text, `missing FAQ: ${item.question}`).toContain(item.question);
    }
  });

  it("exposes Google Play download CTAs and injects SoftwareApplication, BreadcrumbList & FAQPage JSON-LD", () => {
    renderWithProviders(<ProPage />, { route: "/pro" });

    const ctas = screen.getAllByTestId("download-cta");
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    expect(ctas.every((cta) => cta.getAttribute("href")?.includes("play.google.com"))).toBe(true);

    const types = readJsonLd().map((node) => String(node["@type"]));
    expect(types).toContain("SoftwareApplication");
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("FAQPage");
  });

  it("keeps the compare toggle inside the comparison container and builds an Android Pro deep link with Play Store fallback", () => {
    renderWithProviders(<ProPage />, { route: "/pro" });

    const container = screen.getByTestId("pro-comparison-container");
    const toggle = screen.getByTestId("pro-compare-toggle");
    expect(container.contains(toggle)).toBe(true);

    expect(PRO_ANDROID_INTENT_URL).toContain("intent://www.gupshupgo.app/open/pro#Intent");
    expect(PRO_ANDROID_INTENT_URL).toContain("package=com.gupshupgo.app");
    expect(PRO_ANDROID_INTENT_URL).toContain(
      `S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)}`,
    );
  });

  afterEach(() => {
    window.localStorage.clear();
    _resetEdgeRegionCacheForTests();
    vi.restoreAllMocks();
  });

  it("loads all 174 PPP regions and switches exact prices between US, India, and Pakistan", () => {
    expect(SUPPORTED_PRICING_REGIONS).toHaveLength(174);
    expect(getRegionPricing("US")).toMatchObject({
      currency: "USD",
      weekly: 1.49,
      monthly: 4.99,
      yearly: 39.99,
      lifetime: 119.99,
      aiCredits100: 2.49,
      freezePack3: 1.49,
    });
    expect(getRegionPricing("IN")).toMatchObject({
      currency: "INR",
      weekly: 29,
      monthly: 99,
      yearly: 799,
      lifetime: 2499,
      aiCredits100: 49,
      freezePack3: 29,
    });
    expect(getRegionPricing("PK")).toMatchObject({
      currency: "PKR",
      weekly: 99,
      monthly: 325,
      yearly: 2599,
      lifetime: 8199,
      aiCredits100: 199,
      freezePack3: 99,
    });

    renderWithProviders(<ProPage />, { route: "/pro" });
    const select = screen.getByTestId("pricing-region-select") as HTMLSelectElement;

    fireEvent.change(select, { target: { value: "US" } });
    expect(screen.getByTestId("pro-plan-monthly").textContent).toContain("$4.99");
    expect(screen.getByTestId("pro-plan-yearly").textContent).toContain("$39.99");
    expect(screen.getByTestId("pro-plan-lifetime").textContent).toContain("$119.99");

    fireEvent.change(select, { target: { value: "IN" } });
    expect(screen.getByTestId("pro-plan-weekly").textContent).toContain("₹29");
    expect(screen.getByTestId("pro-plan-monthly").textContent).toContain("₹99");
    expect(screen.getByTestId("pro-plan-yearly").textContent).toContain("₹799");
    expect(screen.getByTestId("pro-plan-lifetime").textContent).toContain("₹2,499");
    expect(screen.getByTestId("pro-addon-ai-credits-100").textContent).toContain("₹49");

    fireEvent.change(select, { target: { value: "PK" } });
    expect(screen.getByTestId("pro-plan-monthly").textContent).toContain("325");
    expect(screen.getByTestId("pro-plan-yearly").textContent).toContain("2,599");
    expect(screen.getByTestId("pro-plan-lifetime").textContent).toContain("8,199");
  });

  it("auto-detects visitor country from the first-party /api/region edge endpoint", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ country: "PK" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    renderWithProviders(<ProPage />, { route: "/pro" });

    await waitFor(() => {
      expect(screen.getByTestId("pro-plan-monthly").textContent).toContain("325");
    });
    expect(screen.getByTestId("pro-plan-lifetime").textContent).toContain("8,199");
  });
});
