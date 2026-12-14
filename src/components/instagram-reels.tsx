import { useEffect, useRef, useState } from "react";
import { Bookmark, ChevronDown, ChevronUp, Heart, Instagram, Lightbulb, Link as LinkIcon, MessageCircle, Music, Play, Send, Star, Volume2, VolumeX } from "lucide-react";
import { Reveal } from "./motion";
import { Eyebrow, WA_BOOK, btnDark, btnOutline, h2Class as h2 } from "./site";

const IG = "https://www.instagram.com/skinnc_aesthetics/";

const reels = [
  { n: "01", caption: "A look inside SkinnĆ Aesthetics Clinic" },
  { n: "02", caption: "Your consultation, explained step by step" },
  { n: "03", caption: "Treatment day at the clinic" },
  { n: "04", caption: "Facial session, start to finish" },
  { n: "05", caption: "Clinical care for skin and hair" },
];

const points = [
  { icon: Play, text: "Behind-the-scenes treatment reels" },
  { icon: Star, text: "Client experiences and results" },
  { icon: Lightbulb, text: "Skin and hair care tips from our doctors" },
];

const railBtn = "flex flex-col items-center gap-1 text-[11.5px] font-semibold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] active:scale-90 transition-transform";

export function InstagramReels() {
  const feed = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const lastTap = useRef(0);
  const [current, setCurrent] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<boolean[]>(() => reels.map(() => false));
  const [saved, setSaved] = useState<boolean[]>(() => reels.map(() => false));
  const [bursts, setBursts] = useState<number[]>(() => reels.map(() => 0));
  const [swiped, setSwiped] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState("");

  // Play only the reel filling the phone, and only while the phone is on screen
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const i = Number((e.target as HTMLElement).dataset["i"]);
        const v = videos.current[i];
        if (!v) continue;
        if (e.isIntersecting) { setCurrent(i); v.play().catch(() => {}); } else v.pause();
      }
    }, { threshold: 0.6 });
    feed.current?.querySelectorAll("article").forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  useEffect(() => { videos.current.forEach((v, i) => { if (v) v.muted = muted || i !== current; }); }, [muted, current]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1400);
    return () => clearTimeout(t);
  }, [toast]);

  const go = (i: number) => {
    const el = feed.current;
    if (el) el.scrollTo({ top: Math.max(0, Math.min(reels.length - 1, i)) * el.clientHeight, behavior: "smooth" });
  };
  const flip = (arr: boolean[], i: number, v = !arr[i]) => arr.map((x, k) => (k === i ? v : x));

  const onTap = (i: number) => {
    const now = Date.now();
    if (now - lastTap.current < 320) {
      lastTap.current = 0;
      setLiked((l) => flip(l, i, true));
      setBursts((b) => b.map((x, k) => (k === i ? x + 1 : x)));
      return;
    }
    lastTap.current = now;
    // single tap pauses/plays, like Instagram; wait to be sure it isn't a double tap
    setTimeout(() => {
      if (lastTap.current !== now) return;
      const v = videos.current[i];
      if (!v) return;
      if (v.paused) v.play().catch(() => {});
      else v.pause();
    }, 330);
  };

  const share = () => {
    if (typeof navigator.share === "function" && matchMedia("(hover: none)").matches) {
      navigator.share({ title: "SkinnĆ Aesthetics Clinic", url: IG }).catch(() => {});
    } else setSheet(true);
  };

  return (
    <section className="w-full py-24 md:py-36 px-6 md:px-12 overflow-x-clip">
      <div className="max-w-[90rem] mx-auto grid lg:grid-cols-[1fr_auto] gap-14 lg:gap-20 items-center">
        <div>
          <Reveal><Eyebrow>@skinnc_aesthetics</Eyebrow></Reveal>
          <Reveal delay={100}><h2 className={`${h2} mb-6`}>From Our <em>Instagram</em></h2></Reveal>
          <Reveal delay={200}><p className="text-[#66574D] text-[1.05rem] md:text-[1.15rem] max-w-xl leading-[1.7]">A glimpse into our treatments, results and clinic experience: real clients, real sessions, filmed at our Moshi clinic.</p></Reveal>
          <ul className="mt-9 mb-10 grid gap-3.5 max-w-xl">
            {points.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={250 + i * 80}>
                <li className="glass flex items-center gap-3.5 rounded-2xl bg-white/55 px-4 py-3.5 text-[0.98rem] text-[#4E4038]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4DBCF] bg-[#F9F6F0] text-[#8A6E58]"><Icon className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
                  {text}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={450}>
            <div className="flex flex-wrap gap-3">
              <a href={IG} target="_blank" rel="noopener noreferrer" className={btnDark}><Instagram className="h-[18px] w-[18px]" /> Follow on Instagram</a>
              <a href={WA_BOOK} target="_blank" rel="noopener noreferrer" className={btnOutline}>Book Consultation</a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative flex items-center justify-center gap-6">
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,191,160,0.55),transparent_65%)]" />

          {/* Phone */}
          <div className="relative w-[min(340px,86vw)] aspect-[340/700] rounded-[48px] bg-[#1A1512] p-1 shadow-[0_50px_100px_-30px_rgba(62,48,40,0.55),0_0_0_1px_#5A4A40]">
            <span aria-hidden="true" className="absolute left-1/2 top-3.5 z-20 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
            <div className="relative h-full overflow-hidden rounded-[44px] bg-black">
              <div className="pointer-events-none absolute inset-x-[18px] top-[52px] z-10 flex items-center justify-between text-white">
                <b className="text-[19px] font-bold tracking-[-0.02em]">Reels</b>
                <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Turn sound on" : "Turn sound off"} className="pointer-events-auto">
                  {muted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                </button>
              </div>

              <div
                ref={feed}
                tabIndex={0}
                aria-label="Instagram reels, scroll to see more"
                onScroll={() => !swiped && setSwiped(true)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); go(current + 1); }
                  if (e.key === "ArrowUp") { e.preventDefault(); go(current - 1); }
                }}
                className="reel-feed h-full snap-y snap-mandatory overflow-y-auto overscroll-contain outline-none"
              >
                {reels.map((r, i) => (
                  <article key={r.n} data-i={i} className="relative h-full snap-start [scroll-snap-stop:always]">
                    <video
                      ref={(el) => { videos.current[i] = el; }}
                      src={`/videos/instagram/instagram-${r.n}.mp4`}
                      poster={`/images/posters/instagram-${r.n}.webp`}
                      muted loop playsInline preload="none"
                      onClick={() => onTap(i)}
                      className="h-full w-full object-cover"
                    />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),transparent_18%,transparent_60%,rgba(0,0,0,0.6))]" />

                    {(bursts[i] ?? 0) > 0 && (
                      <Heart key={bursts[i]} aria-hidden="true" className="reel-burst pointer-events-none absolute left-1/2 top-[45%] z-10 -ml-[55px] -mt-[55px] h-[110px] w-[110px] text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.35)]" fill="currentColor" strokeWidth={0} />
                    )}

                    <div className="absolute bottom-24 right-3 z-10 flex flex-col items-center gap-5">
                      <button type="button" aria-pressed={liked[i]} aria-label="Like" onClick={() => setLiked((l) => flip(l, i))} className={railBtn}>
                        <Heart key={String(liked[i])} className={`h-7 w-7 ${liked[i] ? "reel-beat text-[#FF3040]" : ""}`} fill={liked[i] ? "currentColor" : "none"} strokeWidth={1.9} />
                        {liked[i] ? "Liked" : "Like"}
                      </button>
                      <a href={IG} target="_blank" rel="noopener noreferrer" aria-label="Comment on Instagram" className={railBtn}>
                        <MessageCircle className="h-7 w-7" strokeWidth={1.9} />Comment
                      </a>
                      <button type="button" aria-label="Share" onClick={share} className={railBtn}>
                        <Send className="h-7 w-7" strokeWidth={1.9} />Share
                      </button>
                      <button
                        type="button" aria-pressed={saved[i]} aria-label="Save"
                        onClick={() => { setSaved((s) => flip(s, i)); setToast(saved[i] ? "Removed from saved" : "Saved"); }}
                        className={railBtn}
                      >
                        <Bookmark className="h-7 w-7" fill={saved[i] ? "currentColor" : "none"} strokeWidth={1.9} />
                      </button>
                    </div>

                    <div className="absolute bottom-6 left-3.5 right-[70px] z-10 text-white">
                      <div className="mb-2 flex items-center gap-2 text-[13.5px] font-semibold">
                        <img src="/images/brand/skinnc-logo.svg" alt="" className="h-[30px] w-[30px] rounded-full bg-[#F9F6F0] p-1" />
                        skinnc_aesthetics
                        <a href={IG} target="_blank" rel="noopener noreferrer" className="ml-1 rounded-lg border border-white/70 px-2.5 py-1 text-[12px]">Follow</a>
                      </div>
                      <p className="text-[13px] leading-snug [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]">{r.caption}</p>
                      <p className="mt-2 flex items-center gap-1.5 text-[12px] opacity-90"><Music className="h-[13px] w-[13px]" />Original audio</p>
                    </div>
                  </article>
                ))}
              </div>

              <div aria-hidden="true" className={`pointer-events-none absolute bottom-[140px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[12px] font-semibold text-white transition-opacity duration-500 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)] ${swiped ? "opacity-0" : ""}`}>
                <span className="reel-swipe flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-md"><ChevronUp className="h-5 w-5" strokeWidth={2.2} /></span>
                Swipe up
              </div>

              <div role="status" className={`pointer-events-none absolute left-1/2 top-[100px] z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1A1512]/85 px-3.5 py-2 text-[12.5px] text-white transition-all duration-300 ${toast ? "opacity-100" : "-translate-y-2 opacity-0"}`}>{toast}</div>

              {/* Share sheet */}
              {sheet && <button type="button" aria-label="Close share" onClick={() => setSheet(false)} className="absolute inset-0 z-20 cursor-default" />}
              <div role="dialog" aria-label="Share" aria-hidden={!sheet} className={`absolute inset-x-0 bottom-0 z-30 rounded-t-[22px] bg-[#F9F6F0] px-4 pb-6 pt-2.5 text-[#3E3028] transition-transform duration-[400ms] ease-[cubic-bezier(.2,.9,.3,1)] ${sheet ? "" : "translate-y-[105%]"}`}>
                <span className="mx-auto mb-3.5 block h-1 w-10 rounded-full bg-[#D5CCBF]" />
                <h4 className="mb-4 text-center text-[15px] font-semibold">Share</h4>
                <div className="grid grid-cols-3 gap-2.5 text-[12px] font-medium">
                  <button type="button" tabIndex={sheet ? 0 : -1} onClick={() => { navigator.clipboard?.writeText(IG); setSheet(false); setToast("Link copied"); }} className="flex flex-col items-center gap-2">
                    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#E4DBCF] bg-white"><LinkIcon className="h-[22px] w-[22px]" /></span>Copy link
                  </button>
                  <a tabIndex={sheet ? 0 : -1} href={`https://wa.me/?text=${encodeURIComponent("Check out SkinnĆ Aesthetics Clinic " + IG)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2">
                    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white"><MessageCircle className="h-[22px] w-[22px]" /></span>WhatsApp
                  </a>
                  <a tabIndex={sheet ? 0 : -1} href={IG} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2">
                    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)] text-white"><Instagram className="h-[22px] w-[22px]" /></span>Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop controls */}
          <div className="hidden lg:flex flex-col items-center gap-2.5">
            <button type="button" onClick={() => go(current - 1)} aria-label="Previous reel" className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#A49688] text-[#3E3028] transition-all hover:border-[#3E3028] hover:bg-[#3E3028] hover:text-[#F9F6F0]"><ChevronUp className="h-[18px] w-[18px]" /></button>
            <div className="flex flex-col items-center gap-[7px] py-1.5">
              {reels.map((r, i) => <span key={r.n} className={`w-1.5 rounded-full transition-all duration-300 ${i === current ? "h-[22px] bg-[#3E3028]" : "h-1.5 bg-[#CFC4B6]"}`} />)}
            </div>
            <button type="button" onClick={() => go(current + 1)} aria-label="Next reel" className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#A49688] text-[#3E3028] transition-all hover:border-[#3E3028] hover:bg-[#3E3028] hover:text-[#F9F6F0]"><ChevronDown className="h-[18px] w-[18px]" /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
