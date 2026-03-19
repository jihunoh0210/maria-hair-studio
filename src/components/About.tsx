const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Expert Stylists",
    description: "Highly trained professionals with years of experience in the latest techniques.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Premium Products",
    description: "We use only professional-grade, salon-quality products for the best results.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Personal Touch",
    description: "Every service is customized to your unique style, preferences, and hair type.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Easy Booking",
    description: "Book online anytime — convenient scheduling that fits your busy life.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div>
            <p className="text-rose-500 font-semibold text-sm tracking-widest uppercase mb-3">
              About Us
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Where Style Meets{" "}
              <span className="text-rose-500">Excellence</span>
            </h2>
            <p className="mt-6 text-neutral-600 text-lg leading-relaxed">
              At Maria Hair Studio, we believe that great hair transforms not
              just your look, but how you feel. Located in the heart of San
              Jose, our studio is a welcoming space where artistry and care come
              together.
            </p>
            <p className="mt-4 text-neutral-600 text-lg leading-relaxed">
              With over a decade of experience, our team specializes in
              everything from precision cuts and vibrant color to relaxing head
              spa treatments. We take the time to understand your vision and
              bring it to life.
            </p>
          </div>

          {/* Right - Value Props */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 hover:shadow-md transition-shadow"
              >
                <div className="inline-flex p-2.5 rounded-xl bg-rose-50 text-rose-500 mb-4">
                  {value.icon}
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
