import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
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

  // Desktop navigation classes
  const navLinkBase = "group relative flex flex-col items-center text-[0.68rem] uppercase tracking-[0.16em] text-[#3E3028] transition-colors duration-300 hover:text-[#66574D]";
  const navTextBase = "transition-all duration-300 font-semibold group-hover:font-bold [.is-active_&]:font-bold";
  const navLineBase = "absolute -bottom-[5px] left-0 h-[1px] bg-[#3E3028] transition-all duration-300 w-0 group-hover:w-full [.is-active_&]:w-full";

  // Mobile navigation classes
  const mobLinkBase = "group relative flex flex-col items-center text-[0.8rem] uppercase tracking-[0.14em] text-[#3E3028] transition-transform duration-300 hover:-translate-y-[2px]";

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F3EEE6] border-b border-[#D5CCBF]/40 shadow-[0_4px_20px_rgba(62,48,40,0.03)] transition-all">
      <div className="w-full md:w-[calc(100%-64px)] max-w-[1400px] mx-auto px-6 md:px-0 h-[76px] md:h-[84px] flex items-center justify-between">

        {/* LEFT: Brand */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="flex items-center text-[#3E3028] hover:opacity-90 transition-opacity" aria-label="SkinnĆ Aesthetics Clinic, home">
            <img src="/images/brand/skinnc-logo.svg" alt="SkinnĆ Aesthetics Clinic" className="w-[130px] md:w-[140px] h-auto" />
          </Link>
        </div>

        {/* CENTER: Desktop Navigation */}
        <nav className="hidden md:flex flex-none items-center justify-center gap-8 lg:gap-10" aria-label="Main navigation">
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
        <div className="hidden md:flex flex-1 items-center justify-end gap-6 lg:gap-8">
          <a href="https://wa.me/919112241419" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center border border-[#BDB1A4] text-[#3E3028] px-5 py-[0.68rem] text-[0.62rem] uppercase tracking-[0.16em] font-semibold hover:bg-[#3E3028] hover:text-[#F9F6F0] hover:border-[#3E3028] transition-all duration-300">WhatsApp Us</a>
          <a href="/contact#consultation-form" className="flex items-center justify-center bg-[#3E3028] text-[#F9F6F0] px-7 xl:px-8 py-[0.85rem] text-[0.65rem] uppercase tracking-[0.14em] font-medium hover:-translate-y-[2px] transition-all duration-300 hover:shadow-[0_4px_12px_rgba(62,48,40,0.15)]">
             Book Consultation
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50 p-2 flex flex-col justify-center items-center gap-1.5 w-10 h-10"
          aria-label="Toggle Navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-[1.5px] bg-[#3E3028] transition-transform duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7.5px]' : ''}`}></span>
          <span className={`block w-6 h-[1.5px] bg-[#3E3028] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-[1.5px] bg-[#3E3028] transition-transform duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}`}></span>
        </button>

      </div>

      {/* MOBILE MENU OVERLAY */}
      <div className={`fixed inset-0 top-[76px] bg-[#F3EEE6] z-40 flex flex-col items-center pt-12 gap-8 transition-transform duration-500 md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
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
          <a href="https://wa.me/919112241419" target="_blank" rel="noreferrer" className="text-[0.75rem] uppercase tracking-[0.14em] text-[#66574D] hover:text-[#3E3028] transition-colors border-b border-[#D5CCBF]/50 pb-1">
            WhatsApp: 9112241419
          </a>
          <a href="/contact" className="flex items-center justify-center bg-[#3E3028] text-[#F9F6F0] px-8 py-3 w-full max-w-[250px] text-[0.75rem] uppercase tracking-[0.15em] font-medium hover:bg-[#1a120f] transition-all hover:shadow-md hover:-translate-y-[2px]">
             Book Consultation
          </a>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  const fLinkBase = "group relative inline-flex text-[1rem] leading-[1.6] hover:-translate-y-[1px] transition-all duration-300 w-max text-[#D5CCBF] hover:text-[#F9F6F0] hover:brightness-110";
  const fLineBase = "absolute -bottom-1 left-0 h-[1px] bg-[#F9F6F0]/50 w-0 group-hover:w-full transition-all duration-300";

  return (
    <footer className="w-full bg-[#3E3028] pt-[72px] pb-[72px] md:pt-[96px] md:pb-[80px] px-6 md:px-0 mt-auto">
      <div className="w-full md:w-[calc(100%-64px)] max-w-[1400px] mx-auto">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] items-start gap-12 lg:gap-8 mb-16 lg:mb-24">

          {/* Column 1: Brand */}
          <div className="flex flex-col items-start">
            <Link to="/" className="inline-flex flex-col items-start gap-[2px] mb-6 text-[#F9F6F0] hover:-translate-y-[1px] transition-transform duration-300" aria-label="SkinnĆ Aesthetics Clinic, home">
              <span className="font-serif text-[1.6rem] md:text-[1.75rem] tracking-tight leading-none">SkinnĆ</span>
              <span className="text-[0.6rem] uppercase tracking-[0.3em] font-medium text-[#D5CCBF]">Aesthetics Clinic</span>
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
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="site-shell"><SiteHeader /><Outlet /><SiteFooter /></div>
    </QueryClientProvider>
  );
}