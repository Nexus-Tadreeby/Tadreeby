import { benefitsCards } from "../data/landingPageData";
import AnimateOnScroll from "./animateOnScroll";

const ContactUs = () => {
  return (
    <section
      className="py-[80px] px-4 bg-[#F0F5FF] relative"
      id="for-universities-companies"
    >
      {/* Invisible anchors for header links */}
      <span
        id="universities"
        className="absolute -top-24"
        style={{ scrollMarginTop: "80px" }}
      ></span>
      <span
        id="companies"
        className="absolute -top-24"
        style={{ scrollMarginTop: "80px" }}
      ></span>

      <div className="max-w-[1200px] mx-auto">
        <AnimateOnScroll className="text-center mb-12">
          <p className="text-[13px] font-bold tracking-[1px] text-[#2563EB] uppercase">
            For Universities & Companies
          </p>
          <h2 className="mt-4 text-[40px] font-bold text-[#111827]">
            Empowering Both Sides of the Internship
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#4B5563] max-w-[620px] mx-auto">
            Whether you’re an academic institution or a business, Tadreeby gives
            you the tools to manage internships seamlessly.
          </p>
        </AnimateOnScroll>

        {/* Two-column layout: left (cards) / right (form) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left column: University + Company cards stacked */}
          <div className="flex flex-col gap-6">
            {benefitsCards.map((card) => {
              const Icon = card.icon;

              return (
                <AnimateOnScroll key={card.id} delay={card.delay} from="left">
                  <div
                    className={`bg-white border ${card.borderColor} rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 h-full`}
                  >
                    <Icon className={`w-12 h-12 ${card.iconColor} mb-4`} />

                    <h3 className="text-2xl font-bold text-[#111827] mb-3">
                      {card.title}
                    </h3>

                    <ul className="space-y-3 text-[15px] text-[#4B5563]">
                      {card.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className={`${card.checkColor} text-lg`}>
                            ✓
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>

          {/* Right column: Contact Form */}
          <AnimateOnScroll delay={200} from="right">
            <div
              id="contact-form"
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
              style={{ scrollMarginTop: "80px" }}
            >
              <h3 className="text-xl font-bold text-[#111827] mb-2">
                Get in Touch
              </h3>
              <p className="text-[14px] text-[#6B7280] mb-6">
                Interested? Send us a message and we’ll get back to you within
                24 hours.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target;
                  const name = form.name.value;
                  const email = form.email.value;
                  const subject =
                    form.subject.value || "Inquiry about Tadreeby";
                  const message = form.message.value;
                  const mailtoLink = `mailto:info@tadreeby.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
                  window.location.href = mailtoLink;
                }}
                className="space-y-4 flex-1"
              >
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="e.g. Ahmad Salameh"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm resize-none"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#1677FF] hover:bg-[#0a5fc9] text-white font-semibold rounded-xl transition-colors duration-200 shadow-sm"
                >
                  Send Message
                </button>
              </form>
              <p className="mt-3 text-xs text-[#9CA3AF] text-center">
                We’ll reply via email. All data is kept confidential.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
