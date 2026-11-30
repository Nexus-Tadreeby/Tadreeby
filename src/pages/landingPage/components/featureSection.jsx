import { features } from "../data/landingPageData";
import AnimateOnScroll from "./animateOnScroll";
import FeatureCard from "./featureCard";

const FeatureSection = () => {
  return (
    <section id="features" className="py-[100px] px-4 bg-[#F9FAFB]">
      <div className="max-w-[1200px] mx-auto">
        <AnimateOnScroll className="text-center mb-16">
          <p className="text-[13px] font-bold tracking-[1px] text-[#2563EB] uppercase">
            Key Features
          </p>
          <h2 className="mt-4 text-[40px] fosnt-bold text-[#111827]">
            Everything You Need, Built In
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4B5563] max-w-[620px] mx-auto">
            Powerful tools designed to make field training management effortless
            for everyone involved.
          </p>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <AnimateOnScroll key={idx} delay={idx * 80}>
              <FeatureCard {...feature} />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
