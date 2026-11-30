import AnimateOnScroll from "./animateOnScroll";
import { overviewCards } from "../data/landingPageData";

const OverviewCard = ({ icon, title, description }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-8 text-left hover-lift transition-all duration-300 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(22,119,255,0.08)]">
    <div className="mb-4 transition-transform duration-300 hover:scale-110 inline-block">
      {icon}
    </div>
    <h3 className="text-[19px] font-semibold text-[#111827]">{title}</h3>
    <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4B5563]">
      {description}
    </p>
  </div>
);

const Overview = () => {
  return (
    <section className="py-[100px] px-4 bg-white">
      <div className="max-w-[1200px] mx-auto text-center">
        <AnimateOnScroll className="mb-16">
          <p className="text-[13px] font-bold tracking-[1px] text-[#2563EB] uppercase">
            Platform Overview
          </p>
          <h2 className="mt-4 text-[40px] font-bold text-[#111827]">
            One Platform, Every Stakeholder
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4B5563] max-w-[636px] mx-auto">
            Tadreeby brings students, universities, and companies into one
            connected workflow — eliminating spreadsheets, email chains, and
            manual paperwork.
          </p>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {overviewCards.map((card) => {
            const Icon = card.icon;

            return (
              <AnimateOnScroll key={card.id} delay={card.delay} from="bottom">
                <OverviewCard
                  icon={<Icon className="w-14 h-14" />}
                  title={card.title}
                  description={card.description}
                />
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Overview;
