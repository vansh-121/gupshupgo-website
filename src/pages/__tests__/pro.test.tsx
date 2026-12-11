import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";

import ProPage from "@/pages/ProPage";
import { PLAY_STORE_URL, PRO_ANDROID_INTENT_URL } from "@/config/app";
import {
  PRO_ADDONS,
  PRO_COMPARISON_CATEGORIES,
  PRO_PAGE_FAQ,
  PRO_PLANS,
} from "@/data/proBenefits";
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
});
