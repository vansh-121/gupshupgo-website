import { describe, expect, it } from "vitest";
import { fireEvent, screen } from "@testing-library/react";

import Changelog from "@/pages/Changelog";
import WhatsNewSection from "@/components/landing/sections/WhatsNewSection";
import { RELEASES, formatReleaseDate, releaseAnchorId } from "@/data/changelog";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("Changelog (/changelog)", () => {
  it("renders a single h1 inside shell landmarks with no skipped heading levels", () => {
    renderWithProviders(<Changelog />, { route: "/changelog" });

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((el) =>
      Number(el.tagName.slice(1)),
    );
    expect(headings[0]).toBe(1);
    for (let i = 1; i < headings.length; i += 1) {
      expect(headings[i] - headings[i - 1]).toBeLessThanOrEqual(1);
    }
  });

  it("renders every release in newest-first order with anchor links and formatted dates", () => {
    renderWithProviders(<Changelog />, { route: "/changelog" });

    const latest = RELEASES[0];
    expect(latest.version).toBe("1.2.5");
    expect(screen.getByText(`Latest: v${latest.version}`)).toBeInTheDocument();
    expect(screen.getByText("Latest")).toBeInTheDocument();
    expect(screen.getByText(`${RELEASES.length} releases`)).toBeInTheDocument();

    for (const release of RELEASES) {
      const anchor = releaseAnchorId(release.version);
      const item = document.getElementById(anchor);
      expect(item).not.toBeNull();
      expect(screen.getByRole("heading", { name: release.title })).toBeInTheDocument();
      expect(screen.getAllByText(formatReleaseDate(release.date)).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("exposes Changelog navigation links in header and footer", () => {
    renderWithProviders(<Changelog />, { route: "/changelog" });

    fireEvent.click(screen.getByRole("button", { name: /Resources/i }));
    const changelogLinks = screen.getAllByRole("link", { name: /Changelog/i });
    expect(changelogLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of changelogLinks) {
      expect(link).toHaveAttribute("href", "/changelog");
    }
  });
});

describe("WhatsNewSection (homepage changelog strip)", () => {
  it("renders the three newest releases linking to /changelog anchors and full changelog", () => {
    renderWithProviders(<WhatsNewSection />, { route: "/" });

    expect(screen.getByRole("heading", { name: /Updated every few weeks/i })).toBeInTheDocument();
    const fullLinks = screen.getAllByRole("link", { name: /Full changelog/i });
    expect(fullLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of fullLinks) {
      expect(link).toHaveAttribute("href", "/changelog");
    }

    for (const release of RELEASES.slice(0, 3)) {
      const cardLink = screen.getByRole("link", { name: new RegExp(release.title, "i") });
      expect(cardLink).toHaveAttribute("href", `/changelog#${releaseAnchorId(release.version)}`);
    }
  });
});
