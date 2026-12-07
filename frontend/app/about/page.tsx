import type { Metadata } from "next";
import SiteFooter from "../_components/SiteFooter";
import AboutPage from "../_pages/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us | StudentShift",
  description:
    "StudentShift connects individuals and families with motivated college students for dependable everyday help and personalized lessons.",
};

export default function AboutRoute() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AboutPage />
      <SiteFooter />
    </div>
  );
}
