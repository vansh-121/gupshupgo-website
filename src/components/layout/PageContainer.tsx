import type { ReactNode } from "react";

import { MEASURE_CLASSES, type TextMeasure } from "@/components/Section";
import { cn } from "@/lib/utils";

export interface PageContainerProps {
  readonly children: ReactNode;
  /**
   * Optional reading-column measure inside the canonical 1199px page frame
   * (e.g. `809` for legal/FAQ/support prose routes). When omitted, content
   * spans the full 1199px frame — identical to `Section` and `SiteFooter`.
   */
  readonly measure?: TextMeasure;
  /** Extra classes on the outer full-bleed gutter wrapper. */
  readonly className?: string;
  /** Extra classes on the inner aligned container. */
  readonly innerClassName?: string;
  /**
   * Adds standard top/bottom page clearance below the fixed Pill_Nav header.
   * Set to `false` when the caller supplies its own section vertical padding
   * (such as banded multi-section pages like `/pro`).
   */
  readonly pagePadding?: boolean;
}

/**
 * Canonical page-width frame shared by every inner route so every page lines up
 * pixel-for-pixel with the homepage `Section` wrapper and `SiteFooter`:
 *
 *   outer gutter: `px-20px bp810:px-36px`
 *   outer track:  `max-w-[1320px]`
 *   inner track:  `max-w-[1199px]` (or `MEASURE_CLASSES[measure]` centered within it)
 */
export default function PageContainer({
  children,
  measure,
  className,
  innerClassName,
  pagePadding = true,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "w-full px-20px bp810:px-36px",
        pagePadding && "pb-64px pt-96px bp810:pb-96px bp810:pt-128px",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <div
          className={cn(
            "mx-auto w-full max-w-[1199px] min-w-0",
            measure && MEASURE_CLASSES[measure],
            innerClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
