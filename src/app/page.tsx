import HeroCarousel from "@/components/home/HeroCarousel";
import BulkOrderBenefits from "@/components/home/BulkOrder";
import DealsSection from "@/components/home/DealsSection";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQ";
import ClientsMarqueeSection from "@/components/home/ClientsMarquee";

export default function Home() {
  return (
    <div className="bg-surface text-on-surface font-sans selection:bg-primary-container selection:text-on-primary-fixed">
      <main>
        <HeroCarousel />
        <DealsSection />
        <ClientsMarqueeSection />
        <Testimonials />
        <BulkOrderBenefits />
        <FAQSection />
      </main>
    </div>
  );
}
