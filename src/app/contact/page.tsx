import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Z&D Landscaping. Call (267) 894-6861 or fill out our contact form. We're happy to answer your questions.",
};

const PHONE = "(267) 894-6861";
const PHONE_HREF = "tel:+12678946861";

const hours = [
  { day: "Monday", time: "7:00 AM – 7:00 PM" },
  { day: "Tuesday", time: "7:00 AM – 7:00 PM" },
  { day: "Wednesday", time: "7:00 AM – 7:00 PM" },
  { day: "Thursday", time: "7:00 AM – 7:00 PM" },
  { day: "Friday", time: "7:00 AM – 7:00 PM" },
  { day: "Saturday", time: "8:00 AM – 5:00 PM" },
  { day: "Sunday", time: "Closed" },
];

const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-green-950 via-gray-950 to-gray-900 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-green-600/15 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Reach Out</span>
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white mt-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Have a question or ready to get started? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Large Call Now Button */}
      <div className="bg-green-600 py-6">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-white font-semibold text-lg">Ready to get started? Call us now:</p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-3 bg-white text-green-700 font-extrabold text-xl px-8 py-3 rounded-xl hover:bg-green-50 transition-colors shadow-md"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {PHONE}
          </a>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left: Info */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Phone
                </h3>
                <a href={PHONE_HREF} className="text-green-600 font-semibold hover:text-green-700 transition-colors">
                  {PHONE}
                </a>
                <p className="text-xs text-gray-400 mt-1">Call or text anytime during business hours</p>
              </div>

              {/* Business Hours */}
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-5" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Business Hours
                </h3>
                <ul className="space-y-2.5">
                  {hours.map((h) => {
                    const isToday = h.day === today;
                    return (
                      <li
                        key={h.day}
                        className={`flex justify-between items-center text-sm ${
                          isToday ? "font-semibold text-green-700" : "text-gray-600"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isToday && <span className="w-2 h-2 bg-green-500 rounded-full inline-block" />}
                          {h.day}
                        </span>
                        <span className={h.time === "Closed" ? "text-gray-400" : ""}>{h.time}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Service Area Note */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <h3 className="font-bold text-green-900 mb-2 text-sm" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Service Area
                </h3>
                <p className="text-green-800 text-sm">
                  We serve Philadelphia and the surrounding counties. Contact us to confirm we service your zip code.
                </p>
              </div>
            </div>

            {/* Right: Form + Map (span 2 cols) */}
            <div className="lg:col-span-2 space-y-8">
              {/* Google Maps Placeholder */}
              <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center border border-gray-200 overflow-hidden">
                <div className="text-center text-gray-400">
                  <svg className="w-14 h-14 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="font-medium text-gray-500">Google Maps Embed</p>
                  <p className="text-sm mt-1 text-gray-400">
                    Replace this block with your{" "}
                    <code className="bg-gray-100 px-1 rounded text-xs">&lt;iframe&gt;</code> embed
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
