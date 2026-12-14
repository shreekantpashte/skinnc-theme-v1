import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Pause, Play } from "lucide-react";
import { CountUp, Reveal, SplitWords } from "../components/motion";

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

const SLIDE_MS = 6000;
const WA = "https://wa.me/919112241419";
const GOOGLE_REVIEWS =
  "https://www.google.com/search?client=ms-android-samsung-rvo1&hs=B17&sca_esv=3cb11f4b13d19c80&hl=en-IN&cs=1&sxsrf=APpeQnvXmjpZrT65UvJzHc1isRE2evwSIg:1786964433377&kgmid=/g/11zwm_bhjf&q=Skinn+C+Aesthetics+Clinic&shem=epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/act/m1/4&kgs=0432089d2a20b227&utm_source=epsd1,ltae,rimspwouoe,sh/x/loc/act/m1/4";

const slides = [
  { src: "/images/hero/hero-01.jpg", theme: "dark", headline: "Personalised Skin, Hair & Aesthetic Care", subheadline: "A modern clinic focused on understanding individual concerns and recommending treatments based on assessment, suitability, and realistic expectations." },
  { src: "/images/hero/hero-02.jpg", theme: "light", headline: "Educational & Clear Guidance", subheadline: "We believe in transparent communication, taking the time to thoroughly explain each treatment so you know exactly what to expect from your care plan." },
  { src: "/images/hero/hero-03.jpg", theme: "dark", headline: "Clinical Responsibility First", subheadline: "Every recommendation is made with your well-being at the forefront, prioritising safety, proven methods, and outcomes you can trust." },
  { src: "/images/hero/hero-04.jpg", theme: "light", headline: "Premium Yet Approachable", subheadline: "Experience a welcoming, elevated environment where advanced aesthetics meet thoughtful, personal attention focused entirely on your needs." },
];

const marqueeItems = ["Hydrafacial", "Chemical Peels", "Laser Hair Reduction", "PRP Hair Treatment", "Carbon Facial", "Pigmentation", "OxyGeneo Facial", "Acne Care", "IPL", "Fire & Ice Facial", "GFC", "IV Treatments"];

const services = [
  { title: "Skin", img: "/images/services/skin-care.png", category: "skin", cta: "Explore Skin Treatments", text: "Responsible aesthetics to address specific Skin Concerns and deliver comprehensive Skin Treatments for overall skin health." },
  { title: "Hair", img: "/images/services/hair-care.png", category: "hair", cta: "Explore Hair Treatments", text: "Carefully assessed Hair & Scalp treatments focused on managing hair fall, promoting growth, and restoring clinical balance." },
  { title: "Aesthetic Care", img: "/images/services/aesthetic-care.png", category: "doctor-led-treatments", cta: "Explore Aesthetic Care", text: "Premium Doctor-Led Treatments, Laser therapies, and advanced aesthetic care designed to safely enhance and rejuvenate." },
];

const featured = [
  { title: "Acne & Acne Marks", slug: "acne-active-acne", img: "/images/services/treatments/acne-active-acne.png", text: "Targeted Skin Treatments and clinically responsible approaches for active acne and stubborn acne marks." },
  { title: "Pigmentation", slug: "pigmentation", img: "/images/services/treatments/pigmentation.png", text: "Advanced protocols, including targeted Laser & Light therapies, to manage uneven skin tone and pigmentation." },
  { title: "Hair Fall", slug: "hair-fall-hair-thinning", img: "/images/services/treatments/hair-fall-hair-thinning.png", text: "Specialised Hair & Scalp assessments and focused treatments designed to effectively address hair fall concerns." },
  { title: "Skin Rejuvenation", slug: "fire-ice-facial", img: "/images/services/treatments/fire-ice-facial.png", text: "Aesthetic refreshment driven by specialised Doctor-Led Treatments to improve overall skin vitality and appearance." },
];

const approach = [
  { title: "Personalised Care", text: "We take time to medically and personally assess your specific skin and hair concerns." },
  { title: "Educational Guidance", text: "We communicate openly about suitability, methods, and the rationale behind every recommendation." },
  { title: "Clinical Responsibility", text: "Our recommendations prioritise your wellbeing, safety, and evidence-based aesthetic care." },
  { title: "Realistic Expectations", text: "We are transparent about the results you can achieve, ensuring you feel confident in your journey." },
  { title: "Premium but Approachable Experience", text: "A modern, elevated environment designed for your comfort, ensuring you always feel welcome." },
];

