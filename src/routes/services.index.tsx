import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle, Plus, Search, X, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "../components/motion";
import { CtaBand, Eyebrow, PageHero, WA, btnGhostLight, btnLight, h2Class } from "../components/site";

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
        <div className="absolute z-50 top-[calc(100%+4px)] left-0 w-full min-w-[200px] bg-white border border-[#d8cec0] shadow-lg rounded-2xl py-1.5 flex flex-col max-h-[300px] overflow-auto">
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

const categoryAliases: Record<string, string> = { skin: "SKIN TREATMENTS", facials: "SKIN TREATMENTS", hair: "HAIR & SCALP" };
const unslugify = (slug: string) => {
  const found = categories.find(c => slugify(c) === slug.toLowerCase());
  return found || categoryAliases[slug.toLowerCase()] || "ALL";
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

function FAQAccordion({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`border-b border-[#D5CCBF]/70 transition-colors duration-500 ${isOpen ? "bg-[#F9F6F0]" : ""}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full py-6 px-2 md:px-6 flex items-center gap-5 text-left group"
      >
        <span className="text-[0.7rem] tracking-[0.2em] text-[#A49688] shrink-0">{String(index + 1).padStart(2, "0")}</span>
        <span className="flex-1 font-serif text-[1.1rem] md:text-[1.25rem] text-[#3E3028] group-hover:text-[#8A6E58] transition-colors">{question}</span>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 bg-[#3E3028] border-[#3E3028] text-[#F9F6F0]" : "border-[#D5CCBF] text-[#A49688] group-hover:border-[#3E3028]"}`}>
          <Plus className="w-4 h-4" />
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <p className="overflow-hidden text-[#66574D] leading-[1.8] px-2 md:pl-[4.25rem] md:pr-16">
          <span className="block pb-7">{answer}</span>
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
      navigate({ search: {}, resetScroll: false });
    } else {
      navigate({ search: { category: slugify(newCategory) }, resetScroll: false });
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
      <PageHero
        image="/images/services/service-hero.png"
        eyebrow="Our Services"
        title="Services"
        subtitle="Explore our skin, hair and facial care services, designed around your individual concerns and needs."
      />

      {/* 2 & 3. PREMIUM SERVICE FILTER */}
      <section className="py-3 md:py-4 sticky top-[76px] [html[data-header=hidden]_&]:top-0 transition-[top] duration-500 z-30 bg-[linear-gradient(to_bottom,#F3ECE3_78%,rgba(243,236,227,0))] pb-6 md:pb-8">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 flex flex-col gap-4">

          {/* Premium Filter Toolbar */}
          <div className="glass bg-white/75 rounded-2xl overflow-visible shadow-[0_12px_40px_rgba(62,48,40,0.1)] focus-within:border-[#3E3028] focus-within:shadow-[0_8px_24px_rgba(62,48,40,0.1)] flex flex-col md:flex-row items-stretch md:items-center justify-between min-h-[56px] relative z-20 transition-all">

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
                  className="border-b md:border-b-0 border-[#d8cec0] md:hidden"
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

          {/* Category pills (desktop) */}
          <div className="hidden md:flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => handleSetFilter(c)}
                aria-pressed={filter === c}
                className={`rounded-full px-4 py-2 text-[0.85rem] font-medium border transition-all duration-300 ${filter === c ? "bg-[#3E3028] border-[#3E3028] text-[#F9F6F0] shadow-[0_6px_16px_rgba(62,48,40,0.2)]" : "border-[#D5CCBF] text-[#66574D] hover:border-[#3E3028] hover:text-[#3E3028]"}`}
              >
                {c === "ALL" ? "All Services" : c}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 4. SERVICE DIRECTORY */}
      <section className=" py-16 md:py-24 min-h-[50vh]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">

          <div className="flex items-center justify-between mb-8 md:mb-10">
            <h2 className="text-[0.7rem] uppercase tracking-[0.15em] text-[#A49688] font-medium">
              Showing {filteredTreatments.length} {filteredTreatments.length === 1 ? 'treatment' : 'treatments'}
            </h2>
          </div>

          {filteredTreatments.length === 0 ? (
            <div className="text-center py-24 md:py-32 flex flex-col items-center justify-center bg-[#F9F6F0] border border-[#d8cec0] rounded-2xl shadow-sm">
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
                          <span key={c} className="rounded-full text-[0.62rem] uppercase tracking-[0.1em] text-[#8A6E58] bg-[#F3EEE6] px-2.5 py-1 font-medium">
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
                      className="group flex flex-col glass bg-white/70 p-2.5 rounded-[1.25rem] overflow-hidden transition-all duration-500 shadow-[0_2px_8px_rgba(62,48,40,0.04)] hover:-translate-y-3 hover:bg-white hover:shadow-[0_40px_70px_-24px_rgba(62,48,40,0.35),0_12px_24px_-12px_rgba(62,48,40,0.15)] h-full"
                    >
                      <div className="relative aspect-[4/3] bg-[#E8E1D7] overflow-hidden rounded-[1rem]">
                        <span className="absolute top-4 left-4 z-10 rounded-full bg-[#F9F6F0]/90 backdrop-blur px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-[#3E3028]">{t.category}</span>
                        <span className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F9F6F0]/90 text-[#3E3028] opacity-0 -translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"><ArrowUpRight className="w-4 h-4" /></span>
                        {treatmentImages[slugify(t.name)] ? (
                          <img
                            src={treatmentImages[slugify(t.name)]}
                            alt={t.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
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
      <section className=" py-16 md:py-24 border-t border-[#D5CCBF]/30">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="text-center mb-12 md:mb-16">
            <Reveal><Eyebrow center>Concern Guide</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className={`${h2Class} mb-6`}>Find the Right Care for Your <em>Concern</em></h2>
              <p className="text-[1.05rem] text-[#66574D] max-w-2xl mx-auto leading-[1.7]">
                Every skin and hair journey is unique. We approach each concern methodically—starting with an evaluation, exploring suitable options, and concluding with a customized plan.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
            {concernJourneys.map((journey, i) => (
              <Reveal key={i} delay={(i % 2) * 100} className="glass bg-white/55 rounded-[1rem] p-6 md:p-8 flex flex-col h-full transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_rgba(62,48,40,0.1)]">
                <h3 className="font-serif text-xl md:text-2xl text-[#3E3028] mb-6 border-b border-[#D5CCBF] pb-4">
                  {journey.concern}
                </h3>

                <div className="flex flex-col gap-6 flex-grow font-sans text-[0.9rem] text-[#66574D]">

                  <div className="flex items-start gap-4">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#3E3028] text-[#F9F6F0] flex items-center justify-center text-[0.65rem] font-bold mt-0.5">1</span>
                    <div>
                      <span className="block text-[#3E3028] font-medium mb-1.5 uppercase tracking-[0.1em] text-[0.7rem]">Assessment</span>
                      Clinic-based evaluation to identify severity and underlying causes of the condition.
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#3E3028] text-[#F9F6F0] flex items-center justify-center text-[0.65rem] font-bold mt-0.5">2</span>
                    <div>
                      <span className="block text-[#3E3028] font-medium mb-1.5 uppercase tracking-[0.1em] text-[0.7rem]">Possible Options</span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {journey.options.map(opt => (
                          <span key={opt} className="inline-block bg-white/80 border border-[#D5CCBF]/60 px-2.5 py-1 rounded-full text-[0.7rem] uppercase tracking-wide font-medium text-[#A49688]">
                            {opt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-[#3E3028] text-[#F9F6F0] flex items-center justify-center text-[0.65rem] font-bold mt-0.5">3</span>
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
      <section className=" py-16 md:py-24 border-t border-[#D5CCBF]/30">
        <div className="mx-auto max-w-[900px] px-6 md:px-12">
          <Reveal className="text-center mb-14">
            <Eyebrow center>FAQ</Eyebrow>
            <h2 className={`${h2Class} mb-6`}>Before Your <em>Consultation</em></h2>
            <p className="text-[1.05rem] text-[#66574D] max-w-2xl mx-auto leading-[1.7]">
              We want you to feel fully informed and comfortable. Here are some commonly asked questions about what happens before and during your first visit.
            </p>
          </Reveal>
          <div className="flex flex-col border-t border-[#D5CCBF]/70">
            {beforeConsultationFaqs.map((faq, i) => (
              <Reveal key={i} delay={i * 50}>
                <FAQAccordion question={faq.question} answer={faq.answer} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="Not sure where to start?" title="Let's Discuss" accent="Your Concerns" text="Book a consultation to discuss your skin, hair or facial care needs.">
        <Link to="/contact" hash="consultation-form" className={`${btnLight} w-full sm:w-auto`}>Book Consultation <ArrowUpRight className="w-4 h-4" /></Link>
        <a href={WA} target="_blank" rel="noopener noreferrer" className={`${btnGhostLight} w-full sm:w-auto`}><MessageCircle className="w-4 h-4" /> WhatsApp Us</a>
      </CtaBand>
    </>
  );
}
