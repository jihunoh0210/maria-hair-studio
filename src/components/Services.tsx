const BOOKING_URL = "https://book.squareup.com/appointments/iuw3ccmp44ano7/location/LPGD69R2P9WX3/services";

const services = [
  {
    title: "Women's Haircut",
    description:
      "Precision cuts tailored to your face shape, hair texture, and lifestyle. Includes consultation, shampoo, and styling.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: "from-rose-50 to-pink-50",
    accent: "bg-rose-100 text-rose-600",
  },
  {
    title: "Color Services",
    description:
      "From single process color to full highlights and one-cup bleach — achieve the perfect shade with professional-grade products.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    gradient: "from-amber-50 to-orange-50",
    accent: "bg-amber-100 text-amber-600",
  },
  {
    title: "Perms",
    description:
      "Beautiful, long-lasting curls and waves customized to your desired volume and style. Gentle formulas for healthy results.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    gradient: "from-purple-50 to-violet-50",
    accent: "bg-purple-100 text-purple-600",
  },
  {
    title: "Head Spa",
    description:
      "A deeply relaxing scalp treatment that promotes hair health, relieves tension, and leaves you feeling refreshed and renewed.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    gradient: "from-teal-50 to-cyan-50",
    accent: "bg-teal-100 text-teal-600",
  },
  {
    title: "Treatments",
    description:
      "Restore and revitalize your hair with deep conditioning, keratin smoothing, and other specialized repair treatments.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    gradient: "from-emerald-50 to-green-50",
    accent: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Men's Services",
    description:
      "Sharp, clean cuts and grooming services designed specifically for men. Classic and modern styles available.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    gradient: "from-blue-50 to-indigo-50",
    accent: "bg-blue-100 text-blue-600",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-rose-500 font-semibold text-sm tracking-widest uppercase mb-3">
            Our Services
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What We Offer
          </h2>
          <p className="mt-4 text-neutral-600 text-lg">
            From classic cuts to advanced color techniques, we have everything
            you need to look and feel your best.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group relative rounded-2xl bg-gradient-to-br ${service.gradient} p-8 hover:shadow-lg transition-all duration-300 border border-neutral-100`}
            >
              <div className={`inline-flex p-3 rounded-xl ${service.accent} mb-5`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                {service.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-semibold text-rose-500 hover:text-rose-600 transition-colors"
              >
                Book Now
                <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Additional Services Note */}
        <div className="mt-12 text-center">
          <p className="text-neutral-500 mb-4">
            We also offer Junior Services, additional styling, and more.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-neutral-900 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-neutral-800 transition-colors"
          >
            View All Services & Pricing
            <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
