import { Bus, Flame, ShieldCheck, Stethoscope, Users, Zap } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SAFETY_FACILITIES, type SafetyFacility } from "@/data/home";

const FACILITY_ICONS = {
  stethoscope: Stethoscope,
  "shield-check": ShieldCheck,
  flame: Flame,
  users: Users,
  bus: Bus,
  zap: Zap,
} as const;

function getToneClasses(tone: SafetyFacility["tone"]) {
  return tone === "gold" ? "bg-gold-soft text-navy" : "bg-forest-soft text-forest";
}

export function SafetyFrameworkSection() {
  return (
    <section className="border-b border-border-subtle bg-white py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols) */}
          <Reveal className="flex flex-col items-start gap-6 lg:col-span-5">
            <SectionHeader
              eyebrow="Safety Care Secured Frameworks"
              title="Peace of Mind for Every Parent"
              description="Every classroom, corridor, and play area in our Onike, Yaba campus is built around child safety and health readiness. From controlled entry gates to our qualified on-site nurse, your child is cared for at every moment."
            />

            <ImagePlaceholder
              title="Photo Placeholder"
              label="Safe Campus, Sick Bay & Playground (4:3)"
              aspect="4/3"
              icon="camera"
              surface="ivory"
              className="mt-1"
            />
          </Reveal>

          {/* Right Column (7 cols): 2x3 Grid of 6 Facility Cards */}
          <StaggerContainer className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:col-span-7">
            {SAFETY_FACILITIES.map((facility) => {
              const Icon = FACILITY_ICONS[facility.icon];
              return (
                <StaggerItem key={facility.id} className="h-full">
                  <article className="flex h-full flex-col gap-3 rounded-2xl border border-border-subtle bg-ivory p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-sm">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${getToneClasses(
                        facility.tone,
                      )}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold leading-snug text-navy">
                      {facility.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-body">
                      {facility.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
