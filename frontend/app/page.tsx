import SiteFooter from "./_components/SiteFooter";
import HeroSection from "./_components/home/HeroSection";
import HowItWorksSection from "./_components/home/HowItWorksSection";
import MissionSection from "./_components/home/MissionSection";
import ServicesSection from "./_components/home/ServicesSection";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white">
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <HowItWorksSection />
        <ServicesSection />
        <MissionSection />
      </main>

      <SiteFooter />
    </div>
  );
}
