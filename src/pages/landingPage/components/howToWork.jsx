import { steps } from "../data/landingPageData";
import AnimateOnScroll from "./animateOnScroll";

const StepCard = ({ number, title, description }) => (
  <div className="hover-lift transition-all duration-300 p-4 rounded-2xl">
    <div className="w-16 h-16 bg-[#155DFC] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto shadow-md transition-transform duration-300 hover:scale-110 animate-pulse-subtle">
      {number}
    </div>
    <h3 className="mt-4 text-lg font-semibold text-[#111827]">{title}</h3>
    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const HowToWork = () => {
  return (
    <section id="how-it-works" className="py-16 px-4 bg-white">
      <div className="max-w-[1180px] mx-auto text-center">
        <AnimateOnScroll>
          <h2 className="text-[40px] font-bold text-[#111827]">
            How Tadreeby Works
          </h2>
        </AnimateOnScroll>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <AnimateOnScroll key={step.number} delay={idx * 120} from="bottom">
              <StepCard {...step} />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToWork;
