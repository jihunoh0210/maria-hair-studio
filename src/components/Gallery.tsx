import Image from "next/image";

const YELP_PHOTOS_URL =
  "https://www.yelp.com/biz_photos/maria-hair-studio-san-jose";
const GOOGLE_URL =
  "https://www.google.com/search?q=maria+hair+studio+san+jose";

const galleryImages = [
  {
    src: "/images/hair-black-curls.jpg",
    alt: "Elegant black curls styled at Maria Hair Studio",
  },
  {
    src: "/images/black-clean.jpg",
    alt: "Layered blowout with soft curls",
  },
  {
    src: "/images/curls-blonde.jpg",
    alt: "Beautiful blonde curls and waves",
  },
  {
    src: "/images/red-clean.jpg",
    alt: "Textured waves with warm tones",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-rose-500 font-semibold text-sm tracking-widest uppercase mb-3">
            Our Work
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            See the Results
          </h2>
          <p className="mt-4 text-neutral-600 text-lg">
            Real transformations from our talented stylists. Browse more on
            Yelp and Google.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {/* Large featured image */}
          <div className="relative rounded-2xl overflow-hidden md:col-span-2 md:row-span-2 aspect-[3/4] md:aspect-auto group">
            <Image
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>

          {/* Remaining images */}
          {galleryImages.slice(1).map((image, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden aspect-[3/4] group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          ))}

          {/* Salon interior as a wide image */}
          <div className="relative rounded-2xl overflow-hidden col-span-2 md:col-span-1 aspect-[4/3] group">
            <Image
              src="/images/salon.jpg"
              alt="Maria Hair Studio interior"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>
        </div>

        {/* View More Photos CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={YELP_PHOTOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#FF1A1A] text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-[#e01515] transition-all shadow-md"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.271 10.563c-.2-.376-.985-.244-1.746-.015-.762.228-1.592.542-1.592.542s-.227.096-.293.2a.422.422 0 00-.009.382c.058.127.157.2.157.2l1.858 1.345c.278.202.568.156.679-.108.11-.264.147-.684.147-.684s.136-1.486-.2-1.862zm-.822 3.362c-.33-.078-.618.14-.618.14l-1.858 1.346s-.126.09-.184.216a.422.422 0 00.009.381c.066.105.293.2.293.2s.83.315 1.592.542c.762.228 1.547.361 1.747-.015.2-.376.063-1.488.063-1.488s-.037-.42-.147-.684c-.11-.264-.567-.56-.897-.638zm4.247-3.614c-.074-.12-.313-.168-.313-.168s-.887-.186-1.68-.282c-.793-.095-1.582-.103-1.709.302-.126.406.268 1.378.268 1.378s.157.38.31.607c.153.226.518.41.826.272.308-.138 2.03-1.478 2.03-1.478s.17-.127.244-.248a.422.422 0 00.024-.383zm-4.878-3.97c-.078.106-.06.335-.06.335s.146.91.332 1.686c.185.777.435 1.533.835 1.533.4 0 1.187-.826 1.187-.826s.266-.28.383-.466c.117-.185.118-.527-.102-.77-.22-.244-2.127-1.585-2.127-1.585s-.16-.111-.277-.167a.422.422 0 00-.171-.04c-.06 0-.122.014-.176.04a.347.347 0 00-.024.26zm-2.86 9.078c.218.143 1.535.58 1.535.58s.293.08.467.064a.422.422 0 00.333-.225c.06-.13.027-.366.027-.366s-.146-.91-.332-1.686c-.186-.777-.435-1.533-.835-1.533-.4 0-1.187.826-1.187.826s-.266.28-.383.466c-.117.186-.118.528.102.771.111.122.273.103.273.103z" />
            </svg>
            View 53+ Photos on Yelp
          </a>
          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-neutral-700 px-8 py-4 rounded-full text-base font-semibold hover:bg-neutral-100 transition-all shadow-md border border-neutral-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            View Photos on Google
          </a>
        </div>
      </div>
    </section>
  );
}
