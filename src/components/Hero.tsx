import Image from "next/image";

const BOOKING_URL = "https://maria-hair-studio.square.site/s/appointments";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/salon.jpg"
          alt="Maria Hair Studio Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 via-neutral-900/60 to-neutral-900/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-3xl">
          <p className="text-rose-300 font-semibold text-sm tracking-widest uppercase mb-4">
            Premium Hair Salon in San Jose
          </p>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Beauty,{" "}
            <span className="text-rose-400">Our Passion</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-neutral-200 max-w-xl leading-relaxed">
            Expert haircuts, stunning color, relaxing head spa, and
            personalized treatments — all tailored to bring out your best
            look.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-rose-500 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/25 hover:shadow-xl"
            >
              Book Your Appointment
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-4 rounded-full text-base font-semibold hover:border-white/60 hover:bg-white/10 transition-all"
            >
              Explore Services
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 flex gap-8 sm:gap-12">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white">10+</div>
              <div className="text-sm text-neutral-300 mt-1">Years Experience</div>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white">1000+</div>
              <div className="text-sm text-neutral-300 mt-1">Happy Clients</div>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white">9+</div>
              <div className="text-sm text-neutral-300 mt-1">Service Categories</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
