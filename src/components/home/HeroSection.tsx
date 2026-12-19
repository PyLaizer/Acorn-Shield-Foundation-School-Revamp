import { Calendar, CheckCircle2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SITE_INFO } from "@/data/site";

export function HeroSection() {
  return (
    <section className="border-b border-border-subtle bg-ivory py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (Immediate SSR paint for fast LCP) */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <Badge variant="forest">{SITE_INFO.locationBadge}</Badge>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-balance text-navy sm:text-5xl lg:text-[52px]">
              {SITE_INFO.tagline}
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-pretty text-slate-body sm:text-lg">
              {SITE_INFO.description}
            </p>

            {/* Primary Button Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href="/admissions#tour" variant="primary" size="md">
                <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Book a School Tour</span>
              </Button>
              <Button href="/admissions" variant="secondary" size="md">
                Apply for Admission
              </Button>
              <Button href="/programs" variant="outline" size="md">
                Explore Programs
              </Button>
            </div>

            {/* Inline Parent Reassurance */}
            <div className="flex items-center gap-2 pt-1 text-slate-body">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-forest"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="text-sm">
                Mon–Fri Day School &bull; After-School &amp; Saturday Care Available
              </span>
            </div>
          </div>

          {/* Right Column: Clean 4:3 Placeholder Frame + Floating Trust Card */}
          <div className="relative lg:col-span-6">
            <ImagePlaceholder
              title="Hero Photo Placeholder"
              label="Happy Pupils & Montessori Classroom (4:3)"
              aspect="4/3"
              icon="camera"
              surface="white"
              className="shadow-sm"
            />

            {/* Floating Elevated Trust Card */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-border-subtle bg-white p-4 shadow-md transition-transform duration-200 ease-out hover:-translate-y-0.5 sm:absolute sm:-bottom-5 sm:right-6 sm:left-6 sm:mt-0 lg:right-auto lg:max-w-sm">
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
          </div>
        </div>
      </Container>
    </section>
  );
}