const reviews = [
  { name: "Namrata Sabale", date: "Edited 4 weeks ago", treatment: "Fire & Ice Facial", url: "https://maps.app.goo.gl/MGzGmeMxo3UfuiR66", text: "I had the Fire & Ice Facial at Skinn C Aesthetic, and I absolutely loved my experience! The ambiance was beautiful, the fragrance was so pleasant, and the entire clinic had such a calming vibe. The facial left my skin feeling fresh, smooth, and glowing. Truly a relaxing and wonderful experience! Highly recommended. 💗✨" },
  { name: "Nathanel Meithailung", date: "a week ago", treatment: "Chemical Peel", url: "https://maps.app.goo.gl/DkCgyH7xRMLvuHBd6", text: "Had a great experience with the chemical peel treatment. The procedure was explained well and done professionally. My skin felt smoother and fresher after the session. Really happy with the experience and services. I would suggest Skinn C for better experience and result, If you are looking for any skin treatment." },
  { name: "Gayatri Dandale", date: "2 weeks ago", treatment: "Carbon Hollywood Facial", url: "https://maps.app.goo.gl/truP1CVBoQr4uejb7", text: "Tried the Carbon Hollywood Facial for the first time and had a really good experience. The Carbon Blast looks a little scary at first, but honestly, it doesn’t hurt at all. The whole treatment was quite comfortable, and my skin felt so clean, smooth and fresh afterwards. I could also see a nice glow right away. Really happy with the results and would definitely do it again!" },
  { name: "Divya Patil", date: "2 weeks ago", treatment: "Meso Hair Infusion", url: "https://maps.app.goo.gl/cahjiLTZqSKuC9Bz6", text: "I visited for my hair fall concern and tried the Meso Hair Infusion treatment. Honestly, I was a little nervous about the microneedling at first, but ma’am made me feel very comfortable and explained the procedure properly. The overall experience was good, and the treatment was much more comfortable than I expected. I’ll definitely continue my sessions and am looking forward to seeing more results. If you are in PCMC and have any skin or hair concerns, you can definitely visit Skinn C aesthetic clinic." },
];

const instagramVideos = [
  "/videos/instagram/instagram-01.mp4",
  "/videos/instagram/instagram-02.mp4",
  "/videos/instagram/instagram-03.mp4",
  "/videos/instagram/instagram-04.mp4",
  "/videos/instagram/instagram-05.mp4",
];

const btnDark = "shine inline-flex items-center justify-center gap-2 border border-[#3E3028] bg-[#3E3028] text-[#F9F6F0] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(62,48,40,0.25)]";
const btnOutline = "inline-flex items-center justify-center gap-2 border border-[#3E3028] bg-transparent text-[#3E3028] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[#3E3028] hover:text-[#F9F6F0]";
const h2 = "font-serif text-[2.2rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] font-normal tracking-tight";

