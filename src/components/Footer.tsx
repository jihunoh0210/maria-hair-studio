import Logo from "./Logo";

const BOOKING_URL = "https://maria-hair-studio.square.site/s/appointments";
const YELP_URL = "https://www.yelp.com/biz/maria-hair-studio-san-jose";
const GOOGLE_URL =
  "https://www.google.com/search?q=maria+hair+studio+san+jose";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      {/* CTA Banner */}
      <div className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ready for a New Look?
          </h2>
          <p className="text-neutral-400 text-lg mb-8 max-w-xl mx-auto">
            Book your appointment today and let our expert stylists transform
            your hair.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-rose-500 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-rose-600 transition-all shadow-lg"
          >
            Book Now
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo size="sm" />
              <span
                className="text-lg font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Maria Hair Studio
              </span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              Premium hair salon in San Jose, CA. Expert cuts, color, perms,
              head spa, and treatments.
            </p>
            {/* Social / Review Links */}
            <div className="flex items-center gap-3">
              <a
                href={YELP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-neutral-800 hover:bg-red-600 transition-colors"
                aria-label="Yelp"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.271 10.563c-.2-.376-.985-.244-1.746-.015-.762.228-1.592.542-1.592.542s-.227.096-.293.2a.422.422 0 00-.009.382c.058.127.157.2.157.2l1.858 1.345c.278.202.568.156.679-.108.11-.264.147-.684.147-.684s.136-1.486-.2-1.862zm-.822 3.362c-.33-.078-.618.14-.618.14l-1.858 1.346s-.126.09-.184.216a.422.422 0 00.009.381c.066.105.293.2.293.2s.83.315 1.592.542c.762.228 1.547.361 1.747-.015.2-.376.063-1.488.063-1.488s-.037-.42-.147-.684c-.11-.264-.567-.56-.897-.638zm4.247-3.614c-.074-.12-.313-.168-.313-.168s-.887-.186-1.68-.282c-.793-.095-1.582-.103-1.709.302-.126.406.268 1.378.268 1.378s.157.38.31.607c.153.226.518.41.826.272.308-.138 2.03-1.478 2.03-1.478s.17-.127.244-.248a.422.422 0 00.024-.383zm-4.878-3.97c-.078.106-.06.335-.06.335s.146.91.332 1.686c.185.777.435 1.533.835 1.533.4 0 1.187-.826 1.187-.826s.266-.28.383-.466c.117-.185.118-.527-.102-.77-.22-.244-2.127-1.585-2.127-1.585s-.16-.111-.277-.167a.422.422 0 00-.171-.04c-.06 0-.122.014-.176.04a.347.347 0 00-.024.26zm-2.86 9.078c.218.143 1.535.58 1.535.58s.293.08.467.064a.422.422 0 00.333-.225c.06-.13.027-.366.027-.366s-.146-.91-.332-1.686c-.186-.777-.435-1.533-.835-1.533-.4 0-1.187.826-1.187.826s-.266.28-.383.466c-.117.186-.118.528.102.771.111.122.273.103.273.103z" />
                </svg>
              </a>
              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-neutral-800 hover:bg-blue-600 transition-colors"
                aria-label="Google"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-neutral-400 hover:text-rose-400 text-sm transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-neutral-400 hover:text-rose-400 text-sm transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-neutral-400 hover:text-rose-400 text-sm transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="text-neutral-400 hover:text-rose-400 text-sm transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-rose-400 text-sm transition-colors"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>5205 Prospect Rd, San Jose, CA 95129</li>
              <li>
                <a href="tel:+14082969027" className="hover:text-rose-400 transition-colors">
                  +1 (408) 296-9027
                </a>
              </li>
              <li>
                <a href="mailto:chaeukoh@gmail.com" className="hover:text-rose-400 transition-colors">
                  chaeukoh@gmail.com
                </a>
              </li>
              <li className="pt-2">Mon – Fri: 10:00 AM – 6:00 PM</li>
              <li>Saturday: 10:00 AM – 7:00 PM</li>
              <li>Sunday: 10:00 AM – 5:00 PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-12 pt-8 text-center">
          <p className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} Maria Hair Studio. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
