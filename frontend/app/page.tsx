import SiteHeader from "./_components/SiteHeader";
import HowItWorksSection from "./_pages/HowItWorksSection";
import HeroSection from "./_pages/HeroSection";
import MissionSection from "./_pages/MissionSection";
import ServicesSection from "./_pages/ServicesSection";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        <HeroSection />
        <HowItWorksSection />
        <ServicesSection />
        <MissionSection />
      </main>

      <footer className="safe-bottom border-t border-black/10 bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 px-4 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm font-semibold">StudentShift</p>
          <p className="text-sm text-ink/60">
            Student services for individuals and families. Light mode, mobile first.
          </p>
        </div>
      </footer>
    </div>
  );
}
