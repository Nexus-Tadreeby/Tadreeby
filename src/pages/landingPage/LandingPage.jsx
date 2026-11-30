// LandingPage.jsx
import { Link } from "react-router-dom";
import { Header } from "../../layout/Header";
import { Button } from "../../components/common/Button";
import { Footer } from "../../layout/Footer";
import Hero from "./components/hero";
import Overview from "./components/Overview";
import FeatureSection from "./components/featureSection";
import HowToWork from "./components/howToWork";
import Faq from "./components/faq";
import ContactUs from "./components/contactUs";
import CtaSection from "./components/ctaSection";
import WhatsAppButton from "./components/whatsAppButton";
import { navigationLinks } from "./data/landingPageData";

// ---------- Main LandingPage Component ----------

const LandingPage = () => {
  // Smooth scroll with header offset
  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 80; // increased to match the anchor's scrollMarginTop
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-['Inter']">
      {/* Navigation Bar */}
      <Header
        rightContent={
          <>
            <Link
              to="/login"
              className="text-sm font-semibold text-[#374151] hover:text-blue-600 transition-colors"
            >
              Log In
            </Link>
            <Link to="/register">
              <Button
                variant="primary"
                className="rounded-full px-6 py-2.5 text-sm font-semibold bg-[#F97316] hover:bg-orange-600 text-white border-none transition-transform hover:scale-105 shadow-sm"
              >
                Get Started
              </Button>
            </Link>
          </>
        }
      >
        {navigationLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={scrollToSection(link.id)}
            className="relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#2563EB] after:transition-all after:duration-300 hover:after:w-full cursor-pointer"
          >
            {link.label}
          </a>
        ))}
      </Header>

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
