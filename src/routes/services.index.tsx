import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Search, X, SlidersHorizontal, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const Route = createFileRoute("/services/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    return {
      ...(typeof search['category'] === "string" ? { category: search['category'] } : {}),
    };
  },
  head: () => ({ meta: [
    { title: "Services — SkinnĆ Aesthetics Clinic" },
    { name: "description", content: "Explore skin, hair and facial services at SkinnĆ Aesthetics Clinic." },
    { property: "og:title", content: "Services — SkinnĆ Aesthetics Clinic" },
    { property: "og:description", content: "Explore skin, hair and facial services at SkinnĆ Aesthetics Clinic." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: ServicesPage,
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

function Dropdown({ options, selected, onSelect, placeholder, className = "" }: any) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`} ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full h-full flex items-center justify-between gap-3 bg-transparent text-[#3E3028] text-[0.75rem] uppercase tracking-[0.1em] font-medium px-5 py-4 md:py-0 md:h-[56px] transition-colors hover:bg-[#A49688]/5 focus:outline-none"
      >
        <span className="truncate">{selected === "ALL CONCERNS" || selected === "ALL" ? placeholder : selected}</span>
        <svg className="w-3.5 h-3.5 text-[#A49688] transition-transform shrink-0" style={{ transform: open ? 'rotate(180deg)' : 'none' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      {open && (
        <div className="absolute z-50 top-[calc(100%+4px)] left-0 w-full min-w-[200px] bg-[#F9F6F0] border border-[#d8cec0] shadow-sm rounded-sm py-1.5 flex flex-col max-h-[300px] overflow-auto">
          {options.map((opt: any) => (
            <button
              key={opt}
              onClick={() => { onSelect(opt); setOpen(false); }}
              className={`text-left px-5 py-3 text-[0.75rem] uppercase tracking-[0.1em] transition-colors ${selected === opt ? 'bg-[#E8E1D7] text-[#3E3028] font-semibold' : 'text-[#66574D] hover:bg-[#A49688]/10 hover:text-[#3E3028]'}`}
            >
              {opt === "ALL CONCERNS" || opt === "ALL" ? placeholder : opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const allTreatments = [
  // SKIN CONCERNS
  { id: 1, category: "SKIN CONCERNS", name: "Acne / Active Acne", description: "Targeted treatments and care focused on calming active breakouts and preventing future acne.", concerns: ["Acne"], type: "Treatment", keywords: ["acne", "breakouts", "clear"] },
  { id: 2, category: "SKIN CONCERNS", name: "Acne Marks", description: "Comprehensive solutions designed to fade leftover acne marks and improve skin appearance.", concerns: ["Acne Marks"], type: "Treatment", keywords: ["marks", "fading", "blemishes"] },
  { id: 3, category: "SKIN CONCERNS", name: "Acne Scars", description: "Advanced treatments to smooth out textural scarring and promote skin healing.", concerns: ["Acne Scars"], type: "Treatment", keywords: ["scars", "smooth", "texture"] },
  { id: 4, category: "SKIN CONCERNS", name: "Pigmentation", description: "Tailored approaches to address deep-seated pigmentation and dark spots.", concerns: ["Pigmentation"], type: "Treatment", keywords: ["dark spots", "melasma", "tone"] },
  { id: 5, category: "SKIN CONCERNS", name: "Dull Skin", description: "Revitalizing treatments to restore your natural glow and brighten dull complexion.", concerns: ["Dull Skin"], type: "Treatment", keywords: ["glow", "brighten", "radiance"] },
  { id: 6, category: "SKIN CONCERNS", name: "Uneven Skin Tone", description: "Gentle corrective procedures that restore a unified and balanced skin tone.", concerns: ["Uneven Skin Tone"], type: "Treatment", keywords: ["tone", "balance", "unified"] },
  { id: 7, category: "SKIN CONCERNS", name: "Uneven Skin Texture", description: "Focused therapies to refine and smooth uneven skin texture for a flawless finish.", concerns: ["Uneven Skin Texture"], type: "Treatment", keywords: ["texture", "smooth", "refine"] },

  // SKIN TREATMENTS
  { id: 8, category: "SKIN TREATMENTS", name: "Brightening Treatments", description: "Specialized procedures designed to illuminate the skin and reduce overall dullness.", concerns: ["Dull Skin", "Pigmentation"], type: "Treatment", keywords: ["brightening", "glow", "radiance"] },
  { id: 9, category: "SKIN TREATMENTS", name: "Chemical Peels", description: "Professional exfoliation to reveal smoother, fresher skin by removing dead skin layers.", concerns: ["Acne Marks", "Pigmentation", "Uneven Skin Texture"], type: "Treatment", keywords: ["peel", "exfoliation", "fresh"] },
  { id: 10, category: "SKIN TREATMENTS", name: "Hydrafacial", description: "Deep cleansing, extraction, and hydration for an instantly gratifying glow.", concerns: ["Dull Skin", "Uneven Skin Texture"], type: "Facial", keywords: ["hydrafacial", "cleanse", "hydrate"] },
  { id: 11, category: "SKIN TREATMENTS", name: "Carbon Facial", description: "A deeply purifying treatment that exfoliates and provides an immediate radiant glow.", concerns: ["Acne / Active Acne", "Dull Skin"], type: "Facial", keywords: ["carbon", "purifying", "glow"] },
  { id: 12, category: "SKIN TREATMENTS", name: "Fire & Ice Facial", description: "A therapeutic facial using temperature therapy for skin resurfacing and rejuvenation.", concerns: ["Uneven Skin Texture", "Dull Skin"], type: "Facial", keywords: ["fire", "ice", "resurfacing"] },
  { id: 13, category: "SKIN TREATMENTS", name: "OxyGeneo Facial", description: "An innovative facial that exfoliates, infuses plumpness, and oxygenates the skin from within.", concerns: ["Dull Skin", "Uneven Skin Tone"], type: "Facial", keywords: ["oxygen", "plump", "infusion"] },
  { id: 14, category: "SKIN TREATMENTS", name: "Foaming & Enzyme Facial", description: "A gentle yet effective treatment using enzymes to dissolve impurities and refresh the skin.", concerns: ["Uneven Skin Texture", "Acne / Active Acne"], type: "Facial", keywords: ["enzyme", "foam", "refresh"] },

  // LASER & LIGHT
  { id: 15, category: "LASER & LIGHT", name: "Laser Hair Reduction", description: "Safe and effective laser technology for long-lasting reduction of unwanted hair.", concerns: ["Unwanted Hair"], type: "Laser", keywords: ["laser", "hair", "reduction"] },
  { id: 16, category: "LASER & LIGHT", name: "IPL", description: "Intense Pulsed Light therapy to treat sun damage, pigmentation, and vascular irregularities.", concerns: ["Pigmentation", "Uneven Skin Tone"], type: "Laser", keywords: ["ipl", "light", "sun damage"] },

  // HAIR & SCALP
  { id: 17, category: "HAIR & SCALP", name: "Hair Fall / Hair Thinning", description: "Comprehensive strategies focused on managing hair fall and improving hair density.", concerns: ["Hair Fall", "Hair Thinning"], type: "Treatment", keywords: ["hair fall", "thinning", "density"] },
  { id: 18, category: "HAIR & SCALP", name: "GFC Hair Treatment", description: "Growth Factor Concentrate therapy to naturally stimulate hair follicles and promote growth.", concerns: ["Hair Fall"], type: "Treatment", keywords: ["gfc", "growth", "follicle"] },
  { id: 19, category: "HAIR & SCALP", name: "PRP Hair Treatment", description: "Platelet-Rich Plasma therapy utilizing your own body's healing mechanism to restore hair.", concerns: ["Hair Fall"], type: "Treatment", keywords: ["prp", "plasma", "restore"] },
  { id: 20, category: "HAIR & SCALP", name: "Dandruff / Scalp Care", description: "Specialized treatments to cleanse, balance, and soothe flaky or itchy scalp conditions.", concerns: ["Dandruff", "Scalp Care"], type: "Therapy", keywords: ["dandruff", "scalp", "flaky"] },

  // DOCTOR-LED TREATMENTS
  { id: 21, category: "DOCTOR-LED TREATMENTS", name: "GFC", description: "Advanced Growth Factor Concentrate treatments performed by specialists for targeted cell renewal.", concerns: ["Anti-Ageing", "Hair Fall"], type: "Clinical", keywords: ["gfc", "renewal", "advanced"] },
  { id: 22, category: "DOCTOR-LED TREATMENTS", name: "PRP", description: "Clinical Platelet-Rich Plasma procedures for enhanced skin rejuvenation or hair restoration.", concerns: ["Anti-Ageing", "Hair Fall"], type: "Clinical", keywords: ["prp", "rejuvenation", "plasma"] },
  { id: 23, category: "DOCTOR-LED TREATMENTS", name: "IV Treatments", description: "Intravenous vitamin and nutrient blends for systemic hydration, brightening, and wellness.", concerns: ["Dull Skin", "Wellness"], type: "Clinical", keywords: ["iv", "drip", "vitamins"] },
  { id: 24, category: "DOCTOR-LED TREATMENTS", name: "Medical Consultation", description: "In-depth clinical assessments led by doctors to create a highly personalized treatment plan.", concerns: ["General"], type: "Clinical", keywords: ["consultation", "doctor", "plan"] }
];

const concernJourneys = [
  { concern: "Acne / Active Acne", options: ["Chemical Peels", "Carbon Facial", "Foaming & Enzyme Facial", "Medical Consultation"] },
  { concern: "Acne Marks", options: ["Chemical Peels", "Brightening Treatments"] },
  { concern: "Acne Scars", options: ["Medical Consultation", "Chemical Peels"] },
  { concern: "Pigmentation", options: ["Chemical Peels", "Brightening Treatments", "IPL"] },
  { concern: "Dull Skin", options: ["Hydrafacial", "OxyGeneo Facial", "Carbon Facial", "IV Treatments"] },
  { concern: "Uneven Skin Tone", options: ["Brightening Treatments", "OxyGeneo Facial", "IPL"] },
  { concern: "Uneven Skin Texture", options: ["Chemical Peels", "Hydrafacial", "Fire & Ice Facial", "Foaming & Enzyme Facial"] },
  { concern: "Unwanted Hair", options: ["Laser Hair Reduction"] },
  { concern: "Hair Fall / Hair Thinning", options: ["GFC Hair Treatment", "PRP Hair Treatment", "GFC", "PRP"] },
  { concern: "Dandruff / Scalp Concern", options: ["Medical Consultation", "Dandruff / Scalp Care"] }
];

const allConcerns = ["ALL CONCERNS", ...Array.from(new Set(allTreatments.flatMap(t => t.concerns))).sort()];
const categories = ["ALL", "SKIN CONCERNS", "SKIN TREATMENTS", "LASER & LIGHT", "HAIR & SCALP", "DOCTOR-LED TREATMENTS"];

const slugify = (str: string) => str.toLowerCase().replace(/ & /g, '-').replace(/ \/ /g, '-').replace(/ /g, '-').replace(/\//g, '-');
const treatmentImages: Record<string, string> = {
  "acne-active-acne": "/images/services/treatments/acne-active-acne.png",
  "acne-marks": "/images/services/treatments/acne-marks.png",
  "acne-scars": "/images/services/treatments/acne-scars.png",
  "pigmentation": "/images/services/treatments/pigmentation.png",
  "dull-skin": "/images/services/treatments/dull-skin.png",
  "uneven-skin-tone": "/images/services/treatments/uneven-skin-tone.png",
  "uneven-skin-texture": "/images/services/treatments/uneven-skin-texture.png",
  "brightening-treatments": "/images/services/treatments/brightening-treatments.png",
  "chemical-peels": "/images/services/treatments/chemical-peels.png",
  "hydrafacial": "/images/services/treatments/hydrafacial.png",
  "carbon-facial": "/images/services/treatments/carbon-facial.png",
  "fire-ice-facial": "/images/services/treatments/fire-ice-facial.png",
  "oxygeneo-facial": "/images/services/treatments/oxygeneo-facial.png",
  "foaming-enzyme-facial": "/images/services/treatments/foaming-enzyme-facial.png",
  "laser-hair-reduction": "/images/services/treatments/laser-hair-reduction.png",
  "ipl": "/images/services/treatments/ipl.png",
  "hair-fall-hair-thinning": "/images/services/treatments/hair-fall-hair-thinning.png",
  "gfc-hair-treatment": "/images/services/treatments/gfc-hair-treatment.png",
  "prp-hair-treatment": "/images/services/treatments/prp-hair-treatment.png",
  "dandruff-scalp-care": "/images/services/treatments/dandruff-scalp-care.png",
  "gfc": "/images/services/treatments/gfc.png",
  "prp": "/images/services/treatments/prp.png",
  "iv-treatments": "/images/services/treatments/iv-treatments.png",
  "medical-consultation": "/images/services/treatments/medical-consultation.png",
};

const unslugify = (slug: string) => {
  const found = categories.find(c => slugify(c) === slug.toLowerCase());
  return found || "ALL";
};

const beforeConsultationFaqs = [
  {
    question: "What should I expect during my first consultation?",
    answer: "Your first consultation involves a comprehensive assessment of your medical history, lifestyle, and specific skin or hair concerns. The doctor will listen to your goals and conduct a thorough examination to understand your unique needs."
  },
  {
    question: "Do I need to know which treatment I want before booking?",
    answer: "Not at all. You can simply book a consultation to discuss your concerns. Our doctors will guide you towards the most appropriate treatment options after a formal assessment."
  },
  {
    question: "Will the doctor assess my skin or hair concern?",
    answer: "Yes, every localized skin, hair, or facial concern is evaluated carefully by our experienced doctors to identify any underlying causes before suggesting aesthetic treatments."
  },
  {
    question: "How is a treatment plan decided?",
    answer: "A personalized treatment plan is formulated based on the clinical assessment of your specific condition, your individual goals, and medical suitability. We ensure that any recommended approach aligns with responsible medical guidelines."
  },
  {
    question: "Can I ask questions before choosing a treatment?",
    answer: "Absolutely. We encourage you to ask any questions you have regarding the safety, expected outcomes, downtime, and costs of the treatments. We want you to feel fully informed and comfortable before proceeding."
  },
  {
    question: "Are treatment results guaranteed?",
    answer: "Treatment suitability is assessed individually, and it is important to understand that results vary from person to person. While we use evidence-based approaches, medical outcomes can never be absolutely guaranteed."
  },
  {
    question: "Can the recommended treatment change after assessment?",
    answer: "Yes. Often, the treatment you initially had in mind may not be the most effective or appropriate for your specific condition. Our doctors may recommend an alternative or adjusted plan for optimal safety and efficacy."
  }
];

function FAQAccordion({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-[#D5CCBF]/60">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="font-serif text-lg md:text-xl text-[#3E3028] group-hover:text-[#A49688] transition-colors pr-4">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#A49688] transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-[500px] opacity-100 mb-6" : "max-h-0 opacity-0"}`}
      >
        <p className="font-sans text-[#66574D] leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

function ServicesPage() {
  const searchParams = Route.useSearch();
  const navigate = Route.useNavigate();
  const initialFilter = searchParams.category ? unslugify(searchParams.category) : "ALL";

  const [filter, setFilter] = useState(initialFilter);
  const [selectedConcern, setSelectedConcern] = useState("ALL CONCERNS");
  const [search, setSearch] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync component state when the URL parameter changes remotely
  useEffect(() => {
    if (searchParams.category) {
      setFilter(unslugify(searchParams.category));
    } else {
      setFilter("ALL");
    }
  }, [searchParams.category]);

  const handleSetFilter = (newCategory: string) => {
    setFilter(newCategory);
    if (newCategory === "ALL") {
      navigate({ search: {} });
    } else {
      navigate({ search: { category: slugify(newCategory) } });
    }
  };

  const filteredTreatments = allTreatments.filter(t => {
    const matchesCategory = filter === "ALL" || t.category === filter;

    // Exact or loose match on concerns
    const matchesConcern = selectedConcern === "ALL CONCERNS" ||
      t.concerns.includes(selectedConcern) ||
      t.concerns.some(c => c.includes(selectedConcern) || selectedConcern.includes(c));

    const searchLower = search.toLowerCase();
    const matchesSearch = !search ||
      t.name.toLowerCase().includes(searchLower) ||
      t.description.toLowerCase().includes(searchLower) ||
      t.category.toLowerCase().includes(searchLower) ||
      t.concerns.some(c => c.toLowerCase().includes(searchLower)) ||
      t.keywords?.some(k => k.toLowerCase().includes(searchLower));

    return matchesCategory && matchesConcern && matchesSearch;
  });

  const hasFilters = filter !== "ALL" || selectedConcern !== "ALL CONCERNS" || search !== "";

  const clearFilters = () => {
    handleSetFilter("ALL");
    setSelectedConcern("ALL CONCERNS");
    setSearch("");
    setShowMobileFilters(false);
  };

  const activeFilterCount = (filter !== "ALL" ? 1 : 0) + (selectedConcern !== "ALL CONCERNS" ? 1 : 0);

  return (
    <>
      {/* 1. COMPACT SERVICES HERO */}
      <main className="relative bg-[#EDE5D8] bg-cover bg-center bg-fixed flex flex-col justify-center items-center py-16 md:py-20 min-h-[40vh] md:min-h-[42vh] lg:min-h-[45vh] border-b border-[#D5CCBF]/40" style={{ backgroundImage: 'url("/images/services/service-hero.png")', backgroundAttachment: "fixed" }}>
        <div className="absolute inset-0 bg-[#1F1713]/50" aria-hidden="true" />
        <Reveal className="relative z-10 mx-auto max-w-[1400px] w-full px-6 md:px-[32px] flex flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center gap-[16px] md:gap-[20px] max-w-[48rem]">
            <p className="eyebrow inline-block border-t border-white/60 pt-[1.7rem] !text-white"> Our Services </p>
            <h1 className="font-serif font-normal text-4xl md:text-5xl lg:text-6xl text-white leading-tight"> Services </h1>
            <p className="max-w-[34rem] font-sans text-lg md:text-xl text-white/90"> Explore our skin, hair and facial care services, designed around your individual concerns and needs. </p>
          </div>
        </Reveal>
      </main>

      {/* 2 & 3. PREMIUM SERVICE FILTER */}
      <section className="bg-[#F9F6F0] py-6 md:py-10 border-b border-[#D5CCBF]/30 sticky top-[76px] md:top-[84px] z-30 shadow-[0_4px_20px_rgba(62,48,40,0.02)]">
        <Reveal delay={0} className="mx-auto max-w-[1400px] px-6 md:px-12 flex flex-col gap-4">

          {/* Premium Filter Toolbar */}
          <div className="bg-[#F9F6F0] border border-[#d8cec0] rounded-[2px] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between min-h-[56px] relative z-20 transition-all">

            {/* Desktop Left: Search */}
            <div className="relative flex-[1] min-w-[280px] h-[56px] flex items-center border-b md:border-b-0 md:border-r border-[#d8cec0]">
              <Search className="absolute left-5 w-4 h-4 text-[#A49688]" strokeWidth={2} />
              <input
                placeholder="Search treatments, concerns..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-full bg-transparent text-[#3E3028] pl-12 pr-12 text-[0.95rem] focus:outline-none placeholder-[#A49688]/80 font-sans tracking-wide"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-4 text-[#A49688] hover:text-[#3E3028] p-1">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Filters Toggle Button */}
            <button
              className="md:hidden flex items-center justify-center gap-2 h-[52px] text-[#66574D] text-[0.75rem] uppercase tracking-[0.15em] font-medium w-full hover:bg-[#A49688]/5 transition-colors"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#A49688]" />
              Filters
              {activeFilterCount > 0 && <span className="text-[#A49688] ml-1">({activeFilterCount})</span>}
            </button>

            {/* Desktop Right (Dropdowns) & Expanded Mobile Filters */}
            <div className={`${showMobileFilters ? "flex" : "hidden"} md:flex flex-col md:flex-row items-stretch border-t md:border-none border-[#d8cec0]`}>

               <Dropdown
                  options={categories}
                  selected={filter}
                  placeholder="All Services"
                  onSelect={handleSetFilter}
                  className="border-b md:border-b-0 md:border-r border-[#d8cec0] md:w-[150px] lg:w-[170px]"
               />

               <Dropdown
                  options={allConcerns}
                  selected={selectedConcern}
                  placeholder="All Concerns"
                  onSelect={setSelectedConcern}
                  className="md:w-[180px] lg:w-[220px]"
               />

            </div>
          </div>

          {/* Understated line for active filters */}
          {hasFilters && (
            <div className="flex items-center gap-4 px-2 tracking-wide mt-1">
              <span className="text-[0.75rem] text-[#A49688] font-medium">
                {activeFilterCount || (search ? 1 : 0)} filter{activeFilterCount > 1 || (activeFilterCount === 1 && search) ? 's' : ''} applied
              </span>
              <span className="w-1 h-1 rounded-full bg-[#D5CCBF]"></span>
              <button
                onClick={clearFilters}
                className="text-[0.7rem] uppercase tracking-[0.15em] text-[#66574D] hover:text-[#3E3028] transition-colors"
              >
                Clear all
              </button>
            </div>
          )}

        </Reveal>
      </section>

      {/* 4. SERVICE DIRECTORY */}
      <section className="bg-[#F3EEE6] py-16 md:py-24 min-h-[50vh]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">

          <div className="flex items-center justify-between mb-8 md:mb-10">
            <h2 className="text-[0.7rem] uppercase tracking-[0.15em] text-[#A49688] font-medium">
              Showing {filteredTreatments.length} {filteredTreatments.length === 1 ? 'treatment' : 'treatments'}
            </h2>
          </div>

          {filteredTreatments.length === 0 ? (
            <div className="text-center py-24 md:py-32 flex flex-col items-center justify-center bg-[#F9F6F0] border border-[#d8cec0] rounded-[2px] shadow-sm">
              <p className="text-[#3E3028] font-serif text-2xl md:text-3xl mb-4">No treatments found</p>
              <p className="text-[#66574D] font-sans text-base mb-8 max-w-md">Try changing your search or filters.</p>
              <button onClick={clearFilters} className="text-[0.65rem] uppercase tracking-[0.15em] text-[#66574D] border-b border-[#D5CCBF] hover:border-[#3E3028] hover:text-[#3E3028] pb-1 transition-colors">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredTreatments.map((t, i) => {
                const cardContent = (
                  <div className="p-8 lg:p-10 flex flex-col flex-1">
                    <div className="flex flex-col items-start mb-6">
                      <span className="text-[0.65rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-4 inline-block">
                        {t.category}
                      </span>
                      <h3 className="font-serif text-[1.4rem] lg:text-[1.6rem] text-[#3E3028] leading-tight">
                        {t.name}
                      </h3>
                    </div>

                    <p className="font-sans text-[0.95rem] text-[#66574D] leading-[1.6] mb-8 flex-grow">
                      {t.description}
                    </p>

                    {/* Concern Tags */}
                    {t.concerns && t.concerns.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-8">
                        {t.concerns.map(c => (
                          <span key={c} className="text-[0.65rem] uppercase tracking-[0.1em] text-[#A49688] bg-[#F3EEE6]/50 border border-[#D5CCBF]/60 px-2.5 py-1 rounded-sm font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[#A49688] group-hover:text-[#3E3028] transition-colors duration-300 mt-auto pt-6 border-t border-[#D5CCBF]/40">
                      <span className="text-[0.65rem] uppercase tracking-[0.15em] font-medium">Explore Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                );

                return (
                  <Reveal key={t.id} delay={(i % 3) * 75}>
                    <Link
                      to="/services/$serviceSlug" params={{ serviceSlug: slugify(t.name) }}
                      className="group flex flex-col bg-[#F9F6F0] border border-[#D5CCBF]/60 rounded-[2px] overflow-hidden transition-all duration-300 hover:-translate-y-[2px] hover:border-[#A49688] hover:shadow-sm h-full"
                    >
                      <div className="aspect-[4/3] bg-[#E8E1D7] border-b border-[#D5CCBF]/50 overflow-hidden">
                        {treatmentImages[slugify(t.name)] ? (
                          <img
                            src={treatmentImages[slugify(t.name)]}
                            alt={t.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#A49688] font-medium">Treatment Image</span>
                          </div>
                        )}
                      </div>
                      {cardContent}
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. FIND THE RIGHT CARE FOR YOUR CONCERN */}
      <section className="bg-[#F9F6F0] py-16 md:py-24 border-t border-[#D5CCBF]/30">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="text-center mb-12 md:mb-16">
            <Reveal>
              <h2 className="font-serif text-3xl md:text-4xl text-[#3E3028] mb-4">Find the Right Care for Your Concern</h2>
              <p className="font-sans text-[#66574D] max-w-2xl mx-auto leading-relaxed">
                Every skin and hair journey is unique. We approach each concern methodically—starting with an evaluation, exploring suitable options, and concluding with a customized plan.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
            {concernJourneys.map((journey, i) => (
              <Reveal key={i} delay={(i % 2) * 100} className="bg-[#EDE5D8] border border-[#D5CCBF]/50 p-6 md:p-8 rounded-[2px] flex flex-col h-full hover:-translate-y-[2px] transition-transform duration-300">
                <h3 className="font-serif text-xl md:text-2xl text-[#3E3028] mb-6 border-b border-[#D5CCBF] pb-4">
                  {journey.concern}
                </h3>

                <div className="flex flex-col gap-6 flex-grow font-sans text-[0.9rem] text-[#66574D]">

                  <div className="flex items-start gap-4">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#A49688] text-[#F9F6F0] flex items-center justify-center text-[0.65rem] font-bold mt-0.5">1</span>
                    <div>
                      <span className="block text-[#3E3028] font-medium mb-1.5 uppercase tracking-[0.1em] text-[0.7rem]">Assessment</span>
                      Clinic-based evaluation to identify severity and underlying causes of the condition.
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#A49688] text-[#F9F6F0] flex items-center justify-center text-[0.65rem] font-bold mt-0.5">2</span>
                    <div>
                      <span className="block text-[#3E3028] font-medium mb-1.5 uppercase tracking-[0.1em] text-[0.7rem]">Possible Options</span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {journey.options.map(opt => (
                          <span key={opt} className="inline-block bg-[#F9F6F0] border border-[#D5CCBF]/60 px-2 py-1 rounded-sm text-[0.7rem] uppercase tracking-wide font-medium text-[#A49688]">
                            {opt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#A49688] text-[#F9F6F0] flex items-center justify-center text-[0.65rem] font-bold mt-0.5">3</span>
                    <div>
                      <span className="block text-[#3E3028] font-medium mb-1.5 uppercase tracking-[0.1em] text-[0.7rem]">Personalised Plan</span>
                      Your doctor formulates a precise, medically responsible plan. Suitability and results vary by individual.
                    </div>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEFORE YOUR CONSULTATION FAQ */}
      <section className="bg-[#EDE5D8] py-16 md:py-24 border-t border-[#D5CCBF]/30">
        <div className="mx-auto max-w-[900px] px-6 md:px-12">
          <Reveal className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-[#3E3028] mb-4">Before Your Consultation</h2>
            <p className="font-sans text-[#66574D] max-w-2xl mx-auto leading-relaxed">
              We want you to feel fully informed and comfortable. Here are some commonly asked questions about what happens before and during your first visit.
            </p>
          </Reveal>
          <div className="flex flex-col">
            {beforeConsultationFaqs.map((faq, i) => (
              <Reveal key={i} delay={i * 50}>
                <FAQAccordion question={faq.question} answer={faq.answer} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CONSULTATION CTA */}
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
            <Link
              to="/contact"
              className="w-full sm:w-auto flex items-center justify-center bg-[#F9F6F0] text-[#3E3028] px-8 py-3.5 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-white hover:-translate-y-[2px] shadow-sm"
            >
              Book Consultation
            </Link>
            <a
              href="https://wa.me/919112241419"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex items-center justify-center bg-transparent border border-[#D5CCBF]/40 text-[#F9F6F0] px-8 py-3.5 text-[0.7rem] uppercase tracking-[0.15em] font-medium transition-all hover:bg-white/10 hover:-translate-y-[2px]"
            >
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
