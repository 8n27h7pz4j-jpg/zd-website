import Link from "next/link";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features?: string[];
}

export default function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  return (
    <div className="card group p-8 flex flex-col border border-gray-100 hover:border-green-200">
      <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 mb-5">
        {icon}
      </div>
      <h3
        className="text-xl font-bold text-gray-900 mb-3"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-5">{description}</p>
      {features && features.length > 0 && (
        <ul className="mt-auto space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {f}
            </li>
          ))}
        </ul>
      )}
      <Link
        href="/free-quote"
        className="mt-6 text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1 group-hover:gap-2 transition-all"
      >
        Get a Quote
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
