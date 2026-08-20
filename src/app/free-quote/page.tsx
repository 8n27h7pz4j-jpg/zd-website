import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Free Quote",
  description:
    "Request a free landscaping quote from Z&D Landscaping. Fill out our simple form and we'll get back to you within 24 hours.",
};

const PHONE = "(267) 894-6861";
const PHONE_HREF = "tel:+12678946861";
const FALL_PROMO_DEADLINE = "October 31";

export default function FreeQuotePage() {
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
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-green-600/15 rounded-full blur-3xl -translate-y-1/2" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">No Obligation</span>
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white mt-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Get a Free Quote
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Fill out the form below and we&apos;ll get back to you within 24 hours with a no-obligation estimate.
          </p>
          <div className="inline-flex items-center gap-2 mt-6 bg-green-600/15 border border-green-500/30 text-green-300 text-sm font-semibold px-5 py-2.5 rounded-full">
            🍂 $50 Off Fall Cleanups — Book by {FALL_PROMO_DEADLINE}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-7 text-white">
                <span className="text-xs font-semibold uppercase tracking-widest text-green-200">Limited Time</span>
                <h3 className="text-xl font-bold mt-1 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  $50 Off Fall Cleanups
                </h3>
                <p className="text-green-100 text-sm">
                  Book your fall cleanup by {FALL_PROMO_DEADLINE} and save $50. Mention this offer when you submit your quote request.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                <h2
                  className="text-xl font-bold text-gray-900 mb-5"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Why Get a Quote?
                </h2>
                <ul className="space-y-4">
                  {[
                    { icon: "✅", text: "Completely free, no commitment" },
                    { icon: "⚡", text: "Response within 24 hours" },
                    { icon: "💰", text: "Transparent, fair pricing" },
                    { icon: "🏆", text: "Experienced professionals" },
                  ].map((item) => (
                    <li key={item.text} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className="text-base">{item.icon}</span>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-600 rounded-2xl p-7 text-white">
                <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Prefer to Call?
                </h3>
                <p className="text-green-100 text-sm mb-4">
                  Speak directly with our team for immediate help.
                </p>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 bg-white text-green-700 font-bold px-5 py-3 rounded-lg hover:bg-green-50 transition-colors text-sm w-full justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {PHONE}
                </a>
              </div>

              <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Our Services
                </h3>
                <ul className="space-y-2">
                  {["Lawn Mowing", "Mulching", "Landscaping", "Fall Cleanups"].map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
