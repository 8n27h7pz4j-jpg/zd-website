import type { Metadata } from "next";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Our Work | Z&D Landscaping",
  description:
    "Browse Z&D Landscaping's portfolio of completed lawn care, mulching, landscaping, and fall cleanup projects. Call (267) 894-6861.",
};

const photos = [
  {
    src: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Beautifully striped mowed lawn in front of house",
    category: "Lawn Mowing",
  },
  {
    src: "/images/IMG_4380.jpg",
    alt: "Tree ring mulch bed with white flowers",
    category: "Mulching",
  },
  {
    src: "/images/IMG_2766.jpg",
    alt: "Fresh black mulch bed along house foundation",
    category: "Mulching",
  },
  {
    src: "/images/IMG_4400_new.jpg",
    alt: "Hydrangea garden bed with fresh mulch beside barn",
    category: "Mulching",
  },
  {
    src: "/images/IMG_4156_v2.jpg",
    alt: "Freshly mowed lawn with clean stripes",
    category: "Lawn Mowing",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-green-950 via-gray-950 to-gray-900 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-green-600/15 rounded-full blur-3xl -translate-y-1/2" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Portfolio</span>
          <h1
            className="text-4xl md:text-5xl font-extrabold text-white mt-3 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Work
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Real results from real projects. Browse our completed jobs across lawn care, mulching, landscaping, and fall cleanups.
          </p>
        </div>
      </section>

      <Gallery photos={photos} />
    </>
  );
}
