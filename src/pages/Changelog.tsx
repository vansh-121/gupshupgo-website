import { Link } from "react-router-dom";
import { Bug, ChevronRight, ShieldCheck, Sparkles, Wrench } from "lucide-react";

import DownloadButton from "@/components/DownloadButton";
import PageContainer from "@/components/layout/PageContainer";
import SiteShell from "@/components/layout/SiteShell";
import Pill from "@/components/Pill";
import { MEASURE_CLASSES } from "@/components/Section";
import SEOHead from "@/components/seo/SEOHead";
import { PRO_LAUNCHED, SITE_URL } from "@/config/app";
import {
  RELEASES,
  formatReleaseDate,
  releaseAnchorId,
  type ChangeKind,
} from "@/data/changelog";
import { cn } from "@/lib/utils";

const KIND: Record<
  ChangeKind,
  { readonly label: string; readonly Icon: typeof Sparkles; readonly className: string }
> = {
  new: { label: "New", Icon: Sparkles, className: "text-ink-accent" },
  improved: { label: "Improved", Icon: Wrench, className: "text-ink-secondary" },
  fixed: { label: "Fixed", Icon: Bug, className: "text-ink-secondary" },
  security: {
    label: "Security",
    Icon: ShieldCheck,
    className: "text-emerald-700 dark:text-emerald-400",
  },
};

