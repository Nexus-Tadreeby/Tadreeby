import { Link } from "react-router-dom";

const CtaSection = () => {
  return (
    <section className="py-[100px] px-4 bg-[#EEF3FE]">
      <div className="max-w-[700px] mx-auto text-center">
        <h2 className="text-[38px] font-bold text-[#111827]">
          Ready to Start Your Journey?
        </h2>
        <p className="mt-4 text-[17px] leading-[1.6] text-[#6B7280]">
          Join thousands of students, universities, and companies already using
          Tadreeby to manage field training, the smart way.
        </p>
        <div className="mt-8">
          <Link to="/register">
            <button className="px-7 py-3.5 bg-[#F97316] text-white text-[15px] font-semibold rounded-full hover:bg-orange-600 transition">
              Get Started Now
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
