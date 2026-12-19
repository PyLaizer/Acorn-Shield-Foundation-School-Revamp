import { BookOpen, Clock, ShieldCheck, Stethoscope } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { TRUST_PILLARS, type TrustPillar } from "@/data/home";

const PILLAR_ICONS = {
  "book-open": BookOpen,
  "shield-check": ShieldCheck,
  stethoscope: Stethoscope,
  clock: Clock,
} as const;

function getToneClasses(tone: TrustPillar["tone"]) {
  return tone === "gold" ? "bg-gold-soft text-navy" : "bg-forest-soft text-forest";
}

export function TrustStripSection() {
  return (
    <section aria-label="Key School Highlights" className="border-b border-border-subtle bg-white py-8">
      <Container>
        <StaggerContainer className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <StaggerItem key={pillar.id}>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getToneClasses(
                      pillar.tone,
                    )}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-[15px] font-semibold leading-snug text-navy xl:text-base">
                      {pillar.title}
                    </span>
                    <span className="text-[13px] leading-snug text-slate-body xl:text-sm">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
