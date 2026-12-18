import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GALLERY_PREVIEWS } from "@/data/home";

export function SchoolLifePreviewSection() {
  return (
    <section className="border-b border-border-subtle bg-ivory py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        {/* Header Row */}
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Life at Acorn Shield"
            title="Joyful Moments Beyond the Classroom"
            description="From cultural celebrations and Green Day to excursions like Nike Art Gallery, every term builds curiosity and community."
          />

          <Button
            href="/gallery"
            variant="outline"
            size="md"
            className="group shrink-0 self-start md:self-auto"
          >
            <span>View Full Gallery</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Button>
        </Reveal>

        {/* 4-Card Gallery Preview Grid */}
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_PREVIEWS.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-border-subtle bg-white p-3.5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <ImagePlaceholder
                  label={item.placeholderLabel}
                  aspect="4/3"
                  icon="image"
                  surface="ivory"
                  size="sm"
                />

                <div className="flex items-center justify-between px-0.5 pt-1">
                  <Badge variant={item.badgeVariant} className="px-3 py-1">
                    {item.category}
                  </Badge>
                  <ArrowRight
                    className="h-4 w-4 text-navy/50 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-navy"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
