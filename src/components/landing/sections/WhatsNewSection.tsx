import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

import Pill from "@/components/Pill";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { RELEASES, formatReleaseDate, releaseAnchorId } from "@/data/changelog";
import { bandFor } from "@/data/sections";
import { cn } from "@/lib/utils";

/**
 * Homepage "Recently shipped" strip: the three newest releases from
 * `src/data/changelog.ts`, linking through to `/changelog`.
 */
export default function WhatsNewSection() {
  const recent = RELEASES.slice(0, 3);
  const oldest = RELEASES[RELEASES.length - 1];
  const band = bandFor("whats-new");
  const cardSurface = band === 0 ? "bg-layer-1" : "bg-layer-0";

  return (
    <Section id="whats-new" band={band}>
      <div className="space-y-40px">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-20px min-[680px]:flex-row min-[680px]:items-end">
          <div className="max-w-[680px] space-y-12px">
            <Pill tint={band === 0 ? "soft" : "mid"} className="gap-6px">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>What&apos;s new</span>
            </Pill>

            <SectionHeading sectionId="whats-new">Updated every few weeks</SectionHeading>

            <p className="text-16 leading-150 text-ink-secondary sm:text-18">
              {RELEASES.length} releases since {formatReleaseDate(oldest.date)}. Here&apos;s what
              shipped most recently.
            </p>
          </div>

          <Link
            to="/changelog"
            className="hidden min-[680px]:inline-flex min-h-[44px] shrink-0 items-center gap-8px rounded-pill bg-layer-2 px-20px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-brand hover:text-white"
          >
            <span>Full changelog</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 3-Release Grid */}
        <ol className="grid grid-cols-1 gap-16px sm:grid-cols-2 bp810:gap-24px bp1024:grid-cols-3">
          {recent.map((release, index) => (
            <li key={release.version}>
              <Link
                to={`/changelog#${releaseAnchorId(release.version)}`}
                className={cn(
                  "group flex h-full flex-col rounded-8 p-24px shadow-hairline-12 transition-standard hover:shadow-hairline-24",
                  cardSurface,
                  index === 0 && "ring-1 ring-brand/30",
                )}
              >
                <div className="flex items-center justify-between gap-12px">
                  <span className="font-mono text-12 font-medium text-ink-high">
                    v{release.version}
                  </span>
                  <time dateTime={release.date} className="text-12 leading-130 text-ink-secondary">
                    {formatReleaseDate(release.date)}
                  </time>
                </div>

                <h3 className="mt-20px text-18 font-medium leading-130 text-ink-high">
                  {release.title}
                </h3>

                <p className="mt-8px flex-1 text-14 leading-145 text-ink-secondary">
                  {release.summary}
                </p>

                <span className="mt-20px inline-flex items-center gap-4px text-14 font-medium text-ink-secondary transition-standard group-hover:text-ink-accent">
                  <span>Read release notes</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>

        {/* Mobile Full Changelog button */}
        <div className="flex justify-center pt-8px min-[680px]:hidden">
          <Link
            to="/changelog"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-8px rounded-pill bg-layer-2 px-20px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-brand hover:text-white"
          >
            <span>Full changelog</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
