import SiteFooter from "./_components/SiteFooter";
import HowItWorksSection from "./_pages/home/_tabs/HowItWorksSection";
import HeroSection from "./_pages/home/_tabs/HeroSection";
import MissionSection from "./_pages/home/_tabs/MissionSection";
import ServicesSection from "./_pages/home/_tabs/ServicesSection";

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
