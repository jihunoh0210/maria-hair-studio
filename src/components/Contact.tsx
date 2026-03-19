const BOOKING_URL = "https://maria-hair-studio.square.site/s/appointments";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-rose-500 font-semibold text-sm tracking-widest uppercase mb-3">
            Visit Us
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Get In Touch
          </h2>
          <p className="mt-4 text-neutral-600 text-lg">
            We&apos;d love to hear from you. Stop by or book an appointment today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 flex items-start gap-4">
              <div className="inline-flex p-3 rounded-xl bg-rose-50 text-rose-500 shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">Address</h3>
                <p className="text-neutral-600">5205 Prospect Rd</p>
                <p className="text-neutral-600">San Jose, CA 95129</p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 flex items-start gap-4">
              <div className="inline-flex p-3 rounded-xl bg-rose-50 text-rose-500 shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">Phone</h3>
                <a
                  href="tel:+14082969027"
                  className="text-neutral-600 hover:text-rose-500 transition-colors"
                >
                  +1 (408) 296-9027
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 flex items-start gap-4">
              <div className="inline-flex p-3 rounded-xl bg-rose-50 text-rose-500 shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">Email</h3>
                <a
                  href="mailto:chaeukoh@gmail.com"
                  className="text-neutral-600 hover:text-rose-500 transition-colors"
                >
                  chaeukoh@gmail.com
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 flex items-start gap-4">
              <div className="inline-flex p-3 rounded-xl bg-rose-50 text-rose-500 shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">Hours</h3>
                <p className="text-neutral-600">Monday – Friday: 10:00 AM – 6:00 PM</p>
                <p className="text-neutral-600">Saturday: 10:00 AM – 7:00 PM</p>
                <p className="text-neutral-600">Sunday: 10:00 AM – 5:00 PM</p>
              </div>
            </div>

            {/* CTA */}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-rose-500 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-rose-600 transition-all shadow-lg shadow-rose-200"
            >
              Book Your Appointment
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-neutral-100 h-[500px] lg:h-auto min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.123!2d-121.973!3d37.298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb5285a4e5555%3A0x0!2s5205+Prospect+Rd%2C+San+Jose%2C+CA+95129!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Maria Hair Studio Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
