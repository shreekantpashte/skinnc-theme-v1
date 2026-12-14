import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkinnĆ Aesthetics Clinic" },
      { name: "description", content: "The home of SkinnĆ Aesthetics Clinic." },
      { property: "og:title", content: "SkinnĆ Aesthetics Clinic" },
      { property: "og:description", content: "The home of SkinnĆ Aesthetics Clinic." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function Reveal({
  children,
  className = "",
  delay = 0
}: {
  children: ReactNode,
  className?: string,
  delay?: number
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 700ms ease-out ${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

function HomePage() {
  const slides = [
    { src: "/images/hero/hero-01.jpg", theme: "dark", headline: "Personalised Skin, Hair & Aesthetic Care", subheadline: "A modern clinic focused on understanding individual concerns and recommending treatments based on assessment, suitability, and realistic expectations." },
    { src: "/images/hero/hero-02.jpg", theme: "light", headline: "Educational & Clear Guidance", subheadline: "We believe in transparent communication, taking the time to thoroughly explain each treatment so you know exactly what to expect from your care plan." },
    { src: "/images/hero/hero-03.jpg", theme: "dark", headline: "Clinical Responsibility First", subheadline: "Every recommendation is made with your well-being at the forefront, prioritising safety, proven methods, and outcomes you can trust." },
    { src: "/images/hero/hero-04.jpg", theme: "light", headline: "Premium Yet Approachable", subheadline: "Experience a welcoming, elevated environment where advanced aesthetics meet thoughtful, personal attention focused entirely on your needs." }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedInstagramVideo, setSelectedInstagramVideo] = useState<number | null>(null);

  const instagramVideos = [
    "/videos/instagram/instagram-01.mp4",
    "/videos/instagram/instagram-02.mp4",
    "/videos/instagram/instagram-03.mp4",
    "/videos/instagram/instagram-04.mp4",
    "/videos/instagram/instagram-05.mp4",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const isDark = slides[currentSlide]?.theme === "dark";

  // Reviews Data
  const reviews = [
    {
      name: "Namrata Sabale",
      date: "Edited 4 weeks ago",
      text: "Amazing Experience ✨\n\nI had the Fire & Ice Facial at Skinn C Aesthetic, and I absolutely loved my experience! The ambiance was beautiful, the fragrance was so pleasant, and the entire clinic had such a calming vibe. The facial left my skin feeling fresh, smooth, and glowing. Truly a relaxing and wonderful experience! Highly recommended. 💗✨",
      url: "https://maps.app.goo.gl/MGzGmeMxo3UfuiR66"
    },
    {
      name: "NATHANEL MEITHAILUNG",
      date: "a week ago",
      text: "Had a great experience with the chemical peel treatment. The procedure was explained well and done professionally. My skin felt smoother and fresher after the session. Really happy with the experience and services. I would suggest Skinn C for better experience and result, If you are looking for any skin treatment.",
      url: "https://maps.app.goo.gl/DkCgyH7xRMLvuHBd6"
    },
    {
      name: "Gayatri Dandale",
      date: "2 weeks ago",
      text: "Tried the Carbon Hollywood Facial for the first time and had a really good experience. The Carbon Blast looks a little scary at first, but honestly, it doesn’t hurt at all. The whole treatment was quite comfortable, and my skin felt so clean, smooth and fresh afterwards. I could also see a nice glow right away. Really happy with the results and would definitely do it again!",
      url: "https://maps.app.goo.gl/truP1CVBoQr4uejb7"
    },
    {
      name: "Divya Patil",
      date: "2 weeks ago",
      text: "I visited for my hair fall concern and tried the Meso Hair Infusion treatment. Honestly, I was a little nervous about the microneedling at first, but ma’am made me feel very comfortable and explained the procedure properly. The overall experience was good, and the treatment was much more comfortable than I expected. I’ll definitely continue my sessions and am looking forward to seeing more results. If you are in PCMC and have any skin or hair concerns, you can definitely visit Skinn C aesthetic clinic.",
      url: "https://maps.app.goo.gl/cahjiLTZqSKuC9Bz6"
    }
  ];

  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeReview, setActiveReview] = useState(0);

  const handleReviewScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const card = carouselRef.current.children[0] as HTMLElement;
      if (card) {
        const cardWidth = card.offsetWidth;
        const index = Math.round(scrollLeft / cardWidth);
        setActiveReview(index);
      }
    }
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const card = carouselRef.current.children[0] as HTMLElement;
      if (card) {
        const scrollAmount = direction === "left" ? -card.offsetWidth : card.offsetWidth;
        carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // Dynamic Styles based on the active slide's theme
  const textPrimary = isDark ? "text-[#F9F6F0]" : "text-[#3E3028]";
  const textSecondary = isDark ? "text-[#D5CCBF]" : "text-[#66574D]";
  const textEyebrow = isDark ? "text-[#D5CCBF]" : "text-[#A49688]";
  const bgDecorator = isDark ? "bg-[#F9F6F0]/20" : "bg-[#3E3028]/15";

  const btnPrimary = isDark
    ? "border-[#F9F6F0] bg-[#F9F6F0] text-[#3E3028] hover:bg-transparent hover:text-[#F9F6F0]"
    : "border-[#3E3028] bg-[#3E3028] text-[#F9F6F0] hover:bg-transparent hover:text-[#3E3028]";

  const btnSecondary = isDark
    ? "border-[#D5CCBF]/50 text-[#F9F6F0] hover:border-[#F9F6F0] hover:bg-[#F9F6F0]/5"
    : "border-[#D5CCBF] text-[#3E3028] hover:border-[#3E3028] hover:bg-[#3E3028]/5";

  return (
    <main>
      <section className="relative w-full min-h-[90vh] md:min-h-screen flex flex-col justify-center overflow-hidden bg-[#F9F6F0] transition-colors duration-1000">

        {/* Background Images with Ken Burns effect */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <img
                src={slide.src}
                alt=""
                fetchPriority="high"
                decoding="async"
                className={`w-full h-full object-cover object-[70%_center] md:object-[80%_center] transition-transform duration-[10000ms] ease-out ${
                  index === currentSlide ? "scale-105" : "scale-100"
                }`}
              />
              {/* Very minimal subtle gradient edge to guarantee readability just in case, without heavy overlays */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${
                  slide.theme === 'dark' ? 'from-[#1A1512]/30' : 'from-[#F9F6F0]/40'
                } via-transparent to-transparent opacity-60`}
              ></div>
            </div>
          ))}
        </div>

        {/* Framing / Editorial Lines removed */}

        {/* Content */}
        <div className="relative z-20 w-full max-w-[90rem] mx-auto px-6 md:px-12 flex flex-col justify-center h-full flex-grow">
          <div className="max-w-xl md:max-w-2xl py-24 md:py-32">

            {/* Subtle editorial marker */}
            <div className="flex items-center gap-4 mb-8 md:mb-10">
              <span className={`h-[1px] w-12 ${bgDecorator} transition-colors duration-1000`}></span>
              <span className={`text-[0.65rem] tracking-[0.3em] uppercase ${textEyebrow} transition-colors duration-1000`}>
                SkinnĆ AESTHETICS CLINIC
              </span>
            </div>

            <h1 className={`font-serif text-[2.75rem] md:text-5xl lg:text-[4.75rem] leading-[1.05] mb-8 font-normal tracking-tight transition-colors duration-1000 ${textPrimary}`}>
              {slides[currentSlide]?.headline}
            </h1>

            <p className={`font-serif text-[1.1rem] md:text-[1.35rem] leading-[1.6] mb-12 max-w-md transition-colors duration-1000 ${textSecondary}`}>
              {slides[currentSlide]?.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5">
              <a
                href="/contact#consultation-form"
                className={`flex items-center justify-center border px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-500 w-full sm:w-auto ${btnPrimary}`}
              >
             Book Consultation
           </a>
              <a
                href="https://wa.me/919112241419"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center border px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-500 w-full sm:w-auto ${btnSecondary}`}
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Elements: Indicators (Left-aligned, No numbers) */}
        <div className="absolute bottom-8 md:bottom-12 left-0 right-0 z-20 px-6 md:px-12">
          <div className="max-w-[90rem] mx-auto flex items-center justify-start">
            {/* Indicators */}
            <div className="flex gap-2 md:gap-3 items-center">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-[1px] transition-all duration-700 ease-in-out ${
                    index === currentSlide
                    ? `w-12 md:w-20 ${isDark ? 'bg-[#F9F6F0]' : 'bg-[#3E3028]'}`
                    : `w-4 md:w-6 ${bgDecorator} hover:w-8`
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* About Section */}
      <section className="w-full bg-[#F9F6F0] py-24 md:py-40 px-6 md:px-12">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Text Content */}
          <Reveal className="w-full lg:w-[45%] flex flex-col justify-center">

            <div className="flex items-center gap-4 mb-8">
              <span className="h-[1px] w-12 bg-[#A49688]"></span>
              <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                ABOUT SkinnĆ
              </span>
            </div>

            <h2 className="font-serif text-[2.25rem] md:text-4xl lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-8 font-normal tracking-tight">
              Care That Starts With Understanding
            </h2>

            <div className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] leading-[1.7] flex flex-col gap-6 mb-12 max-w-lg">
              <p>
                At SkinnĆ Aesthetics Clinic, we offer comprehensive aesthetic care spanning Skin Concerns, Skin Treatments, Laser & Light, Hair & Scalp care, and Doctor-Led Treatments.
              </p>
              <p>
                We believe in assessing your needs first, providing clear, educational guidance, and recommending solutions based on clinical suitability and realistic expectations.
              </p>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center justify-center border border-[#3E3028] bg-transparent text-[#3E3028] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[#3E3028] hover:text-[#F9F6F0]"
              >
                Know More About Us
              </Link>
            </div>
          </Reveal>

          {/* Image Content */}
          <Reveal delay={150} className="w-full lg:w-[55%]">
            <div className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[6/5] xl:aspect-[4/3] overflow-hidden">
              <img
                src="/images/about/about-story.png"
                alt="SkinnĆ Aesthetics Clinic"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-[#F9F6F0] py-20 md:py-32 px-6 md:px-12 border-t border-[#D5CCBF]/30">
        <div className="max-w-[90rem] mx-auto">

          {/* Section Header */}
          <Reveal className="mb-16 md:mb-20 flex flex-col items-center text-center">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
              <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                OUR SERVICES
              </span>
              <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
            </div>
            <h2 className="font-serif text-[2.25rem] md:text-4xl lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-6 font-normal tracking-tight">
              Personalised Skin, Hair & Aesthetic Care
            </h2>
            <p className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] max-w-2xl leading-[1.6]">
              Explore treatments recommended based on careful assessment, clinical suitability, and realistic expectations aligned with your specific skin and hair goals.
            </p>
          </Reveal>

          {/* Services Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-12 w-full">

            {/* SKIN */}
            <Reveal delay={0}>
              <Link to="/services" search={{ category: "skin" }} className="group flex flex-col h-full">
                <div className="relative w-full aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src="/images/services/skin-care.png"
                    alt="Skin Treatments"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-[1.5rem] lg:text-[1.75rem] text-[#3E3028] mb-3 transition-colors duration-300">Skin</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] mb-6 flex-grow">
                  Responsible aesthetics to address specific Skin Concerns and deliver comprehensive Skin Treatments for overall skin health.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Skin Treatments <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>

            {/* HAIR */}
            <Reveal delay={150}>
              <Link to="/services" search={{ category: "hair" }} className="group flex flex-col h-full">
                <div className="relative w-full aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src="/images/services/hair-care.png"
                    alt="Hair Treatments"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-[1.5rem] lg:text-[1.75rem] text-[#3E3028] mb-3 transition-colors duration-300">Hair</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] mb-6 flex-grow">
                  Carefully assessed Hair & Scalp treatments focused on managing hair fall, promoting growth, and restoring clinical balance.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Hair Treatments <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>

            {/* AESTHETICS */}
            <Reveal delay={300}>
              <Link to="/services" search={{ category: "doctor-led-treatments" }} className="group flex flex-col h-full">
                <div className="relative w-full aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src="/images/services/aesthetic-care.png"
                    alt="Aesthetic Care"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-[1.5rem] lg:text-[1.75rem] text-[#3E3028] mb-3 transition-colors duration-300">Aesthetic Care</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] mb-6 flex-grow">
                  Premium Doctor-Led Treatments, Laser therapies, and advanced aesthetic care designed to safely enhance and rejuvenate.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Aesthetic Care <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Treatments Section */}
      <section className="w-full bg-[#F9F6F0] py-20 md:py-28 px-6 md:px-12 border-t border-[#D5CCBF]/30">
        <div className="max-w-[90rem] mx-auto">

          {/* Section Header */}
          <Reveal className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-12">
            <div className="max-w-xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
                <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                  FEATURED TREATMENTS
                </span>
              </div>
              <h2 className="font-serif text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-0 font-normal tracking-tight">
                Focused Care For Your Concerns
              </h2>
            </div>
            <p className="text-[#66574D] text-[1.05rem] md:text-[1.1rem] leading-[1.6] max-w-[20rem] xl:max-w-sm pb-1">
              Explore some of the premium treatments available across our core areas of care.
            </p>
          </Reveal>

          {/* Treatment List Hybrid Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[#D5CCBF]/50">

            {/* Item 1 */}
            <Reveal delay={0} className="border-b border-r border-[#D5CCBF]/50">
              <Link to="/services" search={{ category: "skin" }} className="group p-8 lg:p-10 flex flex-col h-full hover:bg-[#3E3028]/5 transition-colors duration-500">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] mb-10 transition-colors duration-300 group-hover:text-[#3E3028]">01</span>
                <h3 className="font-serif text-[1.45rem] lg:text-[1.65rem] text-[#3E3028] mb-4">Acne & Acne Marks</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] flex-grow mb-10">
                  Targeted Skin Treatments and clinically responsible approaches for active acne and stubborn acne marks.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Treatment <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>

            {/* Item 2 */}
            <Reveal delay={150} className="border-b border-r border-[#D5CCBF]/50">
              <Link to="/services" search={{ category: "skin" }} className="group p-8 lg:p-10 flex flex-col h-full hover:bg-[#3E3028]/5 transition-colors duration-500">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] mb-10 transition-colors duration-300 group-hover:text-[#3E3028]">02</span>
                <h3 className="font-serif text-[1.45rem] lg:text-[1.65rem] text-[#3E3028] mb-4">Pigmentation</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] flex-grow mb-10">
                  Advanced protocols, including targeted Laser & Light therapies, to manage uneven skin tone and pigmentation.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Treatment <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>

            {/* Item 3 */}
            <Reveal delay={300} className="border-b border-r border-[#D5CCBF]/50">
              <Link to="/services" search={{ category: "hair" }} className="group p-8 lg:p-10 flex flex-col h-full hover:bg-[#3E3028]/5 transition-colors duration-500">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] mb-10 transition-colors duration-300 group-hover:text-[#3E3028]">03</span>
                <h3 className="font-serif text-[1.45rem] lg:text-[1.65rem] text-[#3E3028] mb-4">Hair Fall</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] flex-grow mb-10">
                  Specialised Hair & Scalp assessments and focused treatments designed to effectively address hair fall concerns.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Treatment <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>

            {/* Item 4 */}
            <Reveal delay={450} className="border-b border-r border-[#D5CCBF]/50">
              <Link to="/services" search={{ category: "skin" }} className="group p-8 lg:p-10 flex flex-col h-full hover:bg-[#3E3028]/5 transition-colors duration-500">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] mb-10 transition-colors duration-300 group-hover:text-[#3E3028]">04</span>
                <h3 className="font-serif text-[1.45rem] lg:text-[1.65rem] text-[#3E3028] mb-4">Skin Rejuvenation</h3>
                <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.6] flex-grow mb-10">
                  Aesthetic refreshment driven by specialised Doctor-Led Treatments to improve overall skin vitality and appearance.
                </p>
                <div className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-[0.14em] text-[#3E3028] flex items-center gap-2 font-medium">
                  Explore Treatment <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>

          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="w-full bg-[#F9F6F0] py-20 md:py-32 px-6 md:px-12 border-t border-[#D5CCBF]/30">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row items-stretch gap-16 lg:gap-24">

          {/* Left Side: Image Content */}
          <Reveal className="w-full lg:w-[45%]">
            <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] overflow-hidden">
              <div className="absolute inset-0 border border-[#D5CCBF] overflow-hidden">
                <video
                  src="/videos/approach-video.mp4"
                  autoPlay
                  muted
                  loop
                  controls
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Side: Text Content & List */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center">

            <Reveal delay={150}>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-8 md:w-12 bg-[#A49688]"></span>
                <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                  OUR APPROACH
                </span>
              </div>

              <h2 className="font-serif text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-6 font-normal tracking-tight">
                A Clinical Approach to Aesthetics
              </h2>

              <p className="text-[#66574D] text-[1.05rem] md:text-[1.1rem] leading-[1.6] mb-12 max-w-xl">
                We focus on a clinically responsible assessment, offering clear, educational guidance and helping you choose the right treatment with realistic expectations.
              </p>
            </Reveal>

            {/* Vertical List */}
            <div className="flex flex-col border-t border-[#D5CCBF]/40">

              {/* Point 1 */}
              <Reveal delay={250} className="py-6 lg:py-8 border-b border-[#D5CCBF]/40 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 group">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] shrink-0 sm:mt-2 transition-colors duration-300 group-hover:text-[#3E3028]">01</span>
                <div>
                  <h3 className="font-serif text-[1.35rem] lg:text-[1.5rem] text-[#3E3028] mb-2">Personalised Care</h3>
                  <p className="text-[#66574D] text-[0.95rem] lg:text-[1rem] leading-[1.6]">
                    We take time to medically and personally assess your specific skin and hair concerns.
                  </p>
                </div>
              </Reveal>

              {/* Point 2 */}
              <Reveal delay={350} className="py-6 lg:py-8 border-b border-[#D5CCBF]/40 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 group">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] shrink-0 sm:mt-2 transition-colors duration-300 group-hover:text-[#3E3028]">02</span>
                <div>
                  <h3 className="font-serif text-[1.35rem] lg:text-[1.5rem] text-[#3E3028] mb-2">Educational Guidance</h3>
                  <p className="text-[#66574D] text-[0.95rem] lg:text-[1rem] leading-[1.6]">
                    We communicate openly about suitability, methods, and the rationale behind every recommendation.
                  </p>
                </div>
              </Reveal>

              {/* Point 3 */}
              <Reveal delay={450} className="py-6 lg:py-8 border-b border-[#D5CCBF]/40 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 group">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] shrink-0 sm:mt-2 transition-colors duration-300 group-hover:text-[#3E3028]">03</span>
                <div>
                  <h3 className="font-serif text-[1.35rem] lg:text-[1.5rem] text-[#3E3028] mb-2">Clinical Responsibility</h3>
                  <p className="text-[#66574D] text-[0.95rem] lg:text-[1rem] leading-[1.6]">
                    Our recommendations prioritise your wellbeing, safety, and evidence-based aesthetic care.
                  </p>
                </div>
              </Reveal>

              {/* Point 4 */}
              <Reveal delay={550} className="py-6 lg:py-8 border-b border-[#D5CCBF]/40 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 group">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] shrink-0 sm:mt-2 transition-colors duration-300 group-hover:text-[#3E3028]">04</span>
                <div>
                  <h3 className="font-serif text-[1.35rem] lg:text-[1.5rem] text-[#3E3028] mb-2">Realistic Expectations</h3>
                  <p className="text-[#66574D] text-[0.95rem] lg:text-[1rem] leading-[1.6]">
                    We are transparent about the results you can achieve, ensuring you feel confident in your journey.
                  </p>
                </div>
              </Reveal>

              {/* Point 5 */}
              <Reveal delay={650} className="py-6 lg:py-8 border-b border-[#D5CCBF]/40 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 group">
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] shrink-0 sm:mt-2 transition-colors duration-300 group-hover:text-[#3E3028]">05</span>
                <div>
                  <h3 className="font-serif text-[1.35rem] lg:text-[1.5rem] text-[#3E3028] mb-2">Premium but Approachable Experience</h3>
                  <p className="text-[#66574D] text-[0.95rem] lg:text-[1rem] leading-[1.6]">
                    A modern, elevated environment designed for your comfort, ensuring you always feel welcome.
                  </p>
                </div>
              </Reveal>

            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full bg-[#F9F6F0] py-20 md:py-32 px-6 md:px-12 border-t border-[#D5CCBF]/30 overflow-hidden">
        <div className="max-w-[90rem] mx-auto">

          {/* Section Header */}
          <Reveal className="flex flex-col md:flex-row justify-between md:items-end gap-10 mb-12 md:mb-20">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
                <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                  PATIENT REVIEWS
                </span>
              </div>
              <h2 className="font-serif text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-0 font-normal tracking-tight">
                What Our Patients Say
              </h2>
            </div>

            {/* Rating Area */}
            <div className="flex flex-col md:items-end">
              <div className="flex items-center gap-3">
                <span className="text-[2rem] md:text-[2.5rem] font-serif text-[#3E3028] leading-none">5.0</span>
                <div className="flex text-[#FBBC04] text-[1.25rem] md:text-[1.5rem] tracking-widest">
                  ★★★★★
                </div>
              </div>
              <p className="text-[#66574D] text-[0.7rem] mt-2 tracking-[0.15em] uppercase font-medium">Google Rating</p>
            </div>
          </Reveal>

          <Reveal delay={200} className="relative">
            {/* Carousel Container */}
            <div
              ref={carouselRef}
              onScroll={handleReviewScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-6 lg:gap-8 pb-8 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {reviews.map((review, i) => (
                <div key={i} className="shrink-0 w-[85%] sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] snap-start bg-white border border-[#D5CCBF]/50 p-8 lg:p-10 flex flex-col justify-between min-h-[320px]">

                  <div>
                    {/* Top Top */}
                    <div className="flex justify-between items-start mb-8">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#3E3028]/5 border border-[#D5CCBF]/50 flex items-center justify-center text-[#A49688] font-serif text-lg">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-[#3E3028] font-medium text-[0.95rem]">{review.name}</h4>
                          <p className="text-[#A49688] text-[0.7rem] uppercase tracking-wider mt-1">{review.date}</p>
                        </div>
                      </div>
                      {/* Google Logo text treatment & stars */}
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[0.65rem] font-bold tracking-wider text-[#66574D]">Google</span>
                        <div className="text-[#FBBC04] text-[0.8rem] tracking-widest">★★★★★</div>
                      </div>
                    </div>
                    {/* Review text */}
                    <p className="text-[#66574D] text-[0.95rem] lg:text-[1.05rem] leading-[1.7] mb-8 whitespace-pre-line">
                      {review.text}
                    </p>
                  </div>

                  {/* Bottom link */}
                  <a href={review.url} target="_blank" rel="noopener noreferrer" className="text-[0.65rem] uppercase tracking-[0.14em] text-[#A49688] flex items-center gap-2 font-medium hover:text-[#3E3028] transition-colors w-max">
                    Read on Google <span className="transition-transform duration-300 ease-out hover:translate-x-1">→</span>
                  </a>
                </div>
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center mt-6 border-t border-[#D5CCBF]/30 pt-6">
              {/* Pagination text */}
              <div className="text-[0.7rem] font-medium tracking-[0.2em] text-[#3E3028]">
                {String(activeReview + 1).padStart(2, "0")} <span className="text-[#D5CCBF] mx-1">/</span> {String(reviews.length).padStart(2, "0")}
              </div>

              {/* Reviews CTA */}
              <a
                href="https://www.google.com/search?client=ms-android-samsung-rvo1&hs=B17&sca_esv=3cb11f4b13d19c80&hl=en-IN&cs=1&sxsrf=APpeQnvXmjpZrT65UvJzHc1isRE2evwSIg:1786964433377&kgmid=/g/11zwm_bhjf&q=Skinn+C+Aesthetics+Clinic&shem=epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/act/m1/4&kgs=0432089d2a20b227&utm_source=epsd1,ltae,rimspwouoe,sh/x/loc/act/m1/4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-[#3E3028] bg-transparent text-[#3E3028] px-9 py-[0.85rem] text-[0.65rem] uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[#3E3028] hover:text-[#F9F6F0]"
              >
                Read All Reviews on Google
              </a>

              {/* Arrows */}
              <div className="flex gap-3 justify-self-end">
                <button
                  onClick={() => scrollCarousel('left')}
                  className="w-10 h-10 border border-[#D5CCBF] rounded-full flex items-center justify-center text-[#3E3028] hover:bg-[#3E3028] hover:border-[#3E3028] hover:text-[#F9F6F0] transition-colors"
                  aria-label="Previous review"
                >
                  <span className="-ml-1">←</span>
                </button>
                <button
                  onClick={() => scrollCarousel('right')}
                  className="w-10 h-10 border border-[#D5CCBF] rounded-full flex items-center justify-center text-[#3E3028] hover:bg-[#3E3028] hover:border-[#3E3028] hover:text-[#F9F6F0] transition-colors"
                  aria-label="Next review"
                >
                  <span className="-mr-1">→</span>
                </button>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* Instagram Section */}
      <section className="w-full bg-[#F9F6F0] py-20 md:py-32 px-6 md:px-12 border-t border-[#D5CCBF]/30">
        <div className="max-w-[90rem] mx-auto">

          <Reveal className="mb-12 md:mb-16 flex flex-col items-center text-center">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
              <div className="flex items-center gap-3 text-[#3E3028]">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"></circle>
                </svg>
                <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                  INSTAGRAM
                </span>
              </div>
              <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
            </div>

            <h2 className="font-serif text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-4 font-normal tracking-tight">
              From Our Instagram
            </h2>
            <p className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] max-w-2xl leading-[1.6]">
              A glimpse into our treatments, results and clinic experience.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-5">
            {instagramVideos.map((video, index) => (
              <button
                key={video}
                type="button"
                onClick={() => setSelectedInstagramVideo(index)}
                className="group relative aspect-[9/16] overflow-hidden bg-[#EDE6DC] text-left"
                aria-label={`Play Instagram video ${index + 1}`}
              >
                <video
                  src={video}
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-[#3E3028]/10 group-hover:bg-[#3E3028]/20 transition-colors duration-300"></span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#F9F6F0]/95 text-[#3E3028] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 ml-1" fill="currentColor">
                      <path d="M8 5.5v13L18 12 8 5.5Z"></path>
                    </svg>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-12 md:mt-16 text-center">
            <a
              href="https://www.instagram.com/skinnc_aesthetics/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border border-[#3E3028] bg-transparent text-[#3E3028] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[#3E3028] hover:text-[#F9F6F0]"
            >
              Visit Us on Instagram
              <span aria-hidden="true">↗</span>
            </a>
          </div>

        </div>
      </section>

      {selectedInstagramVideo !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1A1512]/85 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Instagram video player"
          onClick={() => setSelectedInstagramVideo(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedInstagramVideo(null)}
            className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center border border-[#F9F6F0]/40 text-[#F9F6F0] text-2xl hover:bg-[#F9F6F0]/10 transition-colors"
            aria-label="Close video"
          >
            ×
          </button>

          <div
            className="relative w-full max-w-[420px] max-h-[90vh]"
            onClick={(event) => event.stopPropagation()}
          >
            <video
              key={instagramVideos[selectedInstagramVideo]}
              src={instagramVideos[selectedInstagramVideo]}
              autoPlay
              controls
              playsInline
              className="w-full max-h-[90vh] object-contain bg-black"
            />
          </div>
        </div>
      )}

      {/* Consultation CTA Section */}
      <section className="w-full bg-[#3E3028] py-24 md:py-32 px-6 md:px-12 relative overflow-hidden">

        {/* Subtle decorative lines */}
        <div className="absolute inset-0 z-0 pointer-events-none flex justify-center">
          <div className="h-full w-[1px] bg-[#F9F6F0]/5"></div>
          <div className="h-full w-[1px] bg-[#F9F6F0]/5 absolute left-6 md:left-12"></div>
          <div className="h-full w-[1px] bg-[#F9F6F0]/5 absolute right-6 md:right-12"></div>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">

          <div className="flex items-center gap-4 mb-8">
            <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
            <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
              READY TO GET STARTED?
            </span>
            <span className="h-[1px] w-6 md:w-10 bg-[#A49688]"></span>
          </div>

          <h2 className="font-serif text-[2.25rem] md:text-5xl leading-[1.1] text-[#F9F6F0] mb-8 font-normal tracking-tight">
            Let's Talk About Your Concerns
          </h2>

          <p className="text-[#D5CCBF] text-[1.05rem] md:text-[1.15rem] leading-[1.6] mb-12 max-w-lg">
            Schedule a personalised consultation to discuss your skin, hair or aesthetic goals with our trusted team.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 w-full sm:w-auto">
            <a
              href="https://wa.me/919112241419?text=Hello%20Skinn%C4%86%20Aesthetics%20Clinic%2C%20I%20would%20like%20to%20book%20a%20consultation.%20Please%20share%20available%20appointment%20slots." target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center border border-[#F9F6F0] bg-[#F9F6F0] text-[#3E3028] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:bg-transparent hover:text-[#F9F6F0] w-full sm:w-auto"
            >
             Book Consultation
           </a>
            <a
              href="https://wa.me/919112241419"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center border border-[#F9F6F0]/30 bg-transparent text-[#F9F6F0] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:border-[#F9F6F0] hover:bg-[#F9F6F0]/10 w-full sm:w-auto"
            >
              WhatsApp Us
            </a>
          </div>

        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="w-full bg-[#F9F6F0] py-24 md:py-32 px-6 md:px-12 border-t border-[#D5CCBF]/30">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row items-stretch gap-16 lg:gap-24">

          {/* Left Side: Clinic Information */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center">

            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-8 md:w-12 bg-[#A49688]"></span>
              <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                VISIT SkinnĆ
              </span>
            </div>

            <h2 className="font-serif text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] mb-6 font-normal tracking-tight">
              We'd Love to Welcome You
            </h2>

            <p className="text-[#66574D] text-[1.05rem] md:text-[1.1rem] leading-[1.6] mb-10 max-w-md">
              Visit us at our clinic in Moshi for your skin, hair and aesthetic care needs.
            </p>

            {/* Info Grid */}
            <div className="flex flex-col gap-8 mb-12 border-t border-[#D5CCBF]/40 pt-8">

              {/* Address */}
              <div>
                <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-3 font-medium">Address</h3>
                <p className="text-[#3E3028] text-[0.95rem] md:text-[1.05rem] leading-[1.6]">
                  Shop No. 101, 102, 1st Floor,<br />
                  L Axis, Moshi Pradhikaran,<br />
                  Spine Road, Moshi,<br />
                  Maharashtra 411070
                </p>
              </div>

              {/* Hours & Contact wrapper */}
              <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">

                {/* Hours */}
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-3 font-medium">Opening Hours</h3>
                  <p className="text-[#3E3028] text-[0.95rem] md:text-[1.05rem] leading-[1.6]">
                    Monday – Sunday<br />
                    11:00 AM – 8:00 PM
                  </p>
                </div>

                {/* WhatsApp */}
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-3 font-medium">WhatsApp</h3>
                  <p className="text-[#3E3028] text-[0.95rem] md:text-[1.05rem] leading-[1.6]">
                    +91 91122 41419
                  </p>
                </div>

                {/* Email */}
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-3 font-medium">Email</h3>
                  <a href="mailto:connect@skinc.in" className="text-[#3E3028] text-[0.95rem] md:text-[1.05rem] leading-[1.6] hover:text-[#6A5145] transition-colors">
                    connect@skinc.in
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="https://maps.app.goo.gl/7thTW4Z7ppUV9oB39"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center border border-[#3E3028] bg-[#3E3028] text-[#F9F6F0] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:bg-transparent hover:text-[#3E3028] w-full sm:w-auto"
              >
                Get Directions
              </a>
              <a
                href="https://wa.me/919112241419"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center border border-[#D5CCBF] bg-transparent text-[#3E3028] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:border-[#3E3028] hover:bg-[#3E3028]/5 w-full sm:w-auto"
              >
                WhatsApp Us
              </a>
            </div>

          </div>

          {/* Right Side: Map */}
          <div className="w-full lg:w-[55%] pt-8 lg:pt-0">
            <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.603373268846!2d73.84070667527623!3d18.64839691456216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7d6cdae493d%3A0x798b520976fa537f!2sSkinn%20C%20Aesthetics%20Clinic!5e0!3m2!1sen!2sus!4v1714457723467!5m2!1sen!2sus"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SkinnĆ Aesthetics Clinic Location"
              />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}