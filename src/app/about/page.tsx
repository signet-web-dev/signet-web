import AboutHero from "@/components/about/AboutHero";
import TechnicalStrength from "@/components/about/TechnicalStrength";
import ManufacturingHub from "@/components/about/ManufacturingHub";
import LocationSection from "@/components/about/LocationSection";

export default function AboutPage() {
  return (
    <div className="bg-surface text-on-surface font-sans selection:bg-primary-container selection:text-on-primary-fixed">
      <main>
        <AboutHero />
        <TechnicalStrength />
        <ManufacturingHub />
        <LocationSection />
      </main>
    </div>
  );
}
