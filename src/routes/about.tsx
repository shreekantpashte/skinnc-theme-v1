import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Compass, Feather, MessageCircle, ShieldCheck, User } from "lucide-react";
import { Reveal } from "../components/motion";
import { CtaBand, Eyebrow, PageHero, WA, btnGhostLight, btnLight, btnOutline, h2Class } from "../components/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — SkinnĆ Aesthetics Clinic" },
    { name: "description", content: "Learn about SkinnĆ Aesthetics Clinic." },
    { property: "og:title", content: "About — SkinnĆ Aesthetics Clinic" },
    { property: "og:description", content: "Learn about SkinnĆ Aesthetics Clinic." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AboutPage,
});

const philosophy = [
  { icon: User, title: "Personalised Care", text: "Every skin and hair concern is different, so treatment choices should follow individual assessment." },
  { icon: Compass, title: "Educational Guidance", text: "Clients should understand their concerns, options and realistic expectations before choosing a treatment." },
  { icon: ShieldCheck, title: "Clinical Responsibility", text: "Appropriate medical procedures and clinical decisions should be handled by qualified registered doctors." },
  { icon: MessageCircle, title: "Realistic Expectations", text: "No guaranteed results. Outcomes vary based on the individual and treatment suitability." },
  { icon: Feather, title: "Premium but Approachable", text: "Create a clean, comfortable and professional experience without pressure or aggressive selling." },
];

// category slugs match services.index.tsx's slugify(category)
const focusAreas = [
  { title: "Skin Concerns", category: "skin-concerns", img: "/images/services/treatments/acne-marks.png", text: "Acne, acne marks, acne scars, pigmentation, dull skin, uneven skin tone and uneven skin texture." },
  { title: "Skin Treatments", category: "skin-treatments", img: "/images/services/treatments/hydrafacial.png", text: "Brightening treatments, chemical peels, Hydrafacial, Carbon Facial, Fire & Ice Facial, OxyGeneo Facial, and Foaming & Enzyme Facial." },
  { title: "Laser & Light", category: "laser-light", img: "/images/services/treatments/laser-hair-reduction.png", text: "Laser Hair Reduction and IPL." },
  { title: "Hair & Scalp", category: "hair-scalp", img: "/images/services/treatments/hair-fall-hair-thinning.png", text: "Hair fall / hair thinning, GFC, PRP and dandruff / scalp care." },
  { title: "Doctor-Led Treatments", category: "doctor-led-treatments", img: "/images/services/treatments/medical-consultation.png", text: "GFC, PRP, IV Treatments and Medical Consultation." },
];

