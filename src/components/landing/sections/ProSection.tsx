import Pill from "@/components/Pill";
import Section, { MEASURE_CLASSES } from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import ProPricingCards from "@/components/pro/ProPricingCards";
import { bandFor } from "@/data/sections";
import { cn } from "@/lib/utils";

/**
 * GupShupGo Pro landing section — modeled on Locksy Pro's two-card pricing
 * layout using GupShupGo's Nova token system.
 *
 * Band comes from `bandFor("pro")` (currently band 1 with `PRO_LAUNCHED = true`),
 * so cards sit on `bg-layer-0` and read as raised in both light and dark themes.
 */
export default function ProSection() {
  const band = bandFor("pro");
  const cardSurface = band === 0 ? "bg-layer-1" : "bg-layer-0";

  return (
    <Section id="pro" band={band}>
      <Reveal className={cn(MEASURE_CLASSES[644], "mx-auto text-center")}>
        <Pill tint="soft">GupShupGo Pro</Pill>
        <SectionHeading sectionId="pro" className="mt-16px">
          Free forever. Go Pro when you want more.
        </SectionHeading>
        <p className="mt-20px text-lead text-ink-secondary">
          Core encrypted messaging, HD calls, offline Bluetooth mesh, and the Vault are free for
          everyone. Upgrade inside the Android app to go 100% ad-free and remove every limit.
        </p>
      </Reveal>

      <Reveal className="mt-48px">
        <ProPricingCards cardSurface={cardSurface} />
      </Reveal>
    </Section>
  );
}
