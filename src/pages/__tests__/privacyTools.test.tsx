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

    // Tool 2: Generate strong passphrase — uses true wordlist entropy (~67 bits), not inflated char length
    fireEvent.click(screen.getByTestId("generate-passphrase-btn"));
    expect((screen.getByTestId("secret-strength-input") as HTMLInputElement).value.length).toBeGreaterThan(20);
    expect(screen.getByTestId("secret-strength-label").textContent).toBe("Very Strong");
    const generatedBits = parseInt(screen.getByTestId("secret-entropy-bits").textContent ?? "0", 10);
    expect(generatedBits).toBeGreaterThanOrEqual(65);
    expect(generatedBits).toBeLessThanOrEqual(72);

    // Tool 3: Change call quality mode
    const beforeCall = screen.getByTestId("call-data-result").textContent;
    fireEvent.change(screen.getByTestId("call-mode-select"), { target: { value: "voice" } });
    expect(screen.getByTestId("call-data-result").textContent).not.toBe(beforeCall);
  });

  it("rates repeated characters, periodic patterns, sequences, and repeated words as Weak", () => {
    renderWithProviders(<PrivacyTools />, { route: "/tools" });
    const input = screen.getByTestId("secret-strength-input") as HTMLInputElement;

    // 30 repeated 'a' characters must NEVER look strong
    fireEvent.change(input, { target: { value: "a".repeat(30) } });
    expect(screen.getByTestId("secret-strength-label").textContent).toBe("Weak");
    expect(parseInt(screen.getByTestId("secret-entropy-bits").textContent ?? "999", 10)).toBeLessThanOrEqual(10);

    // Periodic pattern
    fireEvent.change(input, { target: { value: "abababababababab" } });
    expect(screen.getByTestId("secret-strength-label").textContent).toBe("Weak");

    // Long ascending sequence
    fireEvent.change(input, { target: { value: "1234567890123456" } });
    expect(screen.getByTestId("secret-strength-label").textContent).toBe("Weak");

    // Repeated words from the generator's own list
    fireEvent.change(input, { target: { value: "amber-amber-amber-amber-amber-amber" } });
    expect(screen.getByTestId("secret-strength-label").textContent).toBe("Weak");
  });
});
