import { useState } from "react";
import AnimateOnScroll from "./animateOnScroll";
import { faqs } from "../data/landingPageData";

const FAQItem = ({ question, answer, isOpen, onToggle }) => (
  <div
    className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
      isOpen
        ? "border-blue-200 shadow-md"
        : "border-gray-200 hover:border-gray-300"
    }`}
  >
    <h3>
      <button
        className="flex justify-between items-center w-full px-6 py-5 text-left cursor-pointer group"
        onClick={onToggle}
      >
        <span
          className={`text-[16px] font-semibold transition-colors duration-200 ${isOpen ? "text-[#2563EB]" : "text-[#111827] group-hover:text-[#2563EB]"}`}
        >
          {question}
        </span>
        <span
          className="ml-4 flex-shrink-0 transition-transform duration-300"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <svg
            className={`w-5 h-5 transition-colors duration-200 ${isOpen ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#2563EB]"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
    </h3>
    <div
      style={{
        maxHeight: isOpen ? "400px" : "0px",
        overflow: "hidden",
        transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div className="px-6 pb-5 text-[14.5px] leading-[1.6] text-[#4B5563] border-t border-gray-100 pt-3">
        {answer}
      </div>
    </div>
  </div>
);

const Faq = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faq" className="py-[100px] px-4 bg-[#F9FAFB]">
      <div className="max-w-[800px] mx-auto">
        <AnimateOnScroll className="text-center mb-12">
          <p className="text-[13px] font-bold tracking-[1px] text-[#2563EB] uppercase">
            FAQ
          </p>
          <h2 className="mt-4 text-[40px] font-bold text-[#111827]">
            Frequently Asked Questions
          </h2>
        </AnimateOnScroll>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <AnimateOnScroll key={index} delay={index * 60}>
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onToggle={() => toggleFAQ(index)}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
