const YELP_URL = "https://www.yelp.com/biz/maria-hair-studio-san-jose";
const GOOGLE_URL =
  "https://www.google.com/search?q=maria+hair+studio+san+jose";

const testimonials = [
  {
    name: "Sarah L.",
    text: "I've been coming to Maria Hair Studio for over 3 years. The attention to detail and care they put into every visit is unmatched. My hair has never looked better!",
    rating: 5,
    source: "yelp" as const,
  },
  {
    name: "Jessica K.",
    text: "Best color work in San Jose! They really listen to what you want and always deliver. The head spa is also incredibly relaxing — a must-try!",
    rating: 5,
    source: "google" as const,
  },
  {
    name: "Michelle T.",
    text: "Finally found a salon that understands my hair. The perm came out exactly how I wanted. Professional, friendly, and so talented. Highly recommend!",
    rating: 5,
    source: "yelp" as const,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-5 h-5 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function YelpIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#FF1A1A">
      <path d="M12.271 10.563c-.2-.376-.985-.244-1.746-.015-.762.228-1.592.542-1.592.542s-.227.096-.293.2a.422.422 0 00-.009.382c.058.127.157.2.157.2l1.858 1.345c.278.202.568.156.679-.108.11-.264.147-.684.147-.684s.136-1.486-.2-1.862zm-.822 3.362c-.33-.078-.618.14-.618.14l-1.858 1.346s-.126.09-.184.216a.422.422 0 00.009.381c.066.105.293.2.293.2s.83.315 1.592.542c.762.228 1.547.361 1.747-.015.2-.376.063-1.488.063-1.488s-.037-.42-.147-.684c-.11-.264-.567-.56-.897-.638zm4.247-3.614c-.074-.12-.313-.168-.313-.168s-.887-.186-1.68-.282c-.793-.095-1.582-.103-1.709.302-.126.406.268 1.378.268 1.378s.157.38.31.607c.153.226.518.41.826.272.308-.138 2.03-1.478 2.03-1.478s.17-.127.244-.248a.422.422 0 00.024-.383zm-4.878-3.97c-.078.106-.06.335-.06.335s.146.91.332 1.686c.185.777.435 1.533.835 1.533.4 0 1.187-.826 1.187-.826s.266-.28.383-.466c.117-.185.118-.527-.102-.77-.22-.244-2.127-1.585-2.127-1.585s-.16-.111-.277-.167a.422.422 0 00-.171-.04c-.06 0-.122.014-.176.04a.347.347 0 00-.024.26zm-2.86 9.078c.218.143 1.535.58 1.535.58s.293.08.467.064a.422.422 0 00.333-.225c.06-.13.027-.366.027-.366s-.146-.91-.332-1.686c-.186-.777-.435-1.533-.835-1.533-.4 0-1.187.826-1.187.826s-.266.28-.383.466c-.117.186-.118.528.102.771.111.122.273.103.273.103z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-rose-500 font-semibold text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our Clients Say
          </h2>
          <p className="mt-4 text-neutral-600 text-lg">
            Don&apos;t just take our word for it — hear from our happy clients.
          </p>
        </div>

        {/* Review Platform Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <a
            href={YELP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-neutral-200 rounded-xl px-6 py-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-red-50">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#FF1A1A">
                <path d="M12.271 10.563c-.2-.376-.985-.244-1.746-.015-.762.228-1.592.542-1.592.542s-.227.096-.293.2a.422.422 0 00-.009.382c.058.127.157.2.157.2l1.858 1.345c.278.202.568.156.679-.108.11-.264.147-.684.147-.684s.136-1.486-.2-1.862zm-.822 3.362c-.33-.078-.618.14-.618.14l-1.858 1.346s-.126.09-.184.216a.422.422 0 00.009.381c.066.105.293.2.293.2s.83.315 1.592.542c.762.228 1.547.361 1.747-.015.2-.376.063-1.488.063-1.488s-.037-.42-.147-.684c-.11-.264-.567-.56-.897-.638zm4.247-3.614c-.074-.12-.313-.168-.313-.168s-.887-.186-1.68-.282c-.793-.095-1.582-.103-1.709.302-.126.406.268 1.378.268 1.378s.157.38.31.607c.153.226.518.41.826.272.308-.138 2.03-1.478 2.03-1.478s.17-.127.244-.248a.422.422 0 00.024-.383zm-4.878-3.97c-.078.106-.06.335-.06.335s.146.91.332 1.686c.185.777.435 1.533.835 1.533.4 0 1.187-.826 1.187-.826s.266-.28.383-.466c.117-.185.118-.527-.102-.77-.22-.244-2.127-1.585-2.127-1.585s-.16-.111-.277-.167a.422.422 0 00-.171-.04c-.06 0-.122.014-.176.04a.347.347 0 00-.024.26zm-2.86 9.078c.218.143 1.535.58 1.535.58s.293.08.467.064a.422.422 0 00.333-.225c.06-.13.027-.366.027-.366s-.146-.91-.332-1.686c-.186-.777-.435-1.533-.835-1.533-.4 0-1.187.826-1.187.826s-.266.28-.383.466c-.117.186-.118.528.102.771.111.122.273.103.273.103z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <StarRating count={5} />
              </div>
              <p className="text-sm text-neutral-500 mt-0.5">
                Read our reviews on <span className="font-semibold text-neutral-700">Yelp</span>
              </p>
            </div>
            <svg className="w-4 h-4 text-neutral-400 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-neutral-200 rounded-xl px-6 py-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <StarRating count={5} />
              </div>
              <p className="text-sm text-neutral-500 mt-0.5">
                Read our reviews on <span className="font-semibold text-neutral-700">Google</span>
              </p>
            </div>
            <svg className="w-4 h-4 text-neutral-400 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-neutral-50 rounded-2xl p-8 border border-neutral-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <StarRating count={testimonial.rating} />
                <div className="flex items-center gap-1 text-xs text-neutral-400">
                  {testimonial.source === "yelp" ? <YelpIcon /> : <GoogleIcon />}
                  <span>{testimonial.source === "yelp" ? "Yelp" : "Google"}</span>
                </div>
              </div>
              <p className="text-neutral-700 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
                  <span className="text-rose-600 font-semibold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span className="font-semibold text-neutral-900">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* More Reviews CTA */}
        <div className="mt-10 text-center">
          <p className="text-neutral-500 text-sm">
            Want to see more?{" "}
            <a
              href={YELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-500 font-semibold hover:text-rose-600"
            >
              Yelp Reviews
            </a>
            {" "}&bull;{" "}
            <a
              href={GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-500 font-semibold hover:text-rose-600"
            >
              Google Reviews
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