function Eyebrow({ children, center = false, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  const line = `h-[1px] w-8 md:w-12 ${light ? "bg-[#D5CCBF]/50" : "bg-[#A49688]"}`;
  return (
    <div className={`flex items-center gap-4 mb-6 ${center ? "justify-center" : ""}`}>
      <span className={line} />
      <span className={`text-[0.65rem] tracking-[0.3em] uppercase ${light ? "text-[#D5CCBF]" : "text-[#A49688]"}`}>{children}</span>
      {center && <span className={line} />}
    </div>
  );
}

function Stars({ className = "" }: { className?: string }) {
  return <span className={`text-[#E0B04B] tracking-[0.15em] ${className}`} aria-label="5 out of 5 stars">★★★★★</span>;
}

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedInstagramVideo, setSelectedInstagramVideo] = useState<number | null>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const approachVideo = useRef<HTMLVideoElement>(null);

  // Restart the timer whenever the slide changes (also after a manual pick)
  useEffect(() => {
    const t = setTimeout(() => setCurrentSlide((p) => (p + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [currentSlide]);

  useEffect(() => {
    if (selectedInstagramVideo === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedInstagramVideo(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedInstagramVideo]);

  const toggleApproachVideo = () => {
    const v = approachVideo.current;
    if (!v) return;
    if (v.paused) { v.play(); setVideoPaused(false); } else { v.pause(); setVideoPaused(true); }
  };

  const slide = slides[currentSlide]!;
  const isDark = slide.theme === "dark";
  const textPrimary = isDark ? "text-[#F9F6F0]" : "text-[#3E3028]";
  const textSecondary = isDark ? "text-[#EDE6DC]" : "text-[#4F4239]";
  const btnPrimary = isDark
    ? "border-[#F9F6F0] bg-[#F9F6F0] text-[#3E3028] hover:bg-transparent hover:text-[#F9F6F0]"
    : "border-[#3E3028] bg-[#3E3028] text-[#F9F6F0] hover:bg-transparent hover:text-[#3E3028]";
  const btnSecondary = isDark
    ? "border-[#F9F6F0]/50 text-[#F9F6F0] hover:border-[#F9F6F0] hover:bg-[#F9F6F0]/10 backdrop-blur-sm"
    : "border-[#3E3028]/40 text-[#3E3028] hover:border-[#3E3028] hover:bg-[#3E3028]/5 backdrop-blur-sm";

  return (
    <main>
      {/* ───────── HERO ───────── */}
      <section className="relative w-full min-h-[92svh] md:min-h-[calc(100svh-84px)] flex flex-col justify-center overflow-hidden bg-[#1A1512]">
        <div className="absolute inset-0 z-0 hero-parallax">
          {slides.map((s, index) => (
            <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
              <img
                src={s.src}
                alt=""
                fetchPriority={index === 0 ? "high" : "low"}
                decoding="async"
                className={`w-full h-full object-cover object-[70%_center] md:object-[80%_center] transition-transform duration-[9000ms] ease-out ${index === currentSlide ? "scale-110" : "scale-100"}`}
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${s.theme === "dark" ? "from-[#1A1512]/75 via-[#1A1512]/30" : "from-[#F9F6F0]/85 via-[#F9F6F0]/40"} to-transparent`} />
            </div>
          ))}
          <div className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#1A1512]/40 to-transparent" />
        </div>

        <div className="hero-content-out relative z-20 w-full max-w-[90rem] mx-auto px-6 md:px-12">
          <div className="max-w-xl md:max-w-3xl py-24 md:py-32">
            <div key={`eb-${currentSlide}`} className="fade-up flex items-center gap-4 mb-8 md:mb-10">
              <span className={`h-[1px] w-12 ${isDark ? "bg-[#F9F6F0]/40" : "bg-[#3E3028]/30"}`} />
              <span className={`text-[0.65rem] tracking-[0.3em] uppercase ${isDark ? "text-[#EDE6DC]" : "text-[#66574D]"}`}>SkinnĆ Aesthetics Clinic · Moshi</span>
            </div>

            <h1 key={`h-${currentSlide}`} className={`font-serif text-[2.6rem] md:text-[3.75rem] lg:text-[4.75rem] leading-[1.05] mb-8 font-normal tracking-tight ${textPrimary}`}>
              <SplitWords text={slide.headline} delay={150} />
            </h1>

            <p key={`p-${currentSlide}`} className={`fade-up text-[1.05rem] md:text-[1.2rem] leading-[1.7] mb-12 max-w-md ${textSecondary}`} style={{ animationDelay: "550ms" }}>
              {slide.subheadline}
            </p>

            <div className="fade-up flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5" style={{ animationDelay: "750ms" }}>
              <a href="/contact#consultation-form" className={`shine flex items-center justify-center gap-2 border px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-500 w-full sm:w-auto ${btnPrimary}`}>
                Book Consultation <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 border px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-500 w-full sm:w-auto ${btnSecondary}`}>
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Floating rating card */}
        <a
          href={GOOGLE_REVIEWS}
          target="_blank"
          rel="noopener noreferrer"
          className="float-y hidden lg:flex absolute z-20 right-28 bottom-40 items-center gap-4 bg-[#F9F6F0]/15 backdrop-blur-xl border border-[#F9F6F0]/30 px-6 py-4 text-[#F9F6F0] shadow-[0_20px_50px_rgba(0,0,0,0.25)] hover:bg-[#F9F6F0]/25 transition-colors"
        >
          <span className="font-serif text-[2.6rem] leading-none">5.0</span>
          <span className="flex flex-col">
            <Stars className="text-sm" />
            <span className="text-[0.6rem] uppercase tracking-[0.2em] mt-1 opacity-90">Google Rating</span>
          </span>
        </a>

        {/* Slide controls with live timer */}
        <div className="absolute bottom-8 md:bottom-12 left-0 right-0 z-20 px-6 md:px-12">
          <div className="max-w-[90rem] mx-auto flex items-end justify-between">
            <div className="flex items-center gap-5">
              <span className={`text-[0.7rem] tracking-[0.2em] tabular-nums ${textPrimary}`}>
                {String(currentSlide + 1).padStart(2, "0")} <span className="opacity-50">/ {String(slides.length).padStart(2, "0")}</span>
              </span>
              <div className="flex gap-2 md:gap-3 items-center">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={index === currentSlide}
                    className={`relative h-[2px] py-2 bg-clip-content transition-all duration-700 ${index === currentSlide ? "w-14 md:w-20" : "w-5 md:w-7 hover:w-9"} ${isDark ? "bg-[#F9F6F0]/30" : "bg-[#3E3028]/20"}`}
                  >
                    {index === currentSlide && (
                      <span key={currentSlide} className={`slide-progress absolute left-0 right-0 top-2 h-[2px] ${isDark ? "bg-[#F9F6F0]" : "bg-[#3E3028]"}`} style={{ ["--slide-ms" as string]: `${SLIDE_MS}ms` }} />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className={`hidden md:flex flex-col items-center gap-3 ${textPrimary}`}>
              <span className="text-[0.6rem] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">Scroll</span>
              <span className="relative block h-14 w-[1px] bg-current/20 overflow-hidden"><span className="scroll-cue absolute inset-0 bg-current" /></span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TREATMENT MARQUEE ───────── */}
      <div className="relative bg-[#3E3028] text-[#EDE6DC] py-6 md:py-7 overflow-hidden marquee-fade marquee-reduce-scroll" aria-label="Treatments we offer">
        <div className="marquee-track" style={{ ["--marquee-s" as string]: "45s" }}>
          {[0, 1].map((dup) => (
            <ul key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center">
              {marqueeItems.map((m) => (
                <li key={m} className="flex items-center font-serif text-[1.3rem] md:text-[1.7rem] font-light whitespace-nowrap px-6 md:px-10">
                  {m}
                  <span aria-hidden="true" className="ml-12 md:ml-20 text-[#A49688] text-base">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ───────── ABOUT ───────── */}
      <section className="relative w-full bg-[#F9F6F0] py-24 md:py-40 px-6 md:px-12 overflow-hidden">
        <div aria-hidden="true" className="blob w-[28rem] h-[28rem] bg-[#E8D9C5]/70 -top-20 -left-32" />
        <div className="relative max-w-[90rem] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-[45%] flex flex-col justify-center">
            <Reveal><Eyebrow>About SkinnĆ</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className={`${h2} mb-8`}>Care That Starts With <em>Understanding</em></h2>
            </Reveal>
            <Reveal delay={200} className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] leading-[1.8] flex flex-col gap-6 mb-12 max-w-lg">
              <p>At SkinnĆ Aesthetics Clinic, we offer comprehensive aesthetic care spanning Skin Concerns, Skin Treatments, Laser & Light, Hair & Scalp care, and Doctor-Led Treatments.</p>
              <p>We believe in assessing your needs first, providing clear, educational guidance, and recommending solutions based on clinical suitability and realistic expectations.</p>
            </Reveal>

            <Reveal delay={300} className="grid grid-cols-3 gap-6 border-y border-[#D5CCBF]/60 py-8 mb-12 max-w-lg">
              {[
                { n: 24, d: 0, suffix: "", label: "Treatments" },
                { n: 5, d: 1, suffix: "★", label: "Google Rating" },
                { n: 7, d: 0, suffix: "", label: "Days a Week" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-[2.6rem] md:text-[3.2rem] leading-none text-[#3E3028]">
                    <CountUp to={s.n} decimals={s.d} />
                    {s.suffix && <span className="text-[#E0B04B] text-[1.4rem] align-top ml-1">{s.suffix}</span>}
                  </div>
                  <div className="text-[0.62rem] uppercase tracking-[0.18em] text-[#A49688] mt-3">{s.label}</div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={400}>
              <Link to="/about" className={btnOutline}>Know More About Us <ArrowUpRight className="w-4 h-4" /></Link>
            </Reveal>
          </div>

          <div className="w-full lg:w-[55%] relative">
            <Reveal variant="clip" className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[6/5] xl:aspect-[4/3] overflow-hidden">
              <img src="/images/about/about-story.png" alt="Inside SkinnĆ Aesthetics Clinic" loading="lazy" decoding="async" className="w-full h-full object-cover parallax-img" />
            </Reveal>
            <Reveal delay={600} className="absolute -bottom-8 left-4 md:-left-10 z-10">
              <div className="float-y flex items-center gap-4 bg-[#F9F6F0] border border-[#D5CCBF]/70 px-6 py-5 shadow-[0_24px_60px_rgba(62,48,40,0.15)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3E3028] text-[#F9F6F0]"><Clock className="w-5 h-5" /></span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.2em] text-[#A49688]">Open Every Day</span>
                  <span className="block font-serif text-[1.35rem] text-[#3E3028] leading-tight">11 AM – 8 PM</span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section className="w-full bg-[#F3EEE6] py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="mb-16 md:mb-20 flex flex-col items-center text-center">
            <Reveal><Eyebrow center>Our Services</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={`${h2} mb-6`}>Personalised Skin, Hair &amp; <em>Aesthetic</em> Care</h2></Reveal>
            <Reveal delay={200}>
              <p className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] max-w-2xl leading-[1.7]">
                Explore treatments recommended based on careful assessment, clinical suitability, and realistic expectations aligned with your specific skin and hair goals.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 150} className={i === 1 ? "md:translate-y-12" : ""}>
                <Link to="/services" search={{ category: s.category }} className="group relative block aspect-[3/4] overflow-hidden bg-[#3E3028]">
                  <img src={s.img} alt={`${s.title} treatments`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/90 via-[#1A1512]/25 to-transparent transition-opacity duration-500 md:opacity-80 group-hover:opacity-100" />
                  <span className="absolute top-6 left-6 text-[0.65rem] tracking-[0.25em] text-[#F9F6F0]/80">0{i + 1}</span>
                  <span className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#F9F6F0]/40 text-[#F9F6F0] backdrop-blur-sm transition-all duration-500 group-hover:bg-[#F9F6F0] group-hover:text-[#3E3028] group-hover:rotate-45">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-7 lg:p-9 text-[#F9F6F0]">
                    <h3 className="font-serif text-[1.9rem] lg:text-[2.2rem] leading-none mb-4">{s.title}</h3>
                    <div className="grid transition-[grid-template-rows] duration-500 ease-out grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]">
                      <p className="overflow-hidden text-[#EDE6DC] text-[0.95rem] leading-[1.6]">{s.text}</p>
                    </div>
                    <div className="mt-5 pt-5 border-t border-[#F9F6F0]/25 text-[0.65rem] uppercase tracking-[0.16em]">{s.cta}</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FEATURED TREATMENTS (expanding panels) ───────── */}
      <section className="w-full bg-[#F9F6F0] py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-12">
            <div className="max-w-xl">
              <Reveal><Eyebrow>Featured Treatments</Eyebrow></Reveal>
              <Reveal delay={100}><h2 className={h2}>Focused Care For Your <em>Concerns</em></h2></Reveal>
            </div>
            <Reveal delay={200}>
              <p className="text-[#66574D] text-[1.05rem] md:text-[1.1rem] leading-[1.7] max-w-sm">Explore some of the premium treatments available across our core areas of care.</p>
            </Reveal>
          </div>

          <Reveal delay={150} className="flex flex-col lg:flex-row gap-3 lg:h-[34rem]">
            {featured.map((f, i) => (
              <Link
                key={f.slug}
                to="/services/$serviceSlug"
                params={{ serviceSlug: f.slug }}
                className="group relative overflow-hidden bg-[#3E3028] h-[22rem] lg:h-auto lg:flex-1 lg:hover:flex-[2.4] transition-[flex] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
              >
                <img src={f.img} alt={f.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/90 via-[#1A1512]/30 to-[#1A1512]/10" />
                <span className="absolute top-6 left-6 text-[0.8rem] font-medium tracking-[0.2em] text-[#F9F6F0]/60 transition-colors duration-500 group-hover:text-[#F9F6F0]/80">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-7 text-[#F9F6F0]">
                  <h3 className="font-serif text-[1.6rem] leading-[1.1] mb-3">{f.title}</h3>
                  {/* Collapsed (0fr) on desktop until hover so every title sits on the same baseline */}
                  <div className="grid grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500">
                    <p className="overflow-hidden max-w-sm text-[#EDE6DC] text-[0.95rem] leading-[1.6] lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 delay-150">{f.text}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.16em]">
                    Explore Treatment <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ───────── OUR APPROACH (dark) ───────── */}
      <section className="grain relative w-full bg-[#2B211C] text-[#F9F6F0] py-24 md:py-36 px-6 md:px-12 overflow-clip">
        <div aria-hidden="true" className="blob w-[34rem] h-[34rem] bg-[#8A6E58]/25 -right-40 top-10" />
        <div className="relative max-w-[90rem] mx-auto flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
          <div className="w-full lg:w-[45%] lg:sticky lg:top-28">
            <Reveal variant="clip" className="relative w-full aspect-[4/5] overflow-hidden">
              <video ref={approachVideo} src="/videos/approach-video.mp4" autoPlay muted loop playsInline aria-label="A look inside the clinic" className="absolute inset-0 w-full h-full object-cover" />
              <button
                type="button"
                onClick={toggleApproachVideo}
                aria-label={videoPaused ? "Play video" : "Pause video"}
                className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#F9F6F0]/20 backdrop-blur-md border border-[#F9F6F0]/40 hover:bg-[#F9F6F0]/35 transition-colors"
              >
                {videoPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
              </button>
            </Reveal>
          </div>

          <div className="w-full lg:w-[55%]">
            <Reveal><Eyebrow light>Our Approach</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="font-serif text-[2.2rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] mb-6 font-normal tracking-tight">
                A Clinical Approach to <em className="!text-[#D9BFA0]">Aesthetics</em>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-[#D5CCBF] text-[1.05rem] md:text-[1.1rem] leading-[1.7] mb-14 max-w-xl">
                We focus on a clinically responsible assessment, offering clear, educational guidance and helping you choose the right treatment with realistic expectations.
              </p>
            </Reveal>

            <ol className="border-t border-[#F9F6F0]/15">
              {approach.map((a, i) => (
                <Reveal key={a.title} delay={i * 80}>
                  <li className="group relative py-8 lg:py-10 border-b border-[#F9F6F0]/15 flex gap-6 sm:gap-10 cursor-default">
                    <span aria-hidden="true" className="absolute left-0 bottom-[-1px] h-[1px] w-full origin-left scale-x-0 bg-[#D9BFA0] transition-transform duration-700 group-hover:scale-x-100" />
                    <span className="text-[0.8rem] font-medium tracking-[0.1em] mt-2 text-[#A49688] shrink-0 transition-colors duration-300 group-hover:text-[#D9BFA0]">0{i + 1}</span>
                    <div className="transition-transform duration-500 group-hover:translate-x-2">
                      <h3 className="font-serif text-[1.35rem] lg:text-[1.55rem] leading-tight mb-2">{a.title}</h3>
                      <p className="text-[#D5CCBF] text-[0.95rem] lg:text-[1rem] leading-[1.7] max-w-lg">{a.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────── REVIEWS (marquee) ───────── */}
      <section className="w-full bg-[#F9F6F0] py-24 md:py-36 overflow-hidden">
        <div className="max-w-[90rem] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between md:items-end gap-10 mb-14 md:mb-20">
          <div>
            <Reveal><Eyebrow>Patient Reviews</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={h2}>What Our Patients <em>Say</em></h2></Reveal>
          </div>
          <Reveal delay={200} className="flex items-center gap-5">
            <span className="font-serif text-[4rem] leading-none text-[#3E3028]"><CountUp to={5} decimals={1} /></span>
            <span className="flex flex-col">
              <Stars className="text-[1.3rem]" />
              <span className="text-[#66574D] text-[0.65rem] mt-2 tracking-[0.18em] uppercase">Google Rating</span>
            </span>
          </Reveal>
        </div>

        <div className="marquee-pause marquee-fade marquee-reduce-scroll">
          <div className="marquee-track" style={{ ["--marquee-s" as string]: "60s" }}>
            {[0, 1].map((dup) => (
              <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 gap-6 pr-6">
                {reviews.map((r) => (
                  <article key={r.name} className="w-[85vw] sm:w-[26rem] shrink-0 bg-white border border-[#D5CCBF]/50 p-8 lg:p-10 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(62,48,40,0.12)]">
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-serif text-[3.5rem] leading-[0.6] text-[#D5CCBF] h-8">“</span>
                      <Stars className="text-sm" />
                    </div>
                    <p className="text-[#66574D] text-[0.98rem] leading-[1.75] mb-8 line-clamp-6 flex-grow">{r.text}</p>
                    <div className="flex items-center gap-4 pt-6 border-t border-[#D5CCBF]/40">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#D9BFA0] to-[#8A6E58] flex items-center justify-center text-white font-serif text-lg">{r.name.charAt(0)}</div>
                      <div className="flex-grow">
                        <h3 className="text-[#3E3028] font-semibold text-[0.92rem]">{r.name}</h3>
                        <p className="text-[#A49688] text-[0.68rem] uppercase tracking-wider mt-0.5">{r.treatment} · {r.date}</p>
                      </div>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" tabIndex={dup ? -1 : 0} aria-label={`Read ${r.name}'s review on Google`} className="text-[#A49688] hover:text-[#3E3028] transition-colors">
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center px-6">
          <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer" className={btnOutline}>
            Read All Reviews on Google <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ───────── INSTAGRAM ───────── */}
      <section className="w-full bg-[#F3EEE6] py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="mb-14 md:mb-20 flex flex-col items-center text-center">
            <Reveal><Eyebrow center>@skinnc_aesthetics</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={`${h2} mb-4`}>From Our <em>Instagram</em></h2></Reveal>
            <Reveal delay={200}><p className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] max-w-2xl leading-[1.7]">A glimpse into our treatments, results and clinic experience.</p></Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-5">
            {instagramVideos.map((video, index) => (
              <Reveal key={video} delay={index * 100} className={`${index % 2 ? "md:translate-y-10" : ""} ${index === 4 ? "col-span-2 md:col-span-1" : ""}`}>
                <button
                  type="button"
                  onClick={() => setSelectedInstagramVideo(index)}
                  onMouseEnter={(e) => e.currentTarget.querySelector("video")?.play().catch(() => {})}
                  onMouseLeave={(e) => { const v = e.currentTarget.querySelector("video"); if (v) { v.pause(); v.currentTime = 0.1; } }}
                  className={`group relative w-full overflow-hidden bg-[#E2D8CB] text-left ${index === 4 ? "aspect-[16/10] md:aspect-[9/16]" : "aspect-[9/16]"}`}
                  aria-label={`Play Instagram video ${index + 1}`}
                >
                  {/* #t=0.1 makes browsers paint the first frame instead of a blank box */}
                  <video src={`${video}#t=0.1`} muted loop playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/50 to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#F9F6F0]/90 backdrop-blur text-[#3E3028] shadow-lg transition-all duration-500 group-hover:scale-75 group-hover:opacity-0">
                      <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 md:mt-24 text-center">
            <a href="https://www.instagram.com/skinnc_aesthetics/" target="_blank" rel="noopener noreferrer" className={btnOutline}>
              Visit Us on Instagram <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {selectedInstagramVideo !== null && (
        <div
          className="fade-up fixed inset-0 z-[100] flex items-center justify-center bg-[#1A1512]/90 backdrop-blur-md p-4 md:p-8"
          style={{ animationDuration: "300ms" }}
          role="dialog"
          aria-modal="true"
          aria-label="Instagram video player"
          onClick={() => setSelectedInstagramVideo(null)}
        >
          <button type="button" autoFocus onClick={() => setSelectedInstagramVideo(null)} className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F9F6F0]/40 text-[#F9F6F0] text-2xl hover:bg-[#F9F6F0]/10 transition-colors" aria-label="Close video">×</button>
          <div className="relative w-full max-w-[420px] max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <video key={instagramVideos[selectedInstagramVideo]} src={instagramVideos[selectedInstagramVideo]} autoPlay controls playsInline className="w-full max-h-[90vh] object-contain bg-black shadow-2xl" />
          </div>
        </div>
      )}

      {/* ───────── CTA ───────── */}
      <section className="grain relative w-full bg-[#3E3028] py-28 md:py-40 px-6 md:px-12 overflow-hidden">
        <div aria-hidden="true" className="blob w-[30rem] h-[30rem] bg-[#D9BFA0]/30 -left-20 -top-20" />
        <div aria-hidden="true" className="blob w-[26rem] h-[26rem] bg-[#8A6E58]/40 -right-10 -bottom-24" style={{ animationDelay: "-9s" }} />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          <Reveal><Eyebrow center light>Ready to get started?</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="font-serif text-[2.4rem] md:text-[3.75rem] lg:text-[4.25rem] leading-[1.08] text-[#F9F6F0] mb-8 font-normal tracking-tight">
              Let's Talk About <em className="!text-[#D9BFA0]">Your Concerns</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-[#D5CCBF] text-[1.05rem] md:text-[1.15rem] leading-[1.7] mb-12 max-w-lg mx-auto">
              Schedule a personalised consultation to discuss your skin, hair or aesthetic goals with our trusted team.
            </p>
          </Reveal>
          <Reveal delay={300} className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 w-full sm:w-auto">
            <a
              href="https://wa.me/919112241419?text=Hello%20Skinn%C4%86%20Aesthetics%20Clinic%2C%20I%20would%20like%20to%20book%20a%20consultation.%20Please%20share%20available%20appointment%20slots."
              target="_blank"
              rel="noopener noreferrer"
              className="shine flex items-center justify-center gap-2 border border-[#F9F6F0] bg-[#F9F6F0] text-[#3E3028] px-10 py-[1.2rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] w-full sm:w-auto"
            >
              Book Consultation <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border border-[#F9F6F0]/30 bg-transparent text-[#F9F6F0] px-10 py-[1.2rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:border-[#F9F6F0] hover:bg-[#F9F6F0]/10 w-full sm:w-auto">
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </Reveal>
        </div>
      </section>

      {/* ───────── LOCATION ───────── */}
      <section className="w-full bg-[#F9F6F0] py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row items-stretch gap-16 lg:gap-24">
          <div className="w-full lg:w-[45%] flex flex-col justify-center">
            <Reveal><Eyebrow>Visit SkinnĆ</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={`${h2} mb-6`}>We'd Love to <em>Welcome</em> You</h2></Reveal>
            <Reveal delay={200}>
              <p className="text-[#66574D] text-[1.05rem] md:text-[1.1rem] leading-[1.7] mb-10 max-w-md">Visit us at our clinic in Moshi for your skin, hair and aesthetic care needs.</p>
            </Reveal>

            <Reveal delay={300} className="grid sm:grid-cols-2 gap-px bg-[#D5CCBF]/50 border border-[#D5CCBF]/50 mb-12">
              {[
                { icon: MapPin, label: "Address", body: <>Shop No. 101, 102, 1st Floor,<br />L Axis, Moshi Pradhikaran,<br />Spine Road, Moshi,<br />Maharashtra 411070</> },
                { icon: Clock, label: "Opening Hours", body: <>Monday – Sunday<br />11:00 AM – 8:00 PM</> },
                { icon: MessageCircle, label: "WhatsApp", body: <a href={WA} target="_blank" rel="noopener noreferrer" className="hover:text-[#8A6E58] transition-colors">+91 91122 41419</a> },
                { icon: Mail, label: "Email", body: <a href="mailto:connect@skinc.in" className="hover:text-[#8A6E58] transition-colors">connect@skinc.in</a> },
              ].map(({ icon: Icon, label, body }) => (
                <div key={label} className="group bg-[#F9F6F0] p-6 transition-colors duration-300 hover:bg-white">
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="w-4 h-4 text-[#A49688] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#3E3028]" />
                    <h3 className="text-[0.65rem] uppercase tracking-[0.16em] text-[#A49688] font-medium">{label}</h3>
                  </div>
                  <p className="text-[#3E3028] text-[0.95rem] leading-[1.65]">{body}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={400} className="flex flex-col sm:flex-row items-center gap-4">
              <a href="https://maps.app.goo.gl/7thTW4Z7ppUV9oB39" target="_blank" rel="noopener noreferrer" className={`${btnDark} w-full sm:w-auto`}>
                Get Directions <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-[#D5CCBF] text-[#3E3028] px-9 py-[1.1rem] text-[0.7rem] uppercase tracking-[0.14em] transition-all duration-300 hover:border-[#3E3028] hover:bg-[#3E3028]/5 w-full sm:w-auto">
                WhatsApp Us
              </a>
            </Reveal>
          </div>

          <Reveal variant="clip" delay={150} className="w-full lg:w-[55%] relative aspect-square sm:aspect-[4/3] lg:aspect-auto min-h-[400px] overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.603373268846!2d73.84070667527623!3d18.64839691456216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7d6cdae493d%3A0x798b520976fa537f!2sSkinn%20C%20Aesthetics%20Clinic!5e0!3m2!1sen!2sus!4v1714457723467!5m2!1sen!2sus"
              className="absolute inset-0 w-full h-full border-0 grayscale-[70%] sepia-[20%] hover:grayscale-0 hover:sepia-0 transition-[filter] duration-700"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SkinnĆ Aesthetics Clinic Location"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
