import type { ReactNode } from "react";
import { Reveal, SplitWords } from "./motion";

export const WA = "https://wa.me/919112241419";
export const WA_BOOK = "https://wa.me/919112241419?text=Hello%20Skinn%C4%86%20Aesthetics%20Clinic%2C%20I%20would%20like%20to%20book%20a%20consultation.%20Please%20share%20available%20appointment%20slots.";
export const MAPS = "https://maps.app.goo.gl/7thTW4Z7ppUV9oB39";

const btnBase = "inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 min-h-[48px] text-[0.95rem] font-medium transition-all duration-300";
export const btnDark = `shine ${btnBase} border-[#3E3028] bg-[#3E3028] text-[#F9F6F0] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(62,48,40,0.25)]`;
export const btnOutline = `${btnBase} border-[#3E3028] bg-transparent text-[#3E3028] hover:bg-[#3E3028] hover:text-[#F9F6F0]`;
export const btnLight = `shine ${btnBase} border-[#F9F6F0] bg-[#F9F6F0] text-[#3E3028] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)]`;
export const btnGhostLight = `${btnBase} border-[#F9F6F0]/30 bg-transparent text-[#F9F6F0] hover:border-[#F9F6F0] hover:bg-[#F9F6F0]/10`;
export const h2Class = "font-serif text-[2.2rem] md:text-[2.75rem] lg:text-[3.25rem] leading-[1.1] text-[#3E3028] font-normal tracking-tight";

export function Eyebrow({ children, center = false, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`flex mb-6 ${center ? "justify-center" : ""}`}>
      <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.85rem] font-medium ${light ? "glass-dark text-[#F9F6F0]" : "bg-white/80 text-[#8A6E58] shadow-[0_4px_14px_rgba(62,48,40,0.06)]"}`}>
        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${light ? "bg-[#E8CFC0]" : "bg-[#C9A27A]"}`} />
        {children}
      </span>
    </div>
  );
}

/** Inner-page hero: photo (or dark glow when no image) with slow zoom, scroll parallax and word-by-word title. */
export function PageHero({ image, eyebrow, title, subtitle, children }: { image?: string; eyebrow: string; title: string; subtitle: string; children?: ReactNode }) {
  return (
    <main className={`relative isolate overflow-hidden flex items-center mx-3 md:mx-5 mt-3 rounded-[1.25rem] md:rounded-[1.5rem] min-h-[58vh] md:min-h-[64vh] ${image ? "bg-[#1A1512]" : "bg-[#3E3028]"}`}>
      {image ? (
        <div aria-hidden="true" className="absolute inset-0 -z-10 hero-parallax">
          <img src={image} alt="" fetchPriority="high" className="w-full h-full object-cover kenburns" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3E3028]/60 via-[#3E3028]/25 to-transparent" />
        </div>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="blob w-[32rem] h-[32rem] bg-[#D9BFA0]/25 -left-24 -top-24" />
          <div className="blob w-[28rem] h-[28rem] bg-[#8A6E58]/40 right-0 bottom-[-8rem]" style={{ animationDelay: "-9s" }} />
        </div>
      )}
      <div className="hero-content-out relative w-full max-w-[90rem] mx-auto px-4 md:px-12 py-16 md:py-24 flex justify-center">
        <div className="glass-dark bg-[#3E3028]/45 shadow-[0_30px_80px_rgba(0,0,0,0.25)] w-full max-w-3xl rounded-[1rem] md:rounded-[1.25rem] px-6 py-10 md:px-14 md:py-14 text-center flex flex-col items-center">
        <div className="fade-up"><Eyebrow center light>{eyebrow}</Eyebrow></div>
        <h1 className="font-serif font-normal tracking-tight text-[#F9F6F0] text-[2.5rem] md:text-[3.5rem] lg:text-[4.25rem] leading-[1.05] mb-6">
          <SplitWords text={title} delay={150} />
        </h1>
        <p className="fade-up max-w-xl text-[1.05rem] md:text-[1.2rem] leading-[1.7] text-[#EDE6DC]" style={{ animationDelay: "500ms" }}>{subtitle}</p>
        {children && <div className="fade-up mt-10" style={{ animationDelay: "700ms" }}>{children}</div>}
        </div>
      </div>
      <span aria-hidden="true" className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block h-12 w-[1px] bg-[#F9F6F0]/20 overflow-hidden"><span className="scroll-cue absolute inset-0 bg-[#F9F6F0]" /></span>
    </main>
  );
}

/** Closing dark call-to-action band with drifting glow. */
export function CtaBand({ eyebrow, title, accent, text, children }: { eyebrow: string; title: string; accent?: string; text: string; children: ReactNode }) {
  return (
    <section className="relative mx-3 md:mx-5 mb-3 rounded-[1.25rem] md:rounded-[1.5rem] bg-[#3E3028] py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div aria-hidden="true" className="blob w-[30rem] h-[30rem] bg-[#D9BFA0]/30 -left-20 -top-20" />
      <div aria-hidden="true" className="blob w-[26rem] h-[26rem] bg-[#8A6E58]/40 -right-10 -bottom-24" style={{ animationDelay: "-9s" }} />
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        <Reveal><Eyebrow center light>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={100}>
          <h2 className="font-serif text-[2.4rem] md:text-[3.75rem] lg:text-[4.25rem] leading-[1.08] text-[#F9F6F0] mb-8 font-normal tracking-tight">
            {title} {accent && <em className="!text-[#D9BFA0]">{accent}</em>}
          </h2>
        </Reveal>
        <Reveal delay={200}><p className="text-[#D5CCBF] text-[1.05rem] md:text-[1.15rem] leading-[1.7] mb-12 max-w-lg mx-auto">{text}</p></Reveal>
        <Reveal delay={300} className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 w-full sm:w-auto">{children}</Reveal>
      </div>
    </section>
  );
}
