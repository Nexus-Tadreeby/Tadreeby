import { useState } from "react";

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
        <svg
          className="w-9 h-9 text-white"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 3C9.7157 3 3 9.7157 3 18C3 21.516 4.011 24.7973 5.754 27.5505L3.1995 36L11.88 33.486C14.5463 35.0565 17.6655 36 21 36C29.2843 36 36 29.2843 36 21C36 12.7157 29.2843 3 18 3ZM12.39 12.498C12.7973 12.498 13.2067 12.4928 13.5645 12.51C13.986 12.5303 14.4555 12.7267 14.8417 13.6995C15.2985 14.8418 16.2773 17.3085 16.4002 17.5545C16.5233 17.8005 16.608 18.0878 16.4415 18.4132C16.2743 18.738 16.1925 18.9405 15.9465 19.2277C15.7005 19.515 15.4305 19.869 15.2078 20.0887C14.9625 20.3317 14.7067 20.5958 14.988 21.0877C15.2692 21.5798 16.269 23.2237 17.763 24.5655C19.6785 26.2792 21.2985 26.8125 21.7935 27.0585C22.2885 27.3045 22.5735 27.264 22.8547 26.9355C23.136 26.6077 24.09 25.494 24.4103 25.002C24.7298 24.51 25.0515 24.5917 25.491 24.756C25.9305 24.9195 28.38 26.124 28.875 26.37C29.37 26.616 29.6955 26.739 29.8185 26.9355C29.9415 27.135 29.9415 28.131 29.5312 29.2942C29.121 30.4567 27.126 31.5998 26.1623 31.6815C25.1985 31.764 24.2903 32.109 19.9627 30.4275C14.7773 28.4385 11.4817 23.1502 11.2358 22.8225C10.9897 22.494 9.22875 20.1975 9.22875 17.8215C9.22875 15.4455 10.4648 14.2762 10.9163 13.7812C11.367 13.2863 11.9003 13.1602 12.2265 13.1602L12.39 12.498Z"
            fill="white"
          />
        </svg>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF3939] border-2 border-white rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF3939] border-2 border-white rounded-full"></span>
      </button>
    </div>
  );
};

export default WhatsAppButton;
