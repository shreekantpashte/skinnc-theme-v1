import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin, Clock, MessageSquare, Instagram, Mail, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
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

function ContactPage() {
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

  return (
    <>
      {/* 1. COMPACT HERO */}
      <main className="bg-[#EDE5D8] flex flex-col justify-center items-center py-16 md:py-20 min-h-[30vh] md:min-h-[35vh] lg:min-h-[40vh] border-b border-[#D5CCBF]/40">
        <Reveal className="mx-auto max-w-[1400px] w-full px-6 md:px-[32px] flex flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center gap-[16px] md:gap-[20px] max-w-[48rem]">
            <p className="eyebrow inline-block border-t border-[#D5CCBF] pt-[1.7rem] !text-[#A49688]"> GET IN TOUCH </p>
            <h1 className="font-serif font-normal text-4xl md:text-5xl lg:text-6xl text-[#3E3028] leading-tight"> Let's Talk </h1>
            <p className="max-w-[34rem] font-sans text-lg md:text-xl text-[#66574D]"> Have a question or ready to discuss your skin, hair or facial care needs? </p>
          </div>
        </Reveal>
      </main>

      {/* 2 & 3. CONTACT INFO + CONSULTATION FORM SECTION */}
      <section id="consultation-form" className="bg-[#F9F6F0] py-20 md:py-32 px-6 md:px-12 border-b border-[#D5CCBF]/30">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">

          {/* LEFT: Contact Information & WhatsApp Alternative */}
          <Reveal className="flex flex-col gap-10">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-8 bg-[#A49688]"></span>
                <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                  VISIT & CONNECT
                </span>
              </div>
              <h2 className="font-serif text-[2.25rem] md:text-4xl text-[#3E3028] mb-6 leading-tight font-normal">
                Reach Out Directly
              </h2>
              <p className="text-[#66574D] text-[1.05rem] leading-[1.6] max-w-md">
                Connect with our team via WhatsApp, social channels, or visit us at our clinic in Moshi.
              </p>
            </div>

            {/* Details Box */}
            <div className="flex flex-col gap-8 border-t border-b border-[#D5CCBF]/40 py-8">
              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3E3028]/5 border border-[#D5CCBF]/50 flex items-center justify-center text-[#3E3028] shrink-0 mt-1">
                  <MessageSquare className="w-4 h-4 text-[#A49688]" />
                </div>
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-1 font-medium">WhatsApp</h3>
                  <a href="https://wa.me/919112241419" target="_blank" rel="noreferrer" className="text-[#3E3028] text-[1.05rem] font-medium hover:text-[#6A5145] transition-colors">
                    +91 91122 41419
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3E3028]/5 border border-[#D5CCBF]/50 flex items-center justify-center text-[#3E3028] shrink-0 mt-1">
                  <Instagram className="w-4 h-4 text-[#A49688]" />
                </div>
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-1 font-medium">Instagram</h3>
                  <a href="https://www.instagram.com/skinnc_aesthetics/" target="_blank" rel="noreferrer" className="text-[#3E3028] text-[1.05rem] font-medium hover:text-[#6A5145] transition-colors">
                    @skinnc_aesthetics
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3E3028]/5 border border-[#D5CCBF]/50 flex items-center justify-center text-[#3E3028] shrink-0 mt-1">
                  <Mail className="w-4 h-4 text-[#A49688]" />
                </div>
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-1 font-medium">Email</h3>
                  <a href="mailto:connect@skinc.in" className="text-[#3E3028] text-[1.05rem] font-medium hover:text-[#6A5145] transition-colors">
                    connect@skinc.in
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3E3028]/5 border border-[#D5CCBF]/50 flex items-center justify-center text-[#3E3028] shrink-0 mt-1">
                  <MapPin className="w-4 h-4 text-[#A49688]" />
                </div>
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-1 font-medium">Address</h3>
                  <p className="text-[#3E3028] text-[1.05rem] leading-[1.6]">
                    Shop No. 101, 102, 1st Floor,<br />
                    L Axis, Moshi Pradhikaran,<br />
                    Spine Road, Moshi,<br />
                    Maharashtra 411070
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#3E3028]/5 border border-[#D5CCBF]/50 flex items-center justify-center text-[#3E3028] shrink-0 mt-1">
                  <Clock className="w-4 h-4 text-[#A49688]" />
                </div>
                <div>
                  <h3 className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A49688] mb-1 font-medium">Opening Hours</h3>
                  <p className="text-[#3E3028] text-[1.05rem] leading-[1.6]">
                    Monday – Sunday<br />
                    11:00 AM – 8:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* 4. WHATSAPP ALTERNATIVE CARD */}
            <div className="bg-[#EDE5D8]/50 border border-[#D5CCBF]/60 p-8 rounded-[2px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-[1.35rem] text-[#3E3028] mb-1">Prefer WhatsApp?</h3>
                <p className="text-[#66574D] text-[0.95rem]">Chat with us directly for instant support.</p>
              </div>
              <a
                href="https://wa.me/919112241419"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-[#3E3028] text-[#F9F6F0] px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-[#6A5145] shrink-0"
              >
                WhatsApp Us
              </a>
            </div>

          </Reveal>

          {/* RIGHT: Consultation Form */}
          <Reveal delay={150} className="w-full bg-[#F3EEE6]/50 border border-[#D5CCBF]/60 p-8 md:p-12 rounded-[2px] shadow-sm">
            <h2 className="font-serif text-2xl md:text-3xl text-[#3E3028] mb-2 font-normal">
              Book a Consultation
            </h2>
            <p className="text-[#66574D] text-[0.95rem] mb-8">
              Fill out the details below and we will get back to you to schedule your visit.
            </p>

            {submitted ? (
              <div className="py-16 flex flex-col items-center justify-center text-center">
                <CheckCircle2 className="w-16 h-16 text-[#A49688] mb-6 stroke-[1.5]" />
                <h3 className="font-serif text-2xl text-[#3E3028] mb-3">Thank you.</h3>
                <p className="text-[#66574D] max-w-sm leading-relaxed">
                  Your enquiry message is ready on WhatsApp. Please send the pre-filled message to our team.
                </p>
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
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                    Full Name *
                  </label>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-[#F9F6F0] border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors placeholder-[#A49688]/60"
                  />
                  {errors['fullName'] && <span className="text-red-700 text-[0.75rem]">{errors['fullName']}</span>}
                </div>

                {/* Mobile Number & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                      Mobile Number *
                    </label>
                    <input
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full bg-[#F9F6F0] border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors placeholder-[#A49688]/60"
                    />
                    {errors['mobileNumber'] && <span className="text-red-700 text-[0.75rem]">{errors['mobileNumber']}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                      Email Address
                    </label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full bg-[#F9F6F0] border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors placeholder-[#A49688]/60"
                    />
                    {errors['email'] && <span className="text-red-700 text-[0.75rem]">{errors['email']}</span>}
                  </div>
                </div>

                {/* Area of Concern */}
                <div className="flex flex-col gap-2">
                  <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                    Area of Concern *
                  </label>
                  <select
                    value={areaOfConcern}
                    onChange={(e) => setAreaOfConcern(e.target.value)}
                    className="w-full bg-[#F9F6F0] border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors"
                  >
                    <option value="">Select an area of concern</option>
                    <option value="Skin">Skin</option>
                    <option value="Hair">Hair</option>
                    <option value="Facials">Facials</option>
                    <option value="General Consultation">General Consultation</option>
                  </select>
                  {errors['areaOfConcern'] && <span className="text-red-700 text-[0.75rem]">{errors['areaOfConcern']}</span>}
                </div>

                {/* Preferred Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#F9F6F0] border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full bg-[#F9F6F0] border border-[#D5CCBF] px-4 py-3.5 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] font-medium">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us a bit more about your concerns or questions..."
                    className="w-full bg-[#F9F6F0] border border-[#D5CCBF] p-4 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#3E3028] transition-colors placeholder-[#A49688]/60 resize-none"
                  ></textarea>
                </div>

                <button
                  disabled={isSubmitting}
                  className="w-full bg-[#3E3028] text-[#F9F6F0] py-4 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-[#6A5145] hover:-translate-y-[2px] shadow-sm mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Opening WhatsApp..." : "Continue on WhatsApp"}
                </button>
                {submitError && (
                  <p className="text-red-700 text-[0.8rem] text-center mt-2">{submitError}</p>
                )}
              </form>
            )}

          </Reveal>

        </div>
      </section>

      {/* 5. LOCATION SECTION */}
      <section className="bg-[#F3EEE6] py-20 md:py-32 px-6 md:px-12 border-b border-[#D5CCBF]/30">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-8 bg-[#A49688]"></span>
              <span className="text-[0.65rem] tracking-[0.3em] uppercase text-[#A49688]">
                CLINIC LOCATION
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#3E3028] mb-6 font-normal">
              Visit SkinnĆ
            </h2>
            <p className="text-[#66574D] text-[1.05rem] leading-[1.7] mb-8">
              Shop No. 101, 102, 1st Floor, L Axis, Moshi Pradhikaran, Spine Road, Moshi, Maharashtra 411070
            </p>
            <a
              href="https://maps.app.goo.gl/7thTW4Z7ppUV9oB39"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.15em] text-[#3E3028] border-b-[1.5px] border-[#3E3028] pb-1.5 font-medium hover:text-[#A49688] hover:border-[#A49688] transition-colors"
            >
              Get Directions <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          <Reveal delay={150} className="w-full lg:w-[50%] aspect-[16/9] bg-[#E8E1D7] border border-[#D5CCBF]/60 rounded-sm flex items-center justify-center relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.603373268846!2d73.84070667527623!3d18.64839691456216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c7d6cdae493d%3A0x798b520976fa537f!2sSkinn%20C%20Aesthetics%20Clinic!5e0!3m2!1sen!2sus!4v1714457723467!5m2!1sen!2sus"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SkinnĆ Aesthetics Clinic Location"
            />
          </Reveal>
        </div>
      </section>

      {/* 6. WHAT TO EXPECT SECTION */}
      <section className="bg-[#F9F6F0] py-20 md:py-32 px-6 md:px-12 border-b border-[#D5CCBF]/30">
        <div className="max-w-[1400px] mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow !text-[#A49688] uppercase tracking-[0.2em] mb-4">OUR PROCESS</p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#3E3028] font-normal">What to Expect</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0} className="bg-[#F3EEE6]/60 border border-[#D5CCBF]/60 p-8 md:p-10 rounded-[2px] flex flex-col justify-between">
              <div>
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] block mb-6">01</span>
                <h3 className="font-serif text-xl text-[#3E3028] mb-3">Share Your Concern</h3>
                <p className="text-[#66574D] text-[0.95rem] leading-relaxed">Tell us what you'd like to discuss.</p>
              </div>
            </Reveal>

            <Reveal delay={150} className="bg-[#F3EEE6]/60 border border-[#D5CCBF]/60 p-8 md:p-10 rounded-[2px] flex flex-col justify-between">
              <div>
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] block mb-6">02</span>
                <h3 className="font-serif text-xl text-[#3E3028] mb-3">Discuss Your Needs</h3>
                <p className="text-[#66574D] text-[0.95rem] leading-relaxed">Understand the options relevant to your concern.</p>
              </div>
            </Reveal>

            <Reveal delay={300} className="bg-[#F3EEE6]/60 border border-[#D5CCBF]/60 p-8 md:p-10 rounded-[2px] flex flex-col justify-between">
              <div>
                <span className="text-[0.7rem] font-medium tracking-[0.1em] text-[#A49688] block mb-6">03</span>
                <h3 className="font-serif text-xl text-[#3E3028] mb-3">Plan Your Visit</h3>
                <p className="text-[#66574D] text-[0.95rem] leading-relaxed">Choose a convenient time for your consultation.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="bg-[#6A5145] py-20 md:py-24 px-6 border-t border-[#D5CCBF]/20">
        <Reveal className="mx-auto max-w-[1400px] flex flex-col items-center text-center">
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#D5CCBF] m-0 mb-6 font-medium">
            Not Sure Where To Start?
          </p>
          <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-[#F9F6F0] leading-[1.1] m-0 max-w-[48rem]">
            Let's Discuss Your Concerns
          </h2>
          <p className="font-sans text-base md:text-lg text-[#D5CCBF] leading-relaxed m-0 max-w-[36rem] mt-6 mb-10">
            Book a consultation to discuss your skin, hair or facial care needs.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
            <a
              href="https://wa.me/919112241419"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex items-center justify-center bg-[#F9F6F0] text-[#3E3028] px-8 py-3.5 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-white hover:-translate-y-[2px] shadow-sm"
            >
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
