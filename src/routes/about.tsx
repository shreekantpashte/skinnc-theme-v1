import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Compass, User, Feather, ArrowRight, Sparkles, Droplet, Smile, Check, ShieldCheck, Sun, Stethoscope } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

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

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — SkinnĆ Aesthetics Clinic" },
    { name: "description", content: "Learn about SkinnĆ Aesthetics Clinic." },
    { property: "og:title", content: "About — SkinnĆ Aesthetics Clinic" },
    { property: "og:description", content: "Learn about SkinnĆ Aesthetics Clinic." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <>
      <main className="relative bg-[#EDE5D8] bg-cover bg-center bg-fixed flex flex-col justify-center items-center py-16 md:py-20 min-h-[40vh] md:min-h-[42vh] lg:min-h-[45vh] border-b border-[#D5CCBF]/40" style={{ backgroundImage: 'url("/images/about/about-hero.png")', backgroundAttachment: "fixed" }}>
        <div className="absolute inset-0 bg-[#1F1713]/50" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-6 md:px-[32px] flex flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center gap-[20px] md:gap-[24px] max-w-[62rem] md:max-w-none">
            <Reveal className="flex flex-col items-center">
              <p className="eyebrow inline-block border-t border-white/60 pt-[1.7rem] !text-white"> Our philosophy </p>
              <h1 className=" mt-[12px] md:mt-[16px] font-serif font-normal text-4xl md:text-5xl lg:text-6xl text-white font-weight-normal leading-tight "> About SkinnĆ </h1>
            </Reveal>
            <Reveal delay={150} >
              <p className="max-w-[37.5rem] md:max-w-[34rem] font-sans text-lg md:text-xl text-white/90"> A closer look at who we are, our approach to care, and the people behind SkinnĆ. </p>
            </Reveal>
          </div>
        </div>
      </main>

      {/* Section 2: Our Story */}
      <section id="our-story" className="py-16 md:py-24 bg-[#F9F6F0]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-10 lg:gap-12 items-center">
          {/* Image Placeholder Left */}
          <Reveal delay={0} className="w-full">
            <div className="aspect-[3.5/4] bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm flex items-center justify-center relative overflow-hidden">
              <img
                src="/images/about/our-story.png"
                alt="Our Story - SkinnĆ Aesthetics Clinic"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          {/* Text Content Right */}
          <Reveal delay={150}>
            <div className="flex flex-col items-start text-left gap-6 md:gap-8">
              <div className="flex flex-col items-start gap-4">
                <p className="eyebrow !text-[#A49688]"> Our Story </p>
                <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-foreground font-weight-normal leading-tight max-w-[42rem]"> Care That Begins With Understanding </h2>
              </div>

              <div className="flex flex-col items-start gap-5 max-w-[40rem] font-sans text-base md:text-lg text-[#66574D] leading-relaxed ">
                <p> At SkinnĆ Aesthetics Clinic, we focus on understanding your skin, hair and facial care concerns before recommending a treatment. </p>
                <p> We believe good care starts with clear communication. Our aim is to help you understand your options and feel comfortable with the treatment you choose. </p>
              </div>

              <a href="/services" className="eyebrow !text-foreground font-normal border-b-[1.5px] border-foreground/70 pb-1.5 "> Explore Our Services → </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Founder */}
      <section id="founder" className="py-16 md:py-24 bg-[#F3EEE6]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-10 lg:gap-12 items-center">
          {/* Text Content Left */}
          <Reveal delay={0}>
            <div className="flex flex-col items-start text-left gap-6 md:gap-8">
              <div className="flex flex-col items-start gap-4">
                <p className="eyebrow !text-[#A49688] uppercase tracking-[0.2em]"> Meet the Founder </p>
                <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight max-w-[42rem]"> Aishwarya Kishor Mali </h2>
              </div>

              <div className="flex flex-col items-start gap-5 max-w-[40rem] font-sans text-base md:text-lg text-[#66574D] leading-relaxed">
                <p className="font-medium text-foreground">
                  Clinic Founder & Entrepreneur
                  <br />
                  SkinnĆ Aesthetics Clinic
                </p>
                <p>
                  &ldquo;I founded SkinnĆ Aesthetics with a simple vision — to create a space where clients feel informed, comfortable and confident about their skin and hair journey.
                </p>
                <p>
                  I believe aesthetic care should begin with awareness. Before choosing any treatment, clients deserve to understand their concerns, their options and what realistic outcomes may look like.
                </p>
                <p>
                  For me, SkinnĆ is not just about treatments. It is about creating a personalised experience where clients can ask questions, understand their options and make informed decisions without feeling pressured.
                </p>
                <p>
                  My goal is to build a clinic where education, honest communication and a thoughtful approach come together — while appropriate medical procedures and clinical decisions are handled by qualified registered doctors.
                </p>
                <p>
                  At SkinnĆ, I want every client to leave not only feeling cared for, but also more confident and better informed about their own skin and hair.&rdquo;
                </p>
              </div>
            </div>
          </Reveal>

          {/* Image Placeholder Right */}
          <Reveal delay={150} className="w-full">
            <div className="aspect-[3.5/4] bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm relative overflow-hidden">
              <img
                src="/images/founder/founder1.png"
                alt="Aishwarya Kishor Mali, Founder of SkinnĆ Aesthetics Clinic"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Our Philosophy */}
      <section id="our-philosophy" className="py-16 md:py-24 bg-[#F9F6F0]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          {/* Section Intro */}
          <Reveal className="flex flex-col items-center text-center max-w-[48rem] mx-auto mb-12 lg:mb-16 gap-5">
            <p className="eyebrow !text-[#A49688] uppercase tracking-[0.2em] m-0"> Our Philosophy </p>
            <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight m-0"> Care With a Personal Approach </h2>
            <p className="font-sans text-base md:text-lg text-[#66574D] leading-relaxed m-0 max-w-[42rem] mt-2">
              We believe good care starts with understanding your concerns, clear communication and a comfortable treatment experience.
            </p>
          </Reveal>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
            <Reveal delay={0}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <User className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-serif text-xl md:text-2xl text-foreground font-normal mb-4"> Personalised Care </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed flex-[1]">
                  Every skin and hair concern is different, so treatment choices should follow individual assessment.
                </p>
                <ArrowRight className="w-5 h-5 text-[#A49688]/80 mt-10 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.5} />
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Compass className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-serif text-xl md:text-2xl text-foreground font-normal mb-4"> Educational Guidance </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed flex-[1]">
                  Clients should understand their concerns, options and realistic expectations before choosing a treatment.
                </p>
                <ArrowRight className="w-5 h-5 text-[#A49688]/80 mt-10 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.5} />
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <ShieldCheck className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-serif text-xl md:text-2xl text-foreground font-normal mb-4"> Clinical Responsibility </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed flex-[1]">
                  Appropriate medical procedures and clinical decisions should be handled by qualified registered doctors.
                </p>
                <ArrowRight className="w-5 h-5 text-[#A49688]/80 mt-10 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.5} />
              </div>
            </Reveal>

            <Reveal delay={450}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <MessageCircle className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-serif text-xl md:text-2xl text-foreground font-normal mb-4"> Realistic Expectations </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed flex-[1]">
                  No guaranteed results. Outcomes vary based on the individual and treatment suitability.
                </p>
                <ArrowRight className="w-5 h-5 text-[#A49688]/80 mt-10 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.5} />
              </div>
            </Reveal>

            <Reveal delay={600}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Feather className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-serif text-xl md:text-2xl text-foreground font-normal mb-4"> Premium but Approachable </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed flex-[1]">
                  Create a clean, comfortable and professional experience without pressure or aggressive selling.
                </p>
                <ArrowRight className="w-5 h-5 text-[#A49688]/80 mt-10 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.5} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 5: What We Focus On */}
      <section id="what-we-focus-on" className="py-16 md:py-24 bg-[#E8E1D7]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          {/* Section Intro */}
          <Reveal className="flex flex-col items-center text-center max-w-[48rem] mx-auto mb-12 lg:mb-16 gap-5">
            <p className="eyebrow !text-[#A49688] uppercase tracking-[0.2em] m-0"> What We Focus On </p>
            <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight m-0"> Care Across Skin, Hair & Aesthetics </h2>
            <p className="font-sans text-base md:text-lg text-[#66574D] leading-relaxed m-0 max-w-[40rem] mt-2">
              Our services focus on common skin, hair and aesthetic care concerns, with treatment options based on individual needs.
            </p>
          </Reveal>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            <Reveal delay={0}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Sparkles className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-sans text-base md:text-lg text-foreground font-medium mb-4 uppercase tracking-[0.15em]"> Skin Concerns </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed mb-6 flex-[1]">
                  Acne, acne marks, acne scars, pigmentation, dull skin, uneven skin tone and uneven skin texture.
                </p>
                <a href="/services?category=skin-concerns" className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-foreground border-b border-foreground/60 pb-1 font-medium transition-colors hover:text-[#A49688] hover:border-[#A49688]">
                  Explore Skin Concerns <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Droplet className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-sans text-base md:text-lg text-foreground font-medium mb-4 uppercase tracking-[0.15em]"> Skin Treatments </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed mb-6 flex-[1]">
                  Brightening treatments, chemical peels, Hydrafacial, Carbon Facial, Fire & Ice Facial, OxyGeneo Facial, and Foaming & Enzyme Facial.
                </p>
                <a href="/services?category=skin-treatments" className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-foreground border-b border-foreground/60 pb-1 font-medium transition-colors hover:text-[#A49688] hover:border-[#A49688]">
                  Explore Skin Treatments <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Sun className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-sans text-base md:text-lg text-foreground font-medium mb-4 uppercase tracking-[0.15em]"> Laser & Light </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed mb-6 flex-[1]">
                  Laser Hair Reduction and IPL.
                </p>
                <a href="/services?category=laser-light" className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-foreground border-b border-foreground/60 pb-1 font-medium transition-colors hover:text-[#A49688] hover:border-[#A49688]">
                  Explore Laser & Light <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={450}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Feather className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-sans text-base md:text-lg text-foreground font-medium mb-4 uppercase tracking-[0.15em]"> Hair & Scalp </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed mb-6 flex-[1]">
                  Hair fall / hair thinning, GFC, PRP and dandruff / scalp care.
                </p>
                <a href="/services?category=hair-scalp" className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-foreground border-b border-foreground/60 pb-1 font-medium transition-colors hover:text-[#A49688] hover:border-[#A49688]">
                  Explore Hair & Scalp <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={600}>
              <div className="h-full bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-sm p-8 md:p-10 flex flex-col items-start group transition-all duration-300 hover:-translate-y-1 hover:shadow-sm hover:border-[#A49688]/80 cursor-default">
                <Stethoscope className="w-7 h-7 text-[#A49688] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" strokeWidth={1.25} />
                <h3 className="font-sans text-base md:text-lg text-foreground font-medium mb-4 uppercase tracking-[0.15em]"> Doctor-Led Treatments </h3>
                <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed mb-6 flex-[1]">
                  GFC, PRP, IV Treatments and Medical Consultation.
                </p>
                <a href="/services?category=doctor-led-treatments" className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-foreground border-b border-foreground/60 pb-1 font-medium transition-colors hover:text-[#A49688] hover:border-[#A49688]">
                  Explore Doctor-Led <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 6: Why SkinnĆ */}
      <section id="why-skinn-c" className="py-16 md:py-24 bg-[#F9F6F0]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
          {/* Text Content Left */}
          <Reveal>
            <div className="flex flex-col items-start text-left gap-6 md:gap-8 lg:sticky lg:top-32">
              <div className="flex flex-col items-start gap-4">
                <p className="eyebrow !text-[#A49688] uppercase tracking-[0.2em] m-0"> Why SkinnĆ </p>
                <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight m-0 max-w-[36rem]"> Care That Keeps You Informed </h2>
              </div>
              <p className="font-sans text-base md:text-lg text-[#66574D] leading-relaxed m-0 max-w-[38rem]">
                We believe a good treatment experience is not only about the treatment itself. It is also about understanding your concerns, knowing your options and feeling comfortable throughout the process.
              </p>
            </div>
          </Reveal>

          {/* Feature Rows Right */}
          <div className="flex flex-col w-full border-t border-[#D5CCBF]/60">
            <Reveal delay={0}>
              <div className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 py-8 border-b border-[#D5CCBF]/60 transition-colors hover:bg-[#E8E1D7]/30 px-4 -mx-4 rounded-sm">
                <div className="text-[0.7rem] font-medium text-[#A49688] w-8 md:pt-[3px] group-hover:text-foreground transition-colors">01</div>
                <div className="flex-1 flex flex-col items-start gap-2">
                  <h3 className="font-sans text-sm md:text-base uppercase tracking-[0.15em] text-foreground font-medium flex items-center gap-3">
                    <Check className="w-4 h-4 text-[#A49688]" strokeWidth={2.5} /> Personalised Approach
                  </h3>
                  <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed max-w-[32rem]">
                    Treatment options are considered based on individual concerns and assessment.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 py-8 border-b border-[#D5CCBF]/60 transition-colors hover:bg-[#E8E1D7]/30 px-4 -mx-4 rounded-sm">
                <div className="text-[0.7rem] font-medium text-[#A49688] w-8 md:pt-[3px] group-hover:text-foreground transition-colors">02</div>
                <div className="flex-1 flex flex-col items-start gap-2">
                  <h3 className="font-sans text-sm md:text-base uppercase tracking-[0.15em] text-foreground font-medium flex items-center gap-3">
                    <Check className="w-4 h-4 text-[#A49688]" strokeWidth={2.5} /> Clear & Honest Guidance
                  </h3>
                  <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed max-w-[32rem]">
                    Clients should understand their options and realistic expectations before choosing treatment.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 py-8 border-b border-[#D5CCBF]/60 transition-colors hover:bg-[#E8E1D7]/30 px-4 -mx-4 rounded-sm">
                <div className="text-[0.7rem] font-medium text-[#A49688] w-8 md:pt-[3px] group-hover:text-foreground transition-colors">03</div>
                <div className="flex-1 flex flex-col items-start gap-2">
                  <h3 className="font-sans text-sm md:text-base uppercase tracking-[0.15em] text-foreground font-medium flex items-center gap-3">
                    <Check className="w-4 h-4 text-[#A49688]" strokeWidth={2.5} /> Responsible Care
                  </h3>
                  <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed max-w-[32rem]">
                    Appropriate medical procedures and clinical decisions are handled by qualified registered doctors.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={450}>
              <div className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 py-8 border-b border-[#D5CCBF]/60 transition-colors hover:bg-[#E8E1D7]/30 px-4 -mx-4 rounded-sm">
                <div className="text-[0.7rem] font-medium text-[#A49688] w-8 md:pt-[3px] group-hover:text-foreground transition-colors">04</div>
                <div className="flex-1 flex flex-col items-start gap-2">
                  <h3 className="font-sans text-sm md:text-base uppercase tracking-[0.15em] text-foreground font-medium flex items-center gap-3">
                    <Check className="w-4 h-4 text-[#A49688]" strokeWidth={2.5} /> No Unrealistic Promises
                  </h3>
                  <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed max-w-[32rem]">
                    Results vary between individuals and no treatment outcome is guaranteed.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={600}>
              <div className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 py-8 border-b border-[#D5CCBF]/60 transition-colors hover:bg-[#E8E1D7]/30 px-4 -mx-4 rounded-sm">
                <div className="text-[0.7rem] font-medium text-[#A49688] w-8 md:pt-[3px] group-hover:text-foreground transition-colors">05</div>
                <div className="flex-1 flex flex-col items-start gap-2">
                  <h3 className="font-sans text-sm md:text-base uppercase tracking-[0.15em] text-foreground font-medium flex items-center gap-3">
                    <Check className="w-4 h-4 text-[#A49688]" strokeWidth={2.5} /> Comfortable Experience
                  </h3>
                  <p className="font-sans text-[0.95rem] text-[#66574D] leading-relaxed max-w-[32rem]">
                    A clean, professional and approachable environment where clients can ask questions without pressure.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 7: Our Commitment */}
      <section className="py-16 md:py-24 bg-[#EDE5D8]">
        <Reveal className="mx-auto max-w-[1400px] px-6 md:px-12 flex flex-col items-center text-center">
          <p className="eyebrow !text-[#A49688] uppercase tracking-[0.2em] m-0 mb-6"> Our Commitment </p>
          <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight m-0 max-w-[48rem]">
            At SkinnĆ, we are committed to providing <br className="hidden md:block" /> personalised, transparent and responsible aesthetic care.
          </h2>
          <p className="font-sans text-base md:text-lg text-[#66574D] leading-relaxed m-0 max-w-[42rem] mt-8 mb-12">
            We believe clients should feel informed, comfortable and respected throughout their journey, with treatment choices based on individual assessment and realistic expectations.
          </p>
          <a href="/services" className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-foreground border-b-[1.5px] border-foreground/70 pb-1.5 font-medium transition-colors hover:text-[#A49688] hover:border-[#A49688]">
            Explore Our Services →
          </a>
        </Reveal>
      </section>

      {/* Section 8: Consultation CTA */}
      <section className="bg-[#6A5145] py-20 md:py-24 px-6">
        <Reveal className="mx-auto max-w-[1400px] flex flex-col items-center text-center">
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#D5CCBF] m-0 mb-6 font-medium"> Ready To Get Started? </p>
          <h2 className="font-serif font-normal text-3xl md:text-5xl lg:text-[4rem] text-[#F9F6F0] leading-[1.1] m-0 max-w-[48rem]">
            Let's Talk About Your Concerns
          </h2>
          <p className="font-sans text-base md:text-lg text-[#D5CCBF] leading-relaxed m-0 max-w-[36rem] mt-6 mb-12">
            Book a consultation to discuss your skin, hair or facial care needs with our team.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
            <a href="/contact#consultation-form" className="w-full sm:w-auto flex items-center justify-center bg-[#F9F6F0] text-[#3E3028] px-8 py-4 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-white hover:-translate-y-[2px] shadow-sm">
              Book Consultation
            </a>
            <a href="https://wa.me/919112241419" target="_blank" rel="noreferrer" className="w-full sm:w-auto flex items-center justify-center bg-transparent border border-[#D5CCBF]/40 text-[#F9F6F0] px-8 py-4 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-white/10 hover:-translate-y-[2px]">
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </section>
    </>
  ),
});
