import { AdmissionsCtaSection } from "@/components/home/AdmissionsCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProgramsOverviewSection } from "@/components/home/ProgramsOverviewSection";
import { SafetyFrameworkSection } from "@/components/home/SafetyFrameworkSection";
import { SchoolLifePreviewSection } from "@/components/home/SchoolLifePreviewSection";
import { TrustStripSection } from "@/components/home/TrustStripSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustStripSection />
      <ProgramsOverviewSection />
      <SafetyFrameworkSection />
      <SchoolLifePreviewSection />
      <AdmissionsCtaSection />
    </>
  );
}
