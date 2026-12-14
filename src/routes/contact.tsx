import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Clock, MessageSquare, Instagram, Mail, CheckCircle2, Navigation } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "../components/motion";
import { CtaBand, Eyebrow, MAPS, PageHero, WA, btnDark, btnGhostLight, btnLight, h2Class } from "../components/site";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — SkinnĆ Aesthetics Clinic" },
    { name: "description", content: "Book a consultation or get in touch with SkinnĆ Aesthetics Clinic in Moshi." },
    { property: "og:title", content: "Contact — SkinnĆ Aesthetics Clinic" },
    { property: "og:description", content: "Book a consultation or get in touch with SkinnĆ Aesthetics Clinic in Moshi." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: ContactPage,
});


/** Clinic hours are 11:00–20:00 every day, India time. */
function isClinicOpen(now: Date) {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(now));
  return hour >= 11 && hour < 20;
}

// Computed after mount so server and browser HTML match
function useOpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => setOpen(isClinicOpen(new Date()));
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);
  return open;
}

const inputClass = "w-full rounded-2xl bg-white/80 border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] outline-none transition-all duration-300 placeholder-[#A49688]/60 hover:border-[#A49688] focus:border-[#3E3028] focus:shadow-[0_0_0_4px_rgba(62,48,40,0.08)]";
const labelClass = "text-[0.72rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium";

