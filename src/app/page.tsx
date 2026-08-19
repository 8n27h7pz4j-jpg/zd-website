import type { Metadata } from "next";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import SectionWrapper from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Z&D Landscaping | Professional Lawn Care & Landscaping",
  description:
    "Z&D Landscaping offers professional lawn mowing, mulching, landscaping, and fall cleanup. Serving the area with quality and care. Call (267) 894-6861.",
};

const PHONE = "(267) 894-6861";
const PHONE_HREF = "tel:+12678946861";

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Lawn Mowing",
    description: "Precision mowing that keeps your lawn looking immaculate all season long. We handle everything from edging to cleanup.",
    features: ["Weekly & bi-weekly schedules", "Edge trimming included", "Clipping cleanup"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16s1-1 4-1 5 2 8 2 4-1 4-1V4s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="20" x2="4" y2="16" strokeWidth={1.8} strokeLinecap="round" />
      </svg>
    ),
    title: "Mulching",
    description: "Fresh mulch installation to suppress weeds, retain moisture, and give your garden beds a polished, professional look.",
    features: ["Variety of mulch types", "Bed prep & edging", "Weed barrier installation"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Landscaping",
    description: "Complete landscape design and installation — from planting beds and shrubs to hardscaping and drainage solutions.",
    features: ["Custom design plans", "Plant selection & install", "Hardscape features"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    title: "Fall Cleanups",
    description: "Comprehensive fall cleanup services to prepare your property for winter — leaf removal, bed cleanup, and more.",
    features: ["Leaf removal & disposal", "Bed & border cleanup", "Winter prep"],
  },
];

const whyChooseUs = [
  {
    icon: "🏆",
    title: "Experienced Professionals",
    description: "Years of hands-on experience delivering results that exceed expectations.",
  },
  {
    icon: "💰",
    title: "Competitive Pricing",
    description: "Fair, transparent pricing with free estimates and no hidden fees.",
  },
  {
    icon: "⚡",
    title: "Reliable Service",
    description: "We show up when we say we will, every time, without exception.",
  },
  {
    icon: "🌱",
    title: "Eco-Friendly Practices",
    description: "Sustainable methods that keep your lawn healthy and the environment safe.",
  },
  {
    icon: "📞",
    title: "Outstanding Support",
    description: "Responsive communication before, during, and after every job.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Local Homeowner",
    rating: 5,
    text: "Z&D Landscaping completely transformed my backyard. They were professional, on time, and the results were beyond what I imagined. My lawn has never looked better!",
  },
  {
    name: "James T.",
    location: "Property Manager",
    rating: 5,
    text: "We use Z&D for all three of our properties. Consistent, reliable, and they always go the extra mile. The fall cleanup they did saved us so much time.",
  },
  {
    name: "Linda K.",
    location: "Homeowner",
    rating: 5,
    text: "Hired them for mulching and landscaping and couldn't be happier. The crew was respectful and cleaned up everything perfectly. Highly recommend!",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-gray-950 to-gray-900" />
        {/* Green glow */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-green-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-green-500/10 rounded-full blur-3xl" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          <div className="inline-flex items-center gap-2 bg-green-900/40 border border-green-700/50 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-300 text-sm font-medium">Professional • Free Estimates</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Professional Lawn Care
            <br />
            <span className="text-green-400">&amp; Landscaping</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 animate-fade-in-up">
            Transform your outdoor space with expert lawn care, mulching, landscaping, and seasonal cleanups. Serving the area with pride.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
            <Link href="/free-quote" className="btn-primary text-base px-8 py-4 w-full sm:w-auto">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Get a Free Quote
            </Link>
            <a href={PHONE_HREF} className="btn-outline-white text-base px-8 py-4 w-full sm:w-auto">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call {PHONE}
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "10+", label: "Years Experience" },
              { value: "4", label: "Core Services" },
              { value: "5★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl font-extrabold text-green-400"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Services */}
      <SectionWrapper className="py-24 bg-gray-50" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-green-600 text-sm font-semibold uppercase tracking-widest">What We Do</span>
            <h2 className="section-heading mt-2">Our Services</h2>
            <p className="section-subheading">
              From routine lawn care to full landscape transformations, we have you covered.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div key={s.title} className="animate-on-scroll" style={{ transitionDelay: `${i * 80}ms` }}>
                <ServiceCard {...s} />
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Why Us</span>
            <h2
              className="text-3xl md:text-4xl font-extrabold text-white mt-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Why Choose Z&amp;D Landscaping?
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              We combine expertise, reliability, and passion to deliver results you can be proud of.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
              <div
                key={item.title}
                className="animate-on-scroll bg-gray-900 border border-gray-800 hover:border-green-700 rounded-2xl p-7 transition-all duration-300 hover:shadow-lg hover:shadow-green-900/20"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-green-600 text-sm font-semibold uppercase tracking-widest">Reviews</span>
            <h2 className="section-heading mt-2">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="animate-on-scroll" style={{ transitionDelay: `${i * 100}ms` }}>
                <TestimonialCard {...t} />
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Service Area */}
      <SectionWrapper className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <span className="text-green-600 text-sm font-semibold uppercase tracking-widest">Coverage</span>
              <h2 className="section-heading mt-2 mb-5">Areas We Serve</h2>
              <p className="text-gray-600 mb-6">
                We proudly serve homeowners and businesses throughout the area. Contact us to confirm we service your location.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Philadelphia", "Bucks County", "Montgomery County",
                  "Delaware County", "Chester County", "Burlington County",
                ].map((area) => (
                  <div key={area} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {area}
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary">
                Check Your Area
              </Link>
            </div>
            {/* Map placeholder */}
            <div className="animate-on-scroll bg-gray-200 rounded-2xl h-80 flex items-center justify-center border border-gray-200">
              <div className="text-center text-gray-400">
                <svg className="w-16 h-16 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="font-medium">Service Area Map</p>
                <p className="text-sm mt-1">Embed Google Maps here</p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Ready to Transform Your Lawn?
          </h2>
          <p className="text-green-100 text-lg mb-8">
            Contact us today for a free, no-obligation quote. We&apos;ll get back to you fast.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/free-quote"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-green-700 font-bold px-8 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Get a Free Quote
            </Link>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-green-800 hover:bg-green-900 text-white font-bold px-8 py-4 rounded-lg transition-all duration-200 border border-green-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
