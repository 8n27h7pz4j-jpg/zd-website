import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Services | Z&D Landscaping",
  description:
    "Z&D Landscaping offers lawn mowing, mulching, full landscaping, and fall cleanups. Professional results guaranteed. Call (267) 894-6861.",
};

const PHONE_HREF = "tel:+12678946861";
const PHONE = "(267) 894-6861";

const services = [
  {
    id: "mulching",
    title: "Mulching",
    tagline: "Fresh mulch. Clean beds. Lasting results.",
    description:
      "Fresh mulch installation improves the look of your property while suppressing weeds and locking in moisture. We handle everything from bed prep to final cleanup.",
    features: [
      "Hardwood, cedar & colored mulch",
      "Bed preparation & edging",
      "Old mulch removal",
      "Weed barrier installation",
    ],
    image: "/images/IMG_2766.jpg",
    secondImage: "/images/IMG_4380.jpg",
    imageAlt: "Fresh black mulch bed along house foundation",
    color: "from-emerald-900",
    leafIcon: false,
  },
  {
    id: "lawn-mowing",
    title: "Lawn Mowing",
    tagline: "Clean cuts. Perfect stripes. Every time.",
    description:
      "We use commercial-grade equipment to deliver a clean, even cut that keeps your lawn healthy and looking its best all season long.",
    features: [
      "Weekly & bi-weekly scheduling",
      "Precision edge trimming",
      "Sidewalk & driveway blowing",
      "Clipping cleanup & disposal",
    ],
    image: "/images/IMG_4156_v2.jpg",
    secondImage: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=400",
    imageAlt: "Freshly mowed lawn with clean stripes",
    color: "from-green-900",
    leafIcon: false,
  },
  {
    id: "landscaping",
    title: "Landscaping",
    tagline: "Transform your outdoor space.",
    description:
      "From garden bed redesigns to full landscape installations, we create outdoor spaces that add real value and curb appeal to your property.",
    features: [
      "Garden bed design & installation",
      "Shrub & tree planting",
      "Flower bed installation",
      "Stone edging & borders",
    ],
    image: "/images/IMG_4400_new.jpg",
    secondImage: "/images/IMG_4380.jpg",
    imageAlt: "Hydrangea garden bed with fresh mulch",
    color: "from-green-950",
    leafIcon: false,
  },
  {
    id: "fall-cleanups",
    title: "Fall Cleanups",
    tagline: "Ready your lawn for winter.",
    description:
      "A thorough fall cleanup sets your lawn up for a healthy spring. We remove leaves, cut back perennials, and leave your property looking sharp heading into the cold months.",
    features: [
      "Full leaf removal & disposal",
      "Garden bed cleanup",
      "Perennial trimming",
      "Debris hauling",
    ],
    image: "",
    secondImage: "",
    imageAlt: "",
    color: "from-amber-900",
    leafIcon: true,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-green-950 via-gray-950 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-green-600/15 rounded-full blur-3xl -translate-y-1/2" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">What We Offer</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-3 mb-5" style={{ fontFamily: "var(--font-montserrat)" }}>
            Our Services
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Professional lawn care and landscaping — done right, every time.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => (
        <section key={service.id} id={service.id} className={`py-0 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>

              {/* Image side */}
              <div className={`relative h-72 lg:h-auto min-h-[420px] ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                {service.leafIcon ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-orange-900 to-amber-800 flex items-center justify-center">
                    <svg viewBox="0 0 200 200" className="w-52 h-52 opacity-30 text-amber-300" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M100 10 C60 10, 10 50, 10 110 C10 155, 45 185, 100 185 C155 185, 190 155, 190 110 C190 50, 140 10, 100 10Z M100 30 C130 30, 170 60, 170 110 C170 145, 145 165, 100 165 C55 165, 30 145, 30 110 C30 60, 70 30, 100 30Z" />
                      <line x1="100" y1="185" x2="100" y2="155" strokeWidth="6" stroke="currentColor" strokeLinecap="round"/>
                      <line x1="100" y1="130" x2="65" y2="100" strokeWidth="4" stroke="currentColor" strokeLinecap="round" opacity="0.7"/>
                      <line x1="100" y1="130" x2="135" y2="100" strokeWidth="4" stroke="currentColor" strokeLinecap="round" opacity="0.7"/>
                      <line x1="100" y1="110" x2="75" y2="85" strokeWidth="3" stroke="currentColor" strokeLinecap="round" opacity="0.5"/>
                      <line x1="100" y1="110" x2="125" y2="85" strokeWidth="3" stroke="currentColor" strokeLinecap="round" opacity="0.5"/>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg viewBox="0 0 120 140" className="w-40 h-40 drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
                        <path d="M60 5 C30 5, 5 35, 5 70 C5 105, 30 130, 60 130 C90 130, 115 105, 115 70 C115 35, 90 5, 60 5Z" fill="#d97706" opacity="0.9"/>
                        <path d="M60 20 C38 20, 18 42, 18 70 C18 98, 38 115, 60 115 C82 115, 102 98, 102 70 C102 42, 82 20, 60 20Z" fill="#b45309" opacity="0.7"/>
                        <line x1="60" y1="130" x2="60" y2="108" stroke="#92400e" strokeWidth="4" strokeLinecap="round"/>
                        <line x1="60" y1="85" x2="38" y2="62" stroke="#92400e" strokeWidth="3" strokeLinecap="round"/>
                        <line x1="60" y1="85" x2="82" y2="62" stroke="#92400e" strokeWidth="3" strokeLinecap="round"/>
                        <line x1="60" y1="68" x2="44" y2="50" stroke="#92400e" strokeWidth="2" strokeLinecap="round"/>
                        <line x1="60" y1="68" x2="76" y2="50" stroke="#92400e" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                ) : (
                  <>
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} to-transparent opacity-40`} />
                    {/* Second image inset */}
                    <div className="absolute bottom-4 right-4 w-28 h-28 rounded-xl overflow-hidden border-2 border-white shadow-lg">
                      <Image
                        src={service.secondImage}
                        alt={service.imageAlt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Content side */}
              <div className={`bg-white p-10 lg:p-14 flex flex-col justify-center ${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                <span className="text-green-600 text-xs font-bold uppercase tracking-widest mb-3">Z&D Landscaping</span>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {service.title}
                </h2>
                <p className="text-green-600 font-semibold mb-5 italic">{service.tagline}</p>
                <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>
                <ul className="space-y-3 mb-10">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/free-quote" className="btn-primary text-center">Get a Free Quote</Link>
                  <a href={PHONE_HREF} className="btn-secondary text-center">Call {PHONE}</a>
                </div>
              </div>

            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Give us a call and we&apos;ll help you figure out exactly what your property needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/free-quote" className="btn-primary px-8 py-4">Request Free Quote</Link>
            <a href={PHONE_HREF} className="btn-outline-white px-8 py-4">Call {PHONE}</a>
          </div>
        </div>
      </section>
    </>
  );
}
