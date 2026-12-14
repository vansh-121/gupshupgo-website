import { describe, expect, it } from "vitest";
import { fireEvent, screen } from "@testing-library/react";

import PrivacyTools from "@/pages/PrivacyTools";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("PrivacyTools (/tools)", () => {
  it("renders a single h1 inside shell landmarks with all three utilities", () => {
    renderWithProviders(<PrivacyTools />, { route: "/tools" });

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: /Messaging Privacy & Metadata Risk Checker/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Vault PIN & Passphrase Strength Analyzer/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Voice & Video Call Data Usage Calculator/i })).toBeInTheDocument();
  });

  it("updates privacy score, PIN strength, and call data estimate interactively", () => {
    renderWithProviders(<PrivacyTools />, { route: "/tools" });

    // Tool 1: Privacy audit toggles
    const scoreBefore = screen.getByTestId("privacy-audit-score").textContent;
    fireEvent.click(screen.getByRole("button", { name: "GupShupGo" }));
    expect(screen.getByTestId("privacy-audit-score").textContent).not.toBe(scoreBefore);

    // Tool 2: Generate strong passphrase
    fireEvent.click(screen.getByTestId("generate-passphrase-btn"));
    expect((screen.getByTestId("secret-strength-input") as HTMLInputElement).value.length).toBeGreaterThan(10);
    expect(screen.getByTestId("secret-strength-label").textContent).toBe("Very Strong");

    // Tool 3: Change call quality mode
    const beforeCall = screen.getByTestId("call-data-result").textContent;
    fireEvent.change(screen.getByTestId("call-mode-select"), { target: { value: "voice" } });
    expect(screen.getByTestId("call-data-result").textContent).not.toBe(beforeCall);
  });
});
