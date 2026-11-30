import { useState } from "react";
import { WhatsAppIcon } from "../../../components/landing/LandingIcons";

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleOpen = () => setIsOpen(!isOpen);
  return (
    <div className="fixed bottom-20 left-8 z-50 flex flex-row-reverse items-end gap-3">
      {isOpen && (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-4 w-[270px] animate-slide-in">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#12C754] rounded-full animate-pulse-dot"></span>
            <span className="text-sm font-semibold text-[#111827]">
              Tadreeby Support
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
            Hi 👋 Click to chat. We reply in minutes!
          </p>
          <a
            href="https://wa.me/970567294381"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block w-full bg-[#12C754] hover:bg-[#0da84a] text-white text-xs font-semibold text-center py-2 rounded-xl transition shadow-md hover:shadow-lg"
          >
            Start Chat on WhatsApp →
          </a>
        </div>
      )}
      <button
        onClick={toggleOpen}
        className="relative w-16 h-16 rounded-full bg-[#12C754] shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none flex items-center justify-center hover:scale-105 animate-float-slow cursor-pointer"
      >
        <WhatsAppIcon className="w-9 h-9 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF3939] border-2 border-white rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF3939] border-2 border-white rounded-full"></span>
      </button>
    </div>
  );
};

export default WhatsAppButton;
