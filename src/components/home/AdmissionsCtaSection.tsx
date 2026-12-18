import { Calendar, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/site";

export function AdmissionsCtaSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-navy p-8 shadow-md md:p-14">
            {/* Subtle ambient glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-forest/20 blur-3xl"
            />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              {/* Left Copy */}
              <div className="flex max-w-2xl flex-col items-start gap-4">
                <Badge variant="gold" dot pulseDot>
                  {SITE_INFO.admissionsSession}
                </Badge>

                <h2 className="font-heading text-[28px] font-bold leading-[1.2] tracking-[-0.015em] text-balance text-white md:text-4xl">
                  Give Your Child a Confident, Caring Start
                </h2>

                <p className="text-base leading-relaxed text-pretty text-slate-muted">
                  Schedule a campus visit at {SITE_INFO.address}, or chat directly with our
                  admissions team.
                </p>
              </div>

              {/* Right Actions */}
              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <Button href="/admissions#tour" variant="primary" size="md">
                  <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Book a School Tour</span>
                </Button>

                <Button
                  href={SITE_INFO.whatsappHref}
                  external
                  variant="forest"
                  size="md"
                  className="border border-white/20"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Chat on WhatsApp</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
