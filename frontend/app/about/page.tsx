import type { Metadata } from "next";
import AboutFooter from "../_components/about/AboutFooter";
import AboutPage from "../_components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us | StudentShift",
  description:
    "StudentShift connects individuals and families with motivated college students for dependable everyday help and personalized lessons.",
};

export default function AboutRoute() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AboutPage />
      <AboutFooter />
    </div>
  );
}
