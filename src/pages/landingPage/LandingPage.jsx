// LandingPage.jsx
import { Navbar } from "../../layout/Navbar";
import { Footer } from "../../layout/Footer";
import Hero from "./components/hero";
import Overview from "./components/Overview";
import FeatureSection from "./components/featureSection";
import HowToWork from "./components/howToWork";
import Faq from "./components/faq";
import ContactUs from "./components/contactUs";
import CtaSection from "./components/ctaSection";
import WhatsAppButton from "./components/whatsAppButton";

// ---------- Main LandingPage Component ----------

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-['Inter']">
      {/* Navigation Bar */}
      <Navbar />

      <main>
        <Hero />
        <Overview />
        <FeatureSection />
        <HowToWork />
        <Faq />
        <ContactUs />
        <CtaSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default LandingPage;
