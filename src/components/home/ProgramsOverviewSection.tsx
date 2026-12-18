import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROGRAM_PREVIEWS } from "@/data/home";

export function ProgramsOverviewSection() {
  return (
    <section className="border-b border-border-subtle bg-ivory py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Our Academic Pathways"
            title="Tailored Learning for Every Stage"
            description="From gentle infant care to confident primary school readiness, each stage balances academic rigour with warm pastoral attention."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAM_PREVIEWS.map((program) => (
            <StaggerItem key={program.id} className="h-full">
              <article className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-4 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="flex flex-col gap-4">
                  <ImagePlaceholder
                    label={program.placeholderLabel}
                    aspect="16/10"
                    icon="image"
                    surface="ivory"
                    size="sm"
                  />

                  <div className="flex flex-col gap-2 px-1">
                    <div className="self-start">
                      <Badge variant={program.badgeVariant} className="px-3 py-1">
                        {program.ageLabel}
                      </Badge>
                    </div>
                    <h3 className="font-heading text-xl font-semibold leading-snug text-navy">
                      {program.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-body">
                      {program.description}
                    </p>
                  </div>
                </div>

                <footer className="border-t border-border-subtle px-1 pt-3">
                  <Link
                    href={program.href}
                    className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-navy transition-colors duration-150 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <span>
                      Learn More<span className="sr-only"> about {program.title}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </Link>
                </footer>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
