const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-2xl p-8 text-left hover-lift transition-all duration-300 border border-transparent hover:border-blue-100 hover:shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
    <div className="mb-4 transition-transform duration-300 hover:scale-110 inline-block">
      {icon}
    </div>
    <h3 className="text-[17px] font-semibold text-[#111827]">{title}</h3>
    <p className="mt-2 text-[14px] leading-[1.55] text-[#4B5563]">
      {description}
    </p>
  </div>
);

export default FeatureCard;