function ContactPage() {
  const openNow = useOpenNow();
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [areaOfConcern, setAreaOfConcern] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors['fullName'] = "Full name is required.";
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileNumber.trim()) newErrors['mobileNumber'] = "Mobile number is required.";
    else if (!mobileRegex.test(mobileNumber.trim())) newErrors['mobileNumber'] = "Please enter a valid 10-digit Indian mobile number.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) newErrors['email'] = "Please enter a valid email address.";
    if (!areaOfConcern) newErrors['areaOfConcern'] = "Please select an area of concern.";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      setSubmitError(null);
      const whatsappMessage = [
        "Hello SkinnĆ Aesthetics Clinic,",
        "",
        "I would like to book a consultation.",
        "",
        `Name: ${fullName.trim()}`,
        `Mobile: ${mobileNumber.trim()}`,
        `Email: ${email.trim() || "Not provided"}`,
        `Area of Concern: ${areaOfConcern}`,
        `Preferred Date: ${preferredDate.trim() || "Any Date"}`,
        `Preferred Time: ${preferredTime.trim() || "Any Time"}`,
        `Message: ${message.trim() || "No additional message"}`,
        "",
        "Please contact me regarding appointment availability. Thank you.",
      ].join("\n");
      window.open(`https://wa.me/919112241419?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
      setSubmitted(true);
      setIsSubmitting(false);
    }
  };

  const quickLinks = [
    { icon: MessageSquare, label: "WhatsApp", value: "+91 91122 41419", href: WA },
    { icon: Instagram, label: "Instagram", value: "@skinnc_aesthetics", href: "https://www.instagram.com/skinnc_aesthetics/" },
    { icon: Mail, label: "Email", value: "connect@skinc.in", href: "mailto:connect@skinc.in" },
    { icon: Navigation, label: "Directions", value: "Moshi, Pune", href: MAPS },
  ];
  const err = (k: string) => errors[k] && <span id={`${k}-error`} className="text-red-700 text-[0.75rem] fade-up" style={{ animationDuration: "300ms" }}>{errors[k]}</span>;

  return (
    <>
      <PageHero eyebrow="Get in Touch" title="Let's Talk" subtitle="Have a question or ready to discuss your skin, hair or facial care needs?">
        {openNow !== null && (
          <span className="inline-flex items-center gap-3 rounded-full border border-[#F9F6F0]/25 bg-[#F9F6F0]/10 backdrop-blur px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.18em] text-[#EDE6DC]">
            <span className="relative flex h-2.5 w-2.5">
              {openNow && <span className="ping-soft absolute inset-0 rounded-full bg-[#4ADE80]" />}
              <span className={`relative h-2.5 w-2.5 rounded-full ${openNow ? "bg-[#4ADE80]" : "bg-[#A49688]"}`} />
            </span>
            {openNow ? "Open now · until 8:00 PM" : "Closed now · opens 11:00 AM"}
          </span>
        )}
      </PageHero>

      {/* QUICK CONTACT CARDS (overlap the hero) */}
      <section className="relative z-10 px-6 md:px-12 -mt-14 md:-mt-16">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {quickLinks.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 80}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex h-full flex-row sm:flex-col items-center sm:items-stretch gap-4 sm:gap-5 bg-white rounded-[1rem] p-5 md:p-7 shadow-[0_20px_50px_rgba(62,48,40,0.1)] transition-all duration-500 hover:-translate-y-1.5 hover:bg-[#3E3028] hover:border-[#3E3028]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EEE6] text-[#8A6E58] transition-colors duration-500 group-hover:bg-[#F9F6F0]/10 group-hover:text-[#D9BFA0]"><Icon className="w-5 h-5" strokeWidth={1.5} /></span>
                  <ArrowUpRight className="hidden sm:block w-4 h-4 text-[#A49688] transition-all duration-500 group-hover:text-[#F9F6F0] group-hover:rotate-45" />
                </div>
                <div>
                  <span className="block text-[0.72rem] uppercase tracking-[0.18em] text-[#A49688] mb-1.5 group-hover:text-[#D5CCBF] transition-colors">{label}</span>
                  <span className="block text-[0.9rem] md:text-[1rem] font-medium text-[#3E3028] [overflow-wrap:anywhere] group-hover:text-[#F9F6F0] transition-colors">{value}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INFO + CONSULTATION FORM */}
      <section id="consultation-form" className="scroll-mt-24 py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-16 lg:gap-24 items-start">

          <div className="lg:sticky lg:top-32 flex flex-col gap-10">
            <div>
              <Reveal><Eyebrow>Book a Visit</Eyebrow></Reveal>
              <Reveal delay={100}><h2 className={`${h2Class} mb-6`}>Book a <em>Consultation</em></h2></Reveal>
              <Reveal delay={200}><p className="text-[#66574D] text-[1.05rem] leading-[1.7] max-w-md">Fill out the details and we will get back to you to schedule your visit. Your message opens in WhatsApp, ready to send.</p></Reveal>
            </div>

            <Reveal delay={300} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3"><MapPin className="w-4 h-4 text-[#A49688]" /><h3 className="text-[0.72rem] uppercase tracking-[0.16em] text-[#A49688] font-medium">Address</h3></div>
                <p className="text-[#3E3028] text-[0.95rem] leading-[1.65]">Shop No. 101, 102, 1st Floor,<br />L Axis, Moshi Pradhikaran,<br />Spine Road, Moshi,<br />Maharashtra 411070</p>
              </div>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3"><Clock className="w-4 h-4 text-[#A49688]" /><h3 className="text-[0.72rem] uppercase tracking-[0.16em] text-[#A49688] font-medium">Opening Hours</h3></div>
                <p className="text-[#3E3028] text-[0.95rem] leading-[1.65]">Monday – Sunday<br />11:00 AM – 8:00 PM</p>
              </div>
            </Reveal>

            <Reveal delay={400} className="relative overflow-hidden rounded-[1rem] bg-[#3E3028] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="relative">
                <h3 className="font-serif text-[1.35rem] text-[#F9F6F0] mb-1">Prefer WhatsApp?</h3>
                <p className="text-[#D5CCBF] text-[0.95rem]">Chat with us directly for instant support.</p>
              </div>
              <a href={WA} target="_blank" rel="noopener noreferrer" className={`${btnLight} relative shrink-0 !px-7 !py-3.5`}>WhatsApp Us</a>
            </Reveal>
          </div>

          <Reveal delay={150} className="w-full glass bg-white/75 rounded-[1.25rem] p-7 md:p-12 shadow-[0_30px_80px_rgba(62,48,40,0.08)]">
            {submitted ? (
              <div className="fade-up py-16 flex flex-col items-center justify-center text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F3EEE6] mb-6"><CheckCircle2 className="w-10 h-10 text-[#3E3028] stroke-[1.5]" /></span>
                <h3 className="font-serif text-2xl text-[#3E3028] mb-3">Thank you.</h3>
                <p className="text-[#66574D] max-w-sm leading-relaxed">Your enquiry message is ready on WhatsApp. Please send the pre-filled message to our team.</p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFullName("");
                    setMobileNumber("");
                    setEmail("");
                    setAreaOfConcern("");
                    setPreferredDate("");
                    setPreferredTime("");
                    setMessage("");
                  }}
                  className="mt-8 text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] border-b border-[#3E3028] pb-1 hover:text-[#A49688] hover:border-[#A49688] transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <div className="flex flex-col gap-2">
                  <label htmlFor="fullName" className={labelClass}>Full Name *</label>
                  <input id="fullName" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" aria-invalid={!!errors['fullName']} aria-describedby="fullName-error" className={inputClass} />
                  {err('fullName')}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="mobileNumber" className={labelClass}>Mobile Number *</label>
                    <input id="mobileNumber" type="tel" inputMode="numeric" autoComplete="tel-national" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="10-digit mobile number" aria-invalid={!!errors['mobileNumber']} aria-describedby="mobileNumber-error" className={inputClass} />
                    {err('mobileNumber')}
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className={labelClass}>Email Address</label>
                    <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@example.com" aria-invalid={!!errors['email']} aria-describedby="email-error" className={inputClass} />
                    {err('email')}
                  </div>
                </div>

                <fieldset className="flex flex-col gap-3">
                  <legend className={`${labelClass} mb-3`}>Area of Concern *</legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["Skin", "Hair", "Facials", "General Consultation"].map((opt) => (
                      <label key={opt} className={`cursor-pointer text-center rounded-full px-3 py-3 text-[0.9rem] font-medium border transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#3E3028]/40 ${areaOfConcern === opt ? "bg-[#3E3028] border-[#3E3028] text-[#F9F6F0] shadow-[0_8px_20px_rgba(62,48,40,0.2)]" : "bg-white border-[#D5CCBF] text-[#66574D] hover:border-[#3E3028] hover:text-[#3E3028]"}`}>
                        <input type="radio" name="areaOfConcern" value={opt} checked={areaOfConcern === opt} onChange={(e) => setAreaOfConcern(e.target.value)} className="sr-only" />
                        {opt === "General Consultation" ? "General" : opt}
                      </label>
                    ))}
                  </div>
                  {err('areaOfConcern')}
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="preferredDate" className={labelClass}>Preferred Date</label>
                    <input id="preferredDate" type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="preferredTime" className={labelClass}>Preferred Time</label>
                    <input id="preferredTime" type="time" value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} className={inputClass} />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className={labelClass}>Message</label>
                  <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us a bit more about your concerns or questions..." className={`${inputClass} resize-none`}></textarea>
                </div>

                <button disabled={isSubmitting} className={`${btnDark} w-full mt-2 !py-4 disabled:opacity-70 disabled:cursor-not-allowed`}>
                  <MessageSquare className="w-4 h-4" />
                  {isSubmitting ? "Opening WhatsApp..." : "Continue on WhatsApp"}
                </button>
                {submitError && <p className="text-red-700 text-[0.8rem] text-center mt-2">{submitError}</p>}
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* WHAT TO EXPECT */}
      <section className=" py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
            <Reveal><Eyebrow center>Our Process</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className={h2Class}>What to <em>Expect</em></h2></Reveal>
          </div>

          <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {/* connecting line draws in when the steps reveal */}
            <Reveal className="hidden md:block absolute top-7 left-[16.6%] right-[16.6%] h-[1px]">
              <span className="block h-full w-full bg-[#D5CCBF]" />
            </Reveal>
            {[
              { title: "Share Your Concern", text: "Tell us what you'd like to discuss." },
              { title: "Discuss Your Needs", text: "Understand the options relevant to your concern." },
              { title: "Plan Your Visit", text: "Choose a convenient time for your consultation." },
            ].map((step, i) => (
              <Reveal key={step.title} delay={150 + i * 150}>
                <li className="group relative flex flex-col items-center text-center">
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#F9F6F0] border border-[#D5CCBF] text-[0.8rem] font-medium tracking-[0.1em] text-[#3E3028] mb-8 transition-all duration-500 group-hover:bg-[#3E3028] group-hover:text-[#F9F6F0] group-hover:scale-110"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-current" /></span>
                  <h3 className="font-serif text-[1.35rem] text-[#3E3028] mb-3">{step.title}</h3>
                  <p className="text-[#66574D] text-[0.98rem] leading-[1.7] max-w-xs">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* LOCATION */}
      <section className="relative px-3 md:px-5">
        <Reveal variant="clip" className="relative h-[28rem] md:h-[34rem] w-full overflow-hidden rounded-[1.25rem]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.603373268846!2d73.84070667527623!3d18.64839691456216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7d6cdae493d%3A0x798b520976fa537f!2sSkinn%20C%20Aesthetics%20Clinic!5e0!3m2!1sen!2sus!4v1714457723467!5m2!1sen!2sus"
            className="absolute inset-0 w-full h-full border-0 grayscale-[70%] sepia-[20%] hover:grayscale-0 hover:sepia-0 transition-[filter] duration-700"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SkinnĆ Aesthetics Clinic Location"
          />
        </Reveal>
        <div className="relative md:absolute md:left-12 lg:left-[max(3rem,calc((100%-1400px)/2+3rem))] md:top-1/2 md:-translate-y-1/2 px-6 md:px-0 -mt-10 md:mt-0 pb-16 md:pb-0">
          <Reveal delay={300} className="glass bg-white/80 rounded-[1rem] p-8 md:p-10 max-w-sm shadow-[0_30px_80px_rgba(62,48,40,0.2)]">
            <Eyebrow>Clinic Location</Eyebrow>
            <h2 className="font-serif text-[1.9rem] text-[#3E3028] mb-4 leading-tight">Visit SkinnĆ</h2>
            <p className="text-[#66574D] text-[0.98rem] leading-[1.7] mb-8">Shop No. 101, 102, 1st Floor, L Axis, Moshi Pradhikaran, Spine Road, Moshi, Maharashtra 411070</p>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className={`${btnDark} w-full`}>Get Directions <ArrowUpRight className="w-4 h-4" /></a>
          </Reveal>
        </div>
      </section>

      <CtaBand eyebrow="Not sure where to start?" title="Let's Discuss" accent="Your Concerns" text="Book a consultation to discuss your skin, hair or facial care needs.">
        <a href={WA} target="_blank" rel="noopener noreferrer" className={`${btnLight} w-full sm:w-auto`}>WhatsApp Us <ArrowUpRight className="w-4 h-4" /></a>
        <a href="#consultation-form" className={`${btnGhostLight} w-full sm:w-auto`}>Fill the Form</a>
      </CtaBand>
    </>
  );
}
