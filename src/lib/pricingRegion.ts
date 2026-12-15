import { useCallback, useEffect, useMemo, useState } from "react";

import {
  DEFAULT_PRICING_REGION,
  PPP_PRICING_TABLE,
  SUPPORTED_PRICING_REGIONS,
  getRegionPricing,
  type RegionPricing,
} from "@/data/pppPricing";

const STORAGE_KEY = "gsg_pricing_region";

/**
 * Common IANA timezone -> ISO-3166-1 alpha-2 country mapping for instant,
 * zero-flash regional detection before the first-party `/api/region` edge
 * header check resolves (and as an offline / local-dev fallback).
 */
const TIMEZONE_TO_REGION: Readonly<Record<string, string>> = {
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Karachi": "PK",
  "Asia/Dhaka": "BD",
  "Asia/Colombo": "LK",
  "Asia/Kathmandu": "NP",
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Asia/Qatar": "QA",
  "Asia/Kuwait": "KW",
  "Asia/Bahrain": "BH",
  "Asia/Muscat": "OM",
  "Asia/Singapore": "SG",
  "Asia/Kuala_Lumpur": "MY",
  "Asia/Jakarta": "ID",
  "Asia/Makassar": "ID",
  "Asia/Jayapura": "ID",
  "Asia/Manila": "PH",
  "Asia/Bangkok": "TH",
  "Asia/Ho_Chi_Minh": "VN",
  "Asia/Saigon": "VN",
  "Asia/Tokyo": "JP",
  "Asia/Seoul": "KR",
  "Asia/Hong_Kong": "HK",
  "Asia/Taipei": "TW",
  "Asia/Jerusalem": "IL",
  "Europe/Istanbul": "TR",
  "Asia/Istanbul": "TR",
  "Europe/London": "GB",
  "Europe/Dublin": "IE",
  "Europe/Berlin": "DE",
  "Europe/Paris": "FR",
  "Europe/Madrid": "ES",
  "Europe/Rome": "IT",
  "Europe/Amsterdam": "NL",
  "Europe/Brussels": "BE",
  "Europe/Vienna": "AT",
  "Europe/Zurich": "CH",
  "Europe/Stockholm": "SE",
  "Europe/Oslo": "NO",
  "Europe/Copenhagen": "DK",
  "Europe/Helsinki": "FI",
  "Europe/Warsaw": "PL",
  "Europe/Prague": "CZ",
  "Europe/Budapest": "HU",
  "Europe/Bucharest": "RO",
  "Europe/Sofia": "BG",
  "Europe/Athens": "GR",
  "Europe/Lisbon": "PT",
  "Europe/Kyiv": "UA",
  "Europe/Kiev": "UA",
  "Europe/Moscow": "RU",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Phoenix": "US",
  "America/Anchorage": "US",
  "Pacific/Honolulu": "US",
  "America/Detroit": "US",
  "America/Indiana/Indianapolis": "US",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/Edmonton": "CA",
  "America/Winnipeg": "CA",
  "America/Halifax": "CA",
  "America/Montreal": "CA",
  "America/Mexico_City": "MX",
  "America/Cancun": "MX",
  "America/Monterrey": "MX",
  "America/Sao_Paulo": "BR",
  "America/Fortaleza": "BR",
  "America/Recife": "BR",
  "America/Argentina/Buenos_Aires": "AR",
  "America/Bogota": "CO",
  "America/Lima": "PE",
  "America/Santiago": "CL",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Australia/Brisbane": "AU",
  "Australia/Perth": "AU",
  "Australia/Adelaide": "AU",
  "Pacific/Auckland": "NZ",
  "Africa/Lagos": "NG",
  "Africa/Johannesburg": "ZA",
  "Africa/Nairobi": "KE",
  "Africa/Cairo": "EG",
  "Africa/Casablanca": "MA",
  "Africa/Accra": "GH",
};

/** Popular regions shown first in the region selector dropdown. */
export const POPULAR_PRICING_REGIONS: readonly string[] = [
  "IN",
  "US",
  "PK",
  "GB",
  "DE",
  "CA",
  "AU",
  "AE",
  "SG",
  "BR",
  "ID",
  "PH",
  "NG",
  "JP",
  "BD",
];

let cachedEdgeRegionPromise: Promise<string | null> | null = null;
let cachedEdgeRegionValue: string | null | undefined = undefined;

export function isSupportedPricingRegion(code: string | null | undefined): code is string {
  if (!code) return false;
  const normalized = code.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(PPP_PRICING_TABLE, normalized);
}

/**
 * Synchronously detect a best-effort starting region from timezone or browser
 * locale so prices render immediately with zero layout shift.
 */
export function detectInitialBrowserRegion(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && Object.prototype.hasOwnProperty.call(TIMEZONE_TO_REGION, tz)) {
      const candidate = TIMEZONE_TO_REGION[tz];
      if (isSupportedPricingRegion(candidate)) return candidate;
    }
  } catch {
    // Ignore Intl errors in restricted environments
  }

  try {
    const langs =
      typeof navigator !== "undefined"
        ? [...(navigator.languages ?? []), navigator.language].filter(Boolean)
        : [];
    for (const lang of langs) {
      const match = lang.match(/[-_]([A-Za-z]{2})\b/);
      if (match && isSupportedPricingRegion(match[1])) {
        return match[1].toUpperCase();
      }
    }
  } catch {
    // Ignore navigator access errors
  }

  return DEFAULT_PRICING_REGION;
}

function readStoredRegion(): string | null {
  try {
    if (typeof window === "undefined") return null;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isSupportedPricingRegion(saved) ? saved.toUpperCase() : null;
  } catch {
    return null;
  }
}

