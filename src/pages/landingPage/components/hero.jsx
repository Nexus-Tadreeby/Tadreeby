import { Link } from "react-router-dom";
import { floatingNotifications, statsCards } from "../data/landingPageData";

export const StatCard = ({ number, label, dotColor, rotation = "0deg" }) => (
  <div
    className="flex-1 min-w-[200px] bg-[#F3F4F6] shadow-md rounded-2xl p-6 hover-lift transition-all duration-300 hover:shadow-xl hover:bg-white"
    style={{ transform: `rotate(${rotation})` }}
  >
    <div
      className="w-2.5 h-2.5 rounded-full mb-2 animate-pulse-dot"
      style={{ backgroundColor: dotColor }}
    />
    <div className="text-[32px] font-bold text-[#111827]">{number}</div>
    <div className="text-[14px] text-[#6B7280]">{label}</div>
  </div>
);

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center pt-[120px] pb-[100px] px-4 bg-gradient-to-b from-[#F2F7FF] to-[#FFF8F4] overflow-hidden sm:pt-[130px]">
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto animate-fade-in-up">
        <div className="flex items-center gap-2 bg-[#EFF6FF] rounded-full px-4 py-2 mb-7 border border-blue-100 shadow-sm animate-pulse-subtle">
          <span className="w-2 h-2 bg-[#10B981] rounded-full animate-ping"></span>
          <span className="text-[13.5px] font-semibold text-[#2563EB]">
            Trusted by 9 Universities Across Palestine
          </span>
        </div>
        <h1 className="text-[44px] sm:text-[56px] font-extrabold leading-[1.12] tracking-[-1px] text-[#111827]">
          Where Students, Universities
          <br /> & Companies are{" "}
          <span className="text-[#F97316] relative inline-block">
            Connected
            <span className="absolute bottom-1 left-0 w-full h-2 bg-orange-200/50 -z-10 rounded-full"></span>
          </span>
        </h1>
        <p className="mt-7 text-[16px] sm:text-[18px] leading-[1.6] text-[#4B5563] max-w-[680px]">
          Tadreeby is the smart platform that manages field training and
          internships end-to-end — from application to certification — for
          students, universities, and companies alike.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link to="/register">
            <button className="px-7 py-3.5 bg-[#F97316] text-white text-[15px] font-semibold rounded-full hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer">
              Student Registration
            </button>
          </Link>
          <Link to="/register">
            <button className="px-7 py-3.5 bg-[#DCE8FD] border border-[#4D49FC]/30 text-[#374151] text-[15px] font-semibold rounded-full hover:bg-blue-100 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
              For Universities and Companies
            </button>
          </Link>
        </div>
        <p className="mt-4 text-[13.5px] text-[#9CA3AF]">
          No credit card required • Free for students • Setup in minutes
        </p>
      </div>
      <div className="relative mt-16 w-full max-w-[1000px] animate-scale-up">
        <div className="flex flex-wrap items-stretch justify-center gap-6 p-8 bg-white/90 backdrop-blur-md shadow-xl rounded-3xl border border-gray-100">
          {statsCards.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
        {floatingNotifications.map((notification) => (
          <div
            key={notification.title}
            className={`absolute ${notification.position} flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#DCE8FD] shadow-lg rounded-full px-4 py-2 transform ${notification.rotation} ${notification.animation} hover-lift`}
          >
            <div className="w-7 h-7 bg-[#EFF6FF] rounded-full flex items-center justify-center">
              <svg
                className="w-4 h-4 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={notification.iconPath}
                />
              </svg>
            </div>

            <span className="text-[13px] font-semibold text-[#1E293B]">
              {notification.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