export default function Changelog() {
  const latest = RELEASES[0];
  const oldest = RELEASES[RELEASES.length - 1];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Changelog", item: `${SITE_URL}/changelog` },
    ],
  };

  return (
    <SiteShell>
      <SEOHead
        title="Changelog — What's New in GupShupGo"
        description={`Every GupShupGo Android release from v${oldest.version} to v${latest.version}: GupShupGo Pro, Gup AI, lock-screen calls, offline mesh chat, Signal E2EE, and the security fixes behind them.`}
        canonicalPath="/changelog"
        keywords={[
          "gupshupgo changelog",
          "gupshupgo release notes",
          "gupshupgo updates",
          "gupshupgo what's new",
        ]}
        jsonLd={breadcrumbSchema}
      />

      <PageContainer innerClassName="max-w-[960px]">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-24px">
          <ol className="flex items-center gap-8px text-13 leading-120 text-ink-secondary">
            <li>
              <Link
                to="/"
                className="transition-standard hover:text-ink-high hover:underline underline-offset-4"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="font-medium text-ink-high">
              Changelog
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mb-48px bp810:mb-64px">
          <div className="mb-16px">
            <Pill tint="soft">Latest: v{latest.version}</Pill>
          </div>
          <h1 className="text-h2-xs font-medium text-ink-high bp480:text-h2-sm bp810:text-h2">
            Changelog
          </h1>
          <p className={cn("mt-16px text-18 leading-145 text-ink-secondary", MEASURE_CLASSES[644])}>
            Every GupShupGo release, newest first. Small patch builds are folded into the version
            they shipped with.
          </p>
          <p className="mt-16px flex flex-wrap items-center gap-8px text-13 leading-120 text-ink-secondary">
            <span>{RELEASES.length} releases</span>
            <span aria-hidden="true">·</span>
            <span>First release {formatReleaseDate(oldest.date)}</span>
          </p>
        </header>

        {/* Release timeline */}
        <section aria-label="Release history">
          <ol className="relative">
            {/* Vertical timeline rule (desktop) */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[180px] top-8px hidden w-px bg-hairline-12 bp810:block"
            />

            {RELEASES.map((release, index) => {
              const anchorId = releaseAnchorId(release.version);
              const isLatest = index === 0;

              return (
                <li
                  key={release.version}
                  id={anchorId}
                  className="relative scroll-mt-28 pb-32px last:pb-0 bp810:grid bp810:grid-cols-[180px_1fr] bp810:gap-40px bp810:pb-48px"
                >
                  {/* Version + date */}
                  <div className="mb-12px bp810:mb-0 bp810:pr-32px bp810:pt-28px bp810:text-right">
                    <a
                      href={`#${anchorId}`}
                      className="font-mono text-14 font-medium text-ink-high underline-offset-4 hover:underline"
                    >
                      v{release.version}
                    </a>
                    <time
                      dateTime={release.date}
                      className="mt-4px block text-12 leading-130 text-ink-secondary"
                    >
                      {formatReleaseDate(release.date)}
                    </time>
                  </div>

                  {/* Dot on the timeline rule */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-[180px] top-32px hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full ring-4 ring-layer-0 bp810:block",
                      isLatest ? "bg-brand" : "bg-hairline-24",
                    )}
                  />

                  {/* Release card */}
                  <article
                    className={cn(
                      "rounded-8 bg-layer-1 p-24px shadow-hairline-12 bp810:p-32px",
                      isLatest && "ring-1 ring-brand/30",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-10px">
                      <h2 className="text-21 font-medium leading-130 text-ink-high bp810:text-25 bp810:leading-120">
                        {release.title}
                      </h2>
                      {isLatest ? <Pill tint="mid">Latest</Pill> : null}
                    </div>

                    <p className="mt-8px text-15 leading-145 text-ink-secondary">
                      {release.summary}
                    </p>

                    <div aria-hidden="true" className="my-20px h-px w-full bg-hairline-12" />

                    <ul className="space-y-12px">
                      {release.changes.map((change) => {
                        const meta = KIND[change.kind];
                        const Icon = meta.Icon;

                        return (
                          <li
                            key={change.text}
                            className="flex flex-col gap-4px text-14 leading-145 bp480:flex-row bp480:gap-12px"
                          >
                            <span
                              className={cn(
                                "mt-2px inline-flex w-[92px] shrink-0 items-center gap-6px text-12 font-medium leading-120",
                                meta.className,
                              )}
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              {meta.label}
                            </span>
                            <span className="min-w-0 flex-1 text-ink-high">
                              {change.text}
                              {change.pro && PRO_LAUNCHED ? (
                                <span className="ml-8px inline-flex items-center rounded-pill bg-pill-mid px-8px py-2px align-middle text-11 font-medium leading-100 text-pill-mid-fg">
                                  Pro
                                </span>
                              ) : null}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>

          {/* Feedback prompt */}
          <p className="mt-48px text-center text-14 leading-140 text-ink-secondary">
            Found a bug or want a feature?{" "}
            <Link
              to="/contact"
              className="text-ink-high underline underline-offset-4 transition-standard hover:text-ink-accent"
            >
              Contact our team
            </Link>{" "}
            or visit the{" "}
            <Link
              to="/support"
              className="text-ink-high underline underline-offset-4 transition-standard hover:text-ink-accent"
            >
              Support Centre
            </Link>
            .
          </p>
        </section>

        {/* Closing download CTA */}
        <section
          aria-labelledby="changelog-cta-heading"
          className="mt-56px rounded-8 bg-layer-tint p-28px text-center shadow-hairline-12 bp810:p-40px"
        >
          <h2
            id="changelog-cta-heading"
            className="text-21 font-medium leading-130 text-ink-high bp810:text-25"
          >
            Try the latest GupShupGo release
          </h2>
          <p className="mx-auto mt-8px max-w-[500px] text-15 leading-145 text-ink-secondary">
            End-to-end encrypted messaging, HD calls, offline mesh chat, and Gup AI — free to
            download on Android.
          </p>
          <div className="mt-24px flex flex-wrap items-center justify-center gap-12px">
            <DownloadButton variant="primary">Get GupShupGo on Google Play</DownloadButton>
            {PRO_LAUNCHED ? (
              <Link
                to="/pro"
                className="inline-flex min-h-[44px] items-center rounded-pill bg-layer-0 px-20px text-14 font-medium text-ink-high shadow-hairline-12 transition-standard hover:bg-layer-1"
              >
                Explore GupShupGo Pro
              </Link>
            ) : null}
          </div>
        </section>
      </PageContainer>
    </SiteShell>
  );
}
