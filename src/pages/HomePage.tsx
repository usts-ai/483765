import Header from "../components/Header";
import Hero from "../components/Hero";
import MarqueeSection from "../components/MarqueeSection";
import FeaturesSection from "../components/FeaturesSection";
import StatsSection from "../components/StatsSection";
import ConversionFunnel from "../components/ConversionFunnel";
import LeadsSection from "../components/LeadsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <MarqueeSection />
        <FeaturesSection />
        <StatsSection />
        <ConversionFunnel />
        <LeadsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
