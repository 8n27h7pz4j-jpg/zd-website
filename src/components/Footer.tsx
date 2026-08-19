import Link from "next/link";
import Logo from "@/components/Logo";

const PHONE = "(267) 894-6861";
const PHONE_HREF = "tel:+12678946861";

const services = ["Lawn Mowing", "Mulching", "Landscaping", "Fall Cleanups"];
const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/free-quote", label: "Free Quote" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Logo white className="h-14 w-auto" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Professional lawn care and landscaping services. We take pride in transforming outdoor spaces into beautiful landscapes.
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 mt-5 text-green-400 font-semibold hover:text-green-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {PHONE}
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-base mb-5" style={{ fontFamily: "var(--font-montserrat)" }}>
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5" style={{ fontFamily: "var(--font-montserrat)" }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-bold text-base mb-5" style={{ fontFamily: "var(--font-montserrat)" }}>
              Business Hours
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between gap-4">
                <span>Monday – Friday</span>
                <span className="text-gray-300">7am – 7pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="text-gray-300">8am – 5pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-gray-300">Closed</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/free-quote" className="btn-primary text-sm py-2.5">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Z&amp;D Landscaping. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
