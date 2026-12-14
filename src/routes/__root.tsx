import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import appCss from "../styles.css?url";

const navLinkClass = "site-nav-link";

function NotFoundComponent() {
  return (
    <main className="page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="intro-copy">The page you are looking for is no longer here.</p>
      <Link to="/" className="text-link">Return home <span aria-hidden="true">→</span></Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <main className="page-intro">
      <p className="eyebrow">Please try again</p>
      <h1>This page didn’t load</h1>
      <button className="button-primary mt-8" onClick={() => { router.invalidate(); reset(); }}>
        Try again
      </button>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "SkinnĆ Aesthetics Clinic" },
      { title: "SkinnĆ Aesthetics Clinic" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // hide while scrolling down past the hero, show again on any scroll up
      if (Math.abs(y - lastY) > 6) {
        const hide = y > lastY && y > 400;
        setHidden(hide);
        document.documentElement.dataset["header"] = hide ? "hidden" : "shown";
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Desktop navigation classes
  const navLinkBase = "group relative flex flex-col items-center rounded-full px-4 py-2 text-[0.92rem] text-[#3E3028] hover:bg-white/60 [&.is-active]:bg-white/80 transition-colors duration-300 hover:text-[#66574D]";
  const navTextBase = "transition-all duration-300 font-medium";
  const navLineBase = "hidden";

  // Mobile navigation classes
  const mobLinkBase = "group relative flex flex-col items-center rounded-full px-6 py-2 text-[1.15rem] text-[#3E3028] [&.is-active]:bg-white/80 transition-transform duration-300 hover:-translate-y-[2px]";

  // Lock page scroll behind the open menu; Escape closes it
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset["menu"] = "open";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; delete document.documentElement.dataset["menu"]; window.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  return (
    <>
    <header className={`sticky top-0 z-50 w-full px-3 md:px-5 pt-3 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${hidden && !menuOpen ? "-translate-y-[120%]" : "translate-y-0"}`}>
      {/* Reading progress (CSS scroll timeline; hidden where unsupported) */}
      <span aria-hidden="true" className="scroll-progress absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-[#A49688] via-[#8A6E58] to-[#3E3028] scale-x-0" />
      <div className={`glass mx-auto max-w-[1400px] rounded-2xl pl-5 pr-2 md:pl-7 flex items-center justify-between h-[64px] transition-all duration-500 ${scrolled ? "bg-[#F9F6F0]/95 border-[#E4DBCF] shadow-[0_12px_40px_rgba(62,48,40,0.14)]" : "shadow-[0_4px_20px_rgba(62,48,40,0.05)]"}`}>

        {/* LEFT: Brand */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="flex items-center text-[#3E3028] hover:opacity-90 transition-opacity" aria-label="SkinnĆ Aesthetics Clinic, home">
            <img src="/images/brand/skinnc-logo.svg" alt="SkinnĆ Aesthetics Clinic" className="w-[118px] md:w-[128px] h-auto" />
          </Link>
        </div>

        {/* CENTER: Desktop Navigation */}
        <nav className="hidden md:flex flex-none items-center justify-center gap-1" aria-label="Main navigation">
          <Link to="/" activeProps={{ className: "is-active" }} className={navLinkBase} activeOptions={{ exact: true }}>
            <span className={navTextBase}>Home</span><span className={navLineBase}></span>
          </Link>
          <Link to="/about" activeProps={{ className: "is-active" }} className={navLinkBase}>
            <span className={navTextBase}>About</span><span className={navLineBase}></span>
          </Link>
          <Link to="/services" activeProps={{ className: "is-active" }} className={navLinkBase}>
            <span className={navTextBase}>Services</span><span className={navLineBase}></span>
          </Link>
          <Link to="/contact" activeProps={{ className: "is-active" }} className={navLinkBase}>
            <span className={navTextBase}>Contact</span><span className={navLineBase}></span>
          </Link>
        </nav>

        {/* RIGHT: Desktop Actions */}
        <div className="hidden md:flex flex-1 items-center justify-end gap-2">
          <a href="https://wa.me/919112241419" target="_blank" rel="noreferrer" className="hidden lg:inline-flex items-center justify-center rounded-full text-[#3E3028] px-5 h-12 text-[0.92rem] font-medium hover:bg-white/70 transition-all duration-300">WhatsApp Us</a>
          <a href="/contact#consultation-form" className="shine whitespace-nowrap flex items-center justify-center rounded-full bg-[#3E3028] text-[#F9F6F0] px-6 h-12 text-[0.92rem] font-medium hover:-translate-y-[1px] transition-all duration-300 hover:shadow-[0_10px_24px_rgba(62,48,40,0.25)]">
             Book Consultation
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50 p-2 flex flex-col justify-center items-center gap-1.5 w-12 h-12 rounded-full bg-white/70"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-[1.5px] bg-[#3E3028] transition-transform duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7.5px]' : ''}`}></span>
          <span className={`block w-6 h-[1.5px] bg-[#3E3028] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-[1.5px] bg-[#3E3028] transition-transform duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}`}></span>
        </button>

      </div>
    </header>

      {/* MOBILE MENU OVERLAY: outside the header, whose slide transform would trap a fixed panel */}
      <div id="mobile-menu" inert={!menuOpen} className={`glass fixed left-3 right-3 top-[84px] bottom-3 rounded-[1.25rem] bg-[#F9F6F0]/95 z-40 flex flex-col items-center pt-12 overflow-y-auto gap-8 transition-all duration-500 md:hidden ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}>
        <nav className="flex flex-col items-center gap-3" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
          <Link to="/" activeProps={{ className: "is-active" }} className={mobLinkBase} activeOptions={{ exact: true }}>
            <span className={navTextBase}>Home</span><span className={navLineBase}></span>
          </Link>
          <Link to="/about" activeProps={{ className: "is-active" }} className={mobLinkBase}>
            <span className={navTextBase}>About</span><span className={navLineBase}></span>
          </Link>
          <Link to="/services" activeProps={{ className: "is-active" }} className={mobLinkBase}>
            <span className={navTextBase}>Services</span><span className={navLineBase}></span>
          </Link>
          <Link to="/contact" activeProps={{ className: "is-active" }} className={mobLinkBase}>
            <span className={navTextBase}>Contact</span><span className={navLineBase}></span>
          </Link>
        </nav>

        <div className="flex flex-col items-center gap-6 mt-6 w-full px-12 pb-12">
          <a href="https://wa.me/919112241419" target="_blank" rel="noreferrer" className="text-[0.95rem] text-[#66574D] hover:text-[#3E3028] transition-colors">
            WhatsApp: 9112241419
          </a>
          <a href="/contact#consultation-form" onClick={() => setMenuOpen(false)} className="flex items-center justify-center rounded-full bg-[#3E3028] text-[#F9F6F0] px-8 h-12 w-full max-w-[260px] text-[0.95rem] font-medium hover:bg-[#1a120f] transition-all hover:shadow-md">
             Book Consultation
          </a>
        </div>
      </div>
    </>
  );
}

function SiteFooter() {
  const fLinkBase = "group relative inline-flex text-[1rem] leading-[1.6] hover:-translate-y-[1px] transition-all duration-300 w-max text-[#D5CCBF] hover:text-[#F9F6F0] hover:brightness-110";
  const fLineBase = "absolute -bottom-1 left-0 h-[1px] bg-[#F9F6F0]/50 w-0 group-hover:w-full transition-all duration-300";

  return (
    <footer className="relative overflow-hidden mx-3 md:mx-5 mb-3 rounded-[1.25rem] md:rounded-[1.5rem] bg-[#3E3028] pt-[72px] md:pt-[96px] px-6 md:px-0 mt-auto">
      <div className="w-full md:w-[calc(100%-64px)] max-w-[1400px] mx-auto">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] items-start gap-12 lg:gap-8 mb-16 lg:mb-24">

          {/* Column 1: Brand */}
          <div className="flex flex-col items-start">
            <Link to="/" className="inline-flex flex-col items-start gap-[2px] mb-6 text-[#F9F6F0] hover:-translate-y-[1px] transition-transform duration-300" aria-label="SkinnĆ Aesthetics Clinic, home">
              <span className="font-serif text-[1.6rem] md:text-[1.75rem] tracking-tight leading-none">SkinnĆ</span>
              <span className="text-[0.72rem] uppercase tracking-[0.3em] font-medium text-[#D5CCBF]">Aesthetics Clinic</span>
            </Link>
            <p className="text-[#D5CCBF] text-[0.8rem] uppercase tracking-[0.15em] mb-4 font-medium">
              Skin • Hair • Facials
            </p>
            <p className="text-[#D5CCBF] text-[1rem] leading-[1.6] max-w-xs">
              Personalised skin, hair and facial care in Moshi.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-start">
            <h3 className="text-[0.7rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-6">Quick Links</h3>
            <nav aria-label="Footer quick links" className="flex flex-col gap-4">
              <Link to="/" className={fLinkBase}><span>Home</span><span className={fLineBase}></span></Link>
              <Link to="/about" className={fLinkBase}><span>About</span><span className={fLineBase}></span></Link>
              <Link to="/services" className={fLinkBase}><span>Services</span><span className={fLineBase}></span></Link>
              <Link to="/contact" className={fLinkBase}><span>Contact</span><span className={fLineBase}></span></Link>
            </nav>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col items-start">
            <h3 className="text-[0.7rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-6">Services</h3>
            <nav aria-label="Footer services links" className="flex flex-col gap-4">
              <Link to="/services" search={{ category: "skin" }} className={fLinkBase}><span>Skin</span><span className={fLineBase}></span></Link>
              <Link to="/services" search={{ category: "hair" }} className={fLinkBase}><span>Hair</span><span className={fLineBase}></span></Link>
              <Link to="/services" search={{ category: "facials" }} className={fLinkBase}><span>Facials</span><span className={fLineBase}></span></Link>
            </nav>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-3 lg:col-start-1 lg:row-start-2 w-full">
            <h3 className="text-[0.7rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-6">Connect With Us</h3>
            <div className="flex items-start justify-start gap-10 lg:gap-14">
              <a href="https://www.instagram.com/skinnc_aesthetics/" target="_blank" rel="noopener noreferrer" aria-label="Open SkinnĆ Aesthetics Clinic on Instagram" className="group flex h-14 w-14 items-center justify-center text-[#D5CCBF] transition-transform duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F9F6F0]/70 active:scale-[0.98]">
                <img src="/images/social/instagram.svg" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
              </a>
              <a href="https://www.facebook.com/share/19gV1kU2nk/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Open SkinnĆ Aesthetics Clinic on Facebook" className="group flex h-14 w-14 items-center justify-center text-[#D5CCBF] transition-transform duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F9F6F0]/70 active:scale-[0.98]">
                <img src="/images/social/facebook.svg" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
              </a>
              <a href="https://wa.me/message/OYCFMRXYD77IO1" target="_blank" rel="noopener noreferrer" aria-label="Message SkinnĆ Aesthetics Clinic on WhatsApp (+91 91122 41419)" className="group flex h-14 w-14 items-center justify-center text-[#D5CCBF] transition-transform duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F9F6F0]/70 active:scale-[0.98]">
                <img src="/images/social/whatsapp.svg" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
              </a>
              <a href="https://www.google.com/search?client=ms-android-samsung-rvo1&hs=B17&sca_esv=3cb11f4b13d19c80&hl=en-IN&cs=1&sxsrf=APpeNqnvXmFfT8v2jH3IuA0H1Fh2v8W2w:1786964433377&kgmid=/g/11zwm_bhjf&q=Skinn+C+Aesthetics+Clinic&shem=epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/act/m1/4&kgs=0432089d2a20b227&utm_source=epsd1,ltae,rimspwouoe" target="_blank" rel="noopener noreferrer" aria-label="Open SkinnĆ Aesthetics Clinic on Google" className="group flex h-14 w-14 items-center justify-center text-[#D5CCBF] transition-transform duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F9F6F0]/70 active:scale-[0.98]">
                <img src="/images/social/google.svg" alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
              </a>
            </div>
          </div>

          {/* Column 4: Contact & Info */}
          <div className="lg:col-start-4 lg:row-start-1 flex flex-col items-start gap-8">
            <div className="w-full">
              <h3 className="text-[0.7rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-5">Contact</h3>
              <div className="flex flex-col gap-3">
                <a href="https://wa.me/919112241419" target="_blank" rel="noopener noreferrer" className={fLinkBase}>
                  <span>WhatsApp: 9112241419</span><span className={fLineBase}></span>
                </a>
                <span className="text-[#D5CCBF] text-[1rem] leading-[1.6]">
                  Instagram: @skinnc_aesthetics
                </span>
                <a href="mailto:connect@skinc.in" className={fLinkBase}>
                  <span>Email: connect@skinc.in</span><span className={fLineBase}></span>
                </a>
              </div>
            </div>

            <div className="w-full">
              <h3 className="text-[0.7rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-4">Address</h3>
              <p className="text-[#D5CCBF] text-[1rem] leading-[1.6]">
                Shop No. 101, 102, 1st Floor,<br />
                L Axis, Moshi Pradhikaran,<br />
                Spine Road, Moshi,<br />
                Maharashtra 411070
              </p>
            </div>

            <div className="w-full">
              <h3 className="text-[0.7rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-4">Opening Hours</h3>
              <p className="text-[#D5CCBF] text-[1rem] leading-[1.6]">
                Monday – Sunday<br />
                11:00 AM – 8:00 PM
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F9F6F0]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#D5CCBF]/80 text-[0.85rem]">
            © 2026 SkinnĆ Aesthetics Clinic
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <Link to={"/privacy" as any} className="group relative inline-flex text-[0.85rem] transition-all duration-300 text-[#D5CCBF]/80 hover:-translate-y-[1px] hover:text-[#F9F6F0]">
              <span>Privacy Policy</span><span className={fLineBase}></span>
            </Link>
            <Link to={"/disclaimer" as any} className="group relative inline-flex text-[0.85rem] transition-all duration-300 text-[#D5CCBF]/80 hover:-translate-y-[1px] hover:text-[#F9F6F0]">
              <span>Disclaimer</span><span className={fLineBase}></span>
            </Link>
          </div>
        </div>

      </div>
      {/* Brand watermark */}
      <div aria-hidden="true" className="pointer-events-none select-none mt-10 md:mt-14 -mb-[3.5vw] text-center font-serif font-semibold leading-[0.8] tracking-[-0.05em] text-[26vw] md:text-[22vw] text-transparent bg-clip-text bg-gradient-to-b from-[#F9F6F0]/[0.12] to-[#F9F6F0]/0">
        SkinnĆ
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/919112241419?text=Hello%20Skinn%C4%86%20Aesthetics%20Clinic%2C%20I%20would%20like%20to%20book%20a%20consultation."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SkinnĆ Aesthetics Clinic on WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[60] [html[data-menu=open]_&]:hidden flex items-center gap-3"
    >
      <span className="hidden md:block pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 bg-[#F9F6F0] text-[#3E3028] text-[0.72rem] uppercase tracking-[0.14em] px-4 py-2 shadow-lg border border-[#D5CCBF]/60">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-transform duration-300 group-hover:scale-110">
        <span aria-hidden="true" className="ping-soft absolute inset-0 rounded-full bg-[#25D366]" />
        <svg viewBox="0 0 24 24" aria-hidden="true" className="relative h-7 w-7" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 1 1 8 4.42m8.02-17.45A11.27 11.27 0 0 0 12.04.75C5.8.75.72 5.83.72 12.07c0 2 .52 3.94 1.5 5.65L.62 23.6l6.02-1.58a11.3 11.3 0 0 0 5.4 1.38h.01c6.24 0 11.32-5.08 11.32-11.32 0-3.03-1.18-5.87-3.31-8.01"/></svg>
      </span>
    </a>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <QueryClientProvider client={queryClient}>
      <div className="site-shell">
        <SiteHeader />
        <div key={pathname} className="page-enter flex-1 flex flex-col"><Outlet /></div>
        <SiteFooter />
        <WhatsAppFab />
      </div>
    </QueryClientProvider>
  );
}