function writeStoredRegion(region: string | null): void {
  try {
    if (typeof window === "undefined") return;
    if (region) {
      window.localStorage.setItem(STORAGE_KEY, region);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage may be unavailable in private browsing
  }
}

/**
 * Fetch the visitor's country code from our first-party `/api/region` edge
 * endpoint (reads `x-vercel-ip-country` / `cf-ipcountry` request headers).
 *
 * In local `vite dev` only (tree-shaken out of production builds), browser VPN
 * extensions do not proxy Node's outbound requests on localhost, so we query a
 * CORS-enabled country endpoint directly from the browser so VPN testing works.
 */
export async function fetchRequestRegion(): Promise<string | null> {
  if (cachedEdgeRegionValue !== undefined) return cachedEdgeRegionValue;
  if (typeof window === "undefined" || typeof fetch !== "function") {
    return null;
  }
  if (!cachedEdgeRegionPromise) {
    const endpoint =
      import.meta.env.DEV && import.meta.env.MODE !== "test"
        ? "https://api.country.is/"
        : "/api/region";

    cachedEdgeRegionPromise = fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const contentType = res.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) return null;
        const data = (await res.json()) as { country?: unknown };
        const code = typeof data?.country === "string" ? data.country.toUpperCase() : null;
        const valid = isSupportedPricingRegion(code) ? code : null;
        cachedEdgeRegionValue = valid;
        return valid;
      })
      .catch(() => {
        cachedEdgeRegionValue = null;
        return null;
      });
  }
  return cachedEdgeRegionPromise;
}

/** Reset cached edge result (for unit tests). */
export function _resetEdgeRegionCacheForTests(): void {
  cachedEdgeRegionPromise = null;
  cachedEdgeRegionValue = undefined;
}

let cachedRegionNames: Intl.DisplayNames | null | undefined = undefined;

export function getRegionDisplayName(regionCode: string): string {
  const code = regionCode.trim().toUpperCase();
  if (cachedRegionNames === undefined) {
    try {
      cachedRegionNames =
        typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function"
          ? new Intl.DisplayNames(["en"], { type: "region" })
          : null;
    } catch {
      cachedRegionNames = null;
    }
  }
  try {
    return cachedRegionNames?.of(code) ?? code;
  } catch {
    return code;
  }
}

/**
 * Format a numeric PPP price using `Intl.NumberFormat` with narrow currency
 * symbols (`₹99`, `$4.99`, `£3.49`, `€3.49`, `PKR 325`). Whole numbers drop
 * trailing `.00` while fractional prices keep two decimals.
 */
export function formatRegionalPrice(amount: number, currency: string): string {
  const isWhole = Number.isInteger(amount);
  const fractionDigits = isWhole ? 0 : 2;
  const locale = currency === "INR" ? "en-IN" : "en-US";

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(amount);
  } catch {
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(amount);
    } catch {
      const formattedNumber = amount.toLocaleString(locale, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      });
      return `${currency} ${formattedNumber}`;
    }
  }
}

export interface RegionalPricingState {
  readonly region: string;
  readonly regionName: string;
  readonly pricing: RegionPricing;
  readonly yearlySavingsPercent: number;
  readonly isManual: boolean;
  readonly setRegion: (regionCode: string) => void;
  readonly resetToAuto: () => void;
  readonly formatPrice: (amount: number) => string;
}

function readQueryRegion(): string | null {
  try {
    if (typeof window === "undefined") return null;
    const param = new URLSearchParams(window.location.search).get("region");
    return isSupportedPricingRegion(param) ? param.toUpperCase() : null;
  } catch {
    return null;
  }
}

export function useRegionalPricing(): RegionalPricingState {
  const [manualRegion, setManualRegion] = useState<string | null>(
    () => readQueryRegion() ?? readStoredRegion(),
  );
  const [autoRegion, setAutoRegion] = useState<string>(() => detectInitialBrowserRegion());

  useEffect(() => {
    if (manualRegion) return;
    let active = true;
    void fetchRequestRegion().then((edgeRegion) => {
      if (active && edgeRegion) {
        setAutoRegion(edgeRegion);
      }
    });
    return () => {
      active = false;
    };
  }, [manualRegion]);

  const region = manualRegion ?? autoRegion;
  const pricing = useMemo(() => getRegionPricing(region), [region]);
  const regionName = useMemo(() => getRegionDisplayName(region), [region]);

  const yearlySavingsPercent = useMemo(() => {
    const annualAtMonthly = pricing.monthly * 12;
    if (annualAtMonthly <= 0) return 0;
    return Math.max(0, Math.round((1 - pricing.yearly / annualAtMonthly) * 100));
  }, [pricing.monthly, pricing.yearly]);

  const setRegion = useCallback((nextRegion: string) => {
    if (!isSupportedPricingRegion(nextRegion)) return;
    const normalized = nextRegion.toUpperCase();
    setManualRegion(normalized);
    writeStoredRegion(normalized);
  }, []);

  const resetToAuto = useCallback(() => {
    setManualRegion(null);
    writeStoredRegion(null);
    cachedEdgeRegionPromise = null;
    cachedEdgeRegionValue = undefined;
  }, []);

  const formatPrice = useCallback(
    (amount: number) => formatRegionalPrice(amount, pricing.currency),
    [pricing.currency],
  );

  return {
    region,
    regionName,
    pricing,
    yearlySavingsPercent,
    isManual: manualRegion !== null,
    setRegion,
    resetToAuto,
    formatPrice,
  };
}

export { SUPPORTED_PRICING_REGIONS };
