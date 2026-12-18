import { BookOpen, Clock, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/site";

const HIGHLIGHTS = [
  {
    title: "Nigerian + Montessori",
    subtitle: "Blended curriculum",
    description:
      "Hands-on early years discovery paired with strong primary literacy, numeracy, and civic values.",
    icon: BookOpen,
    iconBg: "bg-gold-soft text-navy",
  },
  {
    title: "Safety & Pastoral Care",
    subtitle: "Protected environment",
    description:
      "24/7 CCTV monitoring, fire safety protocols, and an equipped sick bay staffed by a qualified nurse.",
    icon: HeartHandshake,
    iconBg: "bg-forest-soft text-forest",
  },
  {
    title: "Flexible Family Care",
    subtitle: "Year-round support",
    description:
      "Structured After-School Care, Saturday Drop-off, and enriching Summer School programmes for working parents.",
    icon: Clock,
    iconBg: "bg-gold-soft text-navy",
  },
] as const;

export default function Home() {
  return (
    <>
      {/* Stage 2 Shell Preview Hero Band (Warm Ivory) */}
      <section className="border-b border-border-subtle bg-ivory py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <Reveal className="flex flex-col items-start gap-6 lg:col-span-6">
              <Badge variant="forest">{SITE_INFO.locationBadge}</Badge>

              <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-balance text-navy sm:text-5xl lg:text-[52px]">
                {SITE_INFO.tagline}
              </h1>

              <p className="max-w-prose text-base leading-relaxed text-pretty text-slate-body sm:text-lg">
                {SITE_INFO.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button href="/admissions#tour" variant="primary" size="md">
                  Book a School Tour
                </Button>
                <Button href="/admissions" variant="secondary" size="md">
                  Apply for Admission
                </Button>
                <Button href="/programs" variant="outline" size="md">
                  Explore Programs
                </Button>
              </div>
            </Reveal>

            {/* Right Column: Campus Visual Frame + Floating Trust Card */}
            <Reveal direction="left" delay={0.12} className="relative lg:col-span-6">
              <div className="rounded-2xl border border-border-subtle bg-white p-2 shadow-sm">
                <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-navy via-navy-light to-forest p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-gold/15 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-forest-light/25 blur-2xl"
                  />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-gold backdrop-blur-xs">
                    <GraduationCap className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <p className="relative mt-4 font-heading text-lg font-semibold text-white">
                    Campus &amp; Montessori Classroom Photo
                  </p>
                  <p className="relative mt-1 max-w-xs text-sm text-slate-muted">
                    Client photography placeholder — ready for swap-in
                  </p>
                </div>
              </div>

              {/* Floating Elevated Trust Card */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-border-subtle bg-white p-4 shadow-md transition-transform duration-200 hover:-translate-y-0.5 sm:absolute sm:-bottom-5 sm:right-6 sm:left-6 sm:mt-0 lg:right-auto lg:max-w-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-soft text-forest">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-navy">
                    CCTV Secured Campus &amp; Qualified Nurse On-Site
                  </span>
                  <span className="text-sm text-slate-body">
                    Verified pastoral care across all year groups
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Compact 3-Card Row (Pure White Band) */}
      <section className="bg-white py-16 md:py-20">
        <Container>
          <StaggerContainer className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <article className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                    <header className="flex items-start gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="font-heading text-xl font-semibold leading-snug text-navy">
                          {item.title}
                        </h2>
                        <p className="text-sm text-slate-body">{item.subtitle}</p>
                      </div>
                    </header>
                    <p className="text-base leading-relaxed text-slate-body">
                      {item.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </section>
    </>
  );
}
