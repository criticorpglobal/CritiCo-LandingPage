import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Expertise } from "./components/Expertise";
import { WhyChoose } from "./components/WhyChoose";
import { Process } from "./components/Process";
import { TechStack } from "./components/TechStack";
import { CaseStudies } from "./components/CaseStudies";

import { FAQs } from "./components/FAQs";
import { CTAReady } from "./components/CTAReady";
import { Footer } from "./components/Footer";


export function App() {
  return (
    <main id="main" className="relative min-h-screen bg-paper text-ink overflow-x-hidden">

      <a href="#service" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-ink focus:shadow-lg">Skip to content</a>
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Expertise />
        <WhyChoose />
        <Process />
        <TechStack />
        <CaseStudies />

        {/* Spacing Divider */}
        <div className="container"><div className="w-full h-px bg-line my-20"></div></div>

        <FAQs />
        <CTAReady />
        <Footer />
      </div>
    </main>
  );
}