const whyUs = [
  { title: "Personalised Approach", text: "Treatment options are considered based on individual concerns and assessment." },
  { title: "Clear & Honest Guidance", text: "Clients should understand their options and realistic expectations before choosing treatment." },
  { title: "Responsible Care", text: "Appropriate medical procedures and clinical decisions are handled by qualified registered doctors." },
  { title: "No Unrealistic Promises", text: "Results vary between individuals and no treatment outcome is guaranteed." },
  { title: "Comfortable Experience", text: "A clean, professional and approachable environment where clients can ask questions without pressure." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/about/about-hero.png"
        eyebrow="Our Philosophy"
        title="About SkinnĆ"
        subtitle="A closer look at who we are, our approach to care, and the people behind SkinnĆ."
      />

      {/* ───────── OUR STORY ───────── */}
      <section id="our-story" className="relative py-24 md:py-36 px-6 md:px-12 overflow-hidden">
        <div aria-hidden="true" className="blob w-[26rem] h-[26rem] bg-[#E8D9C5]/70 -right-32 top-10" />
        <div className="relative mx-auto max-w-[90rem] grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-14 lg:gap-24 items-center">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-4 md:-inset-6 rounded-[1.5rem] border border-[#D5CCBF] translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6" />
            <Reveal variant="clip" className="relative aspect-[3.5/4] overflow-hidden rounded-[1.25rem] bg-[#E8E1D7]">
              <img src="/images/about/our-story.png" alt="Our Story - SkinnĆ Aesthetics Clinic" loading="lazy" decoding="async" className="w-full h-full object-cover parallax-img" />
            </Reveal>
          </div>

          <div className="flex flex-col items-start">
            <Reveal><Eyebrow>Our Story</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={`${h2Class} mb-8 max-w-[42rem]`}>Care That Begins With <em>Understanding</em></h2></Reveal>
            <Reveal delay={200} className="flex flex-col gap-5 max-w-[40rem] text-[1.05rem] md:text-[1.15rem] text-[#66574D] leading-[1.8] mb-12">
              <p>At SkinnĆ Aesthetics Clinic, we focus on understanding your skin, hair and facial care concerns before recommending a treatment.</p>
              <p>We believe good care starts with clear communication. Our aim is to help you understand your options and feel comfortable with the treatment you choose.</p>
            </Reveal>
            <Reveal delay={300}>
              <Link to="/services" className={btnOutline}>Explore Our Services <ArrowUpRight className="w-4 h-4" /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── FOUNDER (dark) ───────── */}
      <section id="founder" className="relative mx-3 md:mx-5 rounded-[1.25rem] md:rounded-[1.5rem] bg-[#3E3028] text-[#F9F6F0] py-24 md:py-36 px-6 md:px-12 overflow-clip">
        <div aria-hidden="true" className="blob w-[34rem] h-[34rem] bg-[#8A6E58]/25 -left-40 top-20" />
        <div className="relative mx-auto max-w-[90rem] grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-14 lg:gap-24 items-start">
          <div className="order-2 md:order-1">
            <Reveal><Eyebrow light>Meet the Founder</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="font-serif font-normal tracking-tight text-[2.2rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] mb-3">Aishwarya Kishor Mali</h2>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#D9BFA0] mb-10">Clinic Founder &amp; Entrepreneur · SkinnĆ Aesthetics Clinic</p>
            </Reveal>
            <Reveal delay={200} className="relative">
              <span aria-hidden="true" className="absolute -top-10 -left-2 text-[7rem] leading-none text-[#D9BFA0]/20 font-serif select-none">“</span>
              <blockquote className="relative flex flex-col gap-5 max-w-[40rem] text-[1.05rem] md:text-[1.1rem] text-[#D5CCBF] leading-[1.85]">
                <p className="text-[1.25rem] md:text-[1.45rem] leading-[1.6] text-[#F9F6F0]">I founded SkinnĆ Aesthetics with a simple vision — to create a space where clients feel informed, comfortable and confident about their skin and hair journey.</p>
                <p>I believe aesthetic care should begin with awareness. Before choosing any treatment, clients deserve to understand their concerns, their options and what realistic outcomes may look like.</p>
                <p>For me, SkinnĆ is not just about treatments. It is about creating a personalised experience where clients can ask questions, understand their options and make informed decisions without feeling pressured.</p>
                <p>My goal is to build a clinic where education, honest communication and a thoughtful approach come together — while appropriate medical procedures and clinical decisions are handled by qualified registered doctors.</p>
                <p>At SkinnĆ, I want every client to leave not only feeling cared for, but also more confident and better informed about their own skin and hair.”</p>
              </blockquote>
            </Reveal>
          </div>

          <div className="order-1 md:order-2 md:sticky md:top-28">
            <Reveal variant="clip" className="relative aspect-[3.5/4] overflow-hidden rounded-[1.25rem]">
              <img src="/images/founder/founder1.png" alt="Aishwarya Kishor Mali, Founder of SkinnĆ Aesthetics Clinic" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#1A1512]/80 to-transparent">
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#EDE6DC]">Founder, SkinnĆ</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── PHILOSOPHY ───────── */}
      <section id="our-philosophy" className=" py-24 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-[90rem]">
          <div className="flex flex-col items-center text-center max-w-[48rem] mx-auto mb-14 lg:mb-20">
            <Reveal><Eyebrow center>Our Philosophy</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={`${h2Class} mb-6`}>Care With a <em>Personal</em> Approach</h2></Reveal>
            <Reveal delay={200}><p className="text-[1.05rem] md:text-[1.15rem] text-[#66574D] leading-[1.7] max-w-[42rem]">We believe good care starts with understanding your concerns, clear communication and a comfortable treatment experience.</p></Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {philosophy.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <div className="group relative h-full overflow-hidden glass bg-white/65 rounded-[1rem] p-8 flex flex-col cursor-default transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(62,48,40,0.15)]">
                  {/* dark fill rises from the bottom on hover */}
                  <span aria-hidden="true" className="absolute inset-0 bg-[#3E3028] origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100" />
                  <div className="relative flex items-center justify-between mb-10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D5CCBF] text-[#8A6E58] transition-colors duration-500 group-hover:border-[#F9F6F0]/30 group-hover:text-[#D9BFA0]">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </span>
                    <span className="text-[0.7rem] tracking-[0.2em] text-[#A49688] transition-colors duration-500 group-hover:text-[#D9BFA0]">0{i + 1}</span>
                  </div>
                  <h3 className="relative font-serif text-[1.3rem] leading-tight text-[#3E3028] mb-4 transition-colors duration-500 group-hover:text-[#F9F6F0]">{title}</h3>
                  <p className="relative text-[0.93rem] text-[#66574D] leading-[1.7] transition-colors duration-500 group-hover:text-[#D5CCBF]">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── WHAT WE FOCUS ON (bento) ───────── */}
      <section id="what-we-focus-on" className=" py-24 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-[90rem]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="max-w-xl">
              <Reveal><Eyebrow>What We Focus On</Eyebrow></Reveal>
              <Reveal delay={100}><h2 className={h2Class}>Care Across Skin, Hair &amp; <em>Aesthetics</em></h2></Reveal>
            </div>
            <Reveal delay={200}><p className="text-[1.05rem] text-[#66574D] leading-[1.7] max-w-sm">Our services focus on common skin, hair and aesthetic care concerns, with treatment options based on individual needs.</p></Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {focusAreas.map((f, i) => (
              <Reveal key={f.title} delay={i * 100} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <Link to="/services" search={{ category: f.category }} className={`group relative block overflow-hidden rounded-[1.25rem] bg-[#3E3028] ${i < 2 ? "h-[24rem] lg:h-[28rem]" : "h-[22rem]"}`}>
                  <img src={f.img} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/90 via-[#1A1512]/35 to-[#1A1512]/5" />
                  <span className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F9F6F0]/40 text-[#F9F6F0] backdrop-blur-sm transition-all duration-500 group-hover:bg-[#F9F6F0] group-hover:text-[#3E3028] group-hover:rotate-45">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-7 lg:p-8 text-[#F9F6F0]">
                    <h3 className="font-serif text-[1.6rem] lg:text-[1.85rem] leading-tight mb-3">{f.title}</h3>
                    <p className="text-[#EDE6DC] text-[0.93rem] leading-[1.6] max-w-md">{f.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#F9F6F0]/35 bg-[#F9F6F0]/10 backdrop-blur-sm px-4 py-2 text-[0.82rem] font-medium transition-all duration-300 group-hover:bg-[#F9F6F0] group-hover:text-[#3E3028] group-hover:border-[#F9F6F0]">Explore <ArrowUpRight className="w-4 h-4" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── WHY SKINNĆ ───────── */}
      <section id="why-skinn-c" className=" py-24 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-[90rem] grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-32">
            <Reveal><Eyebrow>Why SkinnĆ</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={`${h2Class} mb-8 max-w-[36rem]`}>Care That Keeps You <em>Informed</em></h2></Reveal>
            <Reveal delay={200}><p className="text-[1.05rem] md:text-[1.15rem] text-[#66574D] leading-[1.8] max-w-[38rem]">We believe a good treatment experience is not only about the treatment itself. It is also about understanding your concerns, knowing your options and feeling comfortable throughout the process.</p></Reveal>
          </div>

          <ol className="border-t border-[#D5CCBF]/70">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <li className="group relative py-8 lg:py-10 border-b border-[#D5CCBF]/70 flex gap-6 sm:gap-10 cursor-default">
                  <span aria-hidden="true" className="absolute left-0 bottom-[-1px] h-[1px] w-full origin-left scale-x-0 bg-[#3E3028] transition-transform duration-700 group-hover:scale-x-100" />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D5CCBF] text-[#A49688] transition-all duration-500 group-hover:bg-[#3E3028] group-hover:border-[#3E3028] group-hover:text-[#F9F6F0]">
                    <Check className="w-4 h-4" strokeWidth={2.25} />
                  </span>
                  <div className="transition-transform duration-500 group-hover:translate-x-2">
                    <h3 className="font-serif text-[1.35rem] lg:text-[1.55rem] text-[#3E3028] leading-tight mb-2">{w.title}</h3>
                    <p className="text-[0.98rem] text-[#66574D] leading-[1.7] max-w-[32rem]">{w.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── COMMITMENT ───────── */}
      <section className="relative py-24 md:py-36 px-6 md:px-12 overflow-hidden">
        <div aria-hidden="true" className="blob w-[30rem] h-[30rem] bg-[#F9F6F0]/80 left-1/2 -translate-x-1/2 top-0" />
        <div className="relative mx-auto max-w-[62rem] flex flex-col items-center text-center">
          <Reveal><Eyebrow center>Our Commitment</Eyebrow></Reveal>
          <Reveal delay={100}>
            <p className="font-serif text-[1.9rem] md:text-[2.6rem] lg:text-[3rem] leading-[1.25] tracking-tight text-[#3E3028]">
              At SkinnĆ, we are committed to providing <em>personalised, transparent and responsible</em> aesthetic care.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-[1.05rem] md:text-[1.15rem] text-[#66574D] leading-[1.8] max-w-[42rem] mt-10 mb-12">
              We believe clients should feel informed, comfortable and respected throughout their journey, with treatment choices based on individual assessment and realistic expectations.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <Link to="/services" className={btnOutline}>Explore Our Services <ArrowUpRight className="w-4 h-4" /></Link>
          </Reveal>
        </div>
      </section>

      <CtaBand eyebrow="Ready to get started?" title="Let's Talk About" accent="Your Concerns" text="Book a consultation to discuss your skin, hair or facial care needs with our team.">
        <a href="/contact#consultation-form" className={`${btnLight} w-full sm:w-auto`}>Book Consultation <ArrowUpRight className="w-4 h-4" /></a>
        <a href={WA} target="_blank" rel="noopener noreferrer" className={`${btnGhostLight} w-full sm:w-auto`}><MessageCircle className="w-4 h-4" /> WhatsApp Us</a>
      </CtaBand>
    </>
  );
}
