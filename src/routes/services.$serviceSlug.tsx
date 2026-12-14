import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ChevronDown, Clock, Calendar, Activity } from "lucide-react";

export const Route = createFileRoute("/services/$serviceSlug")({
  component: TreatmentDetailTemplate,
});

// Reusable Reveal for scroll animations matching SkinnĆ design system
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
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
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 700ms ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// FAQ Accordion Component matching aesthetic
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

// Reusable Template Data Interface following the 13 required sections
interface TreatmentData {
  name: string;
  whatItIs: string;
  concerns: string[];
  suitableFor: string;
  medicalConsultation: string;
  benefits: string[];
  duration: string;
  sessions: string;
  downtime: string;
  aftercare: string[];
  precautions: string[];
  faqs: { question: string; answer: string }[];
}

// Template Placeholder Data (No treatment-specific medical claims written yet)
const mockData: TreatmentData = {
  name: "[Treatment Name Template]",
  whatItIs: "[Placeholder: A comprehensive overview explaining what the treatment entails, its scientific foundation, and how it addresses overall skin, hair, or clinical needs.]",
  concerns: ["[Concern / Condition 1]", "[Concern / Condition 2]", "[Concern / Condition 3]"],
  suitableFor: "[Placeholder: Detail the criteria for ideal candidates, skin/hair types, or specific physical considerations for this service.]",
  medicalConsultation: "[Placeholder: Detail situations, pre-existing conditions, or diagnostic signs where an expert doctor's evaluation is required beforehand.]",
  benefits: [
    "[Potential Benefit 1: E.g., Enhanced texture]",
    "[Potential Benefit 2: E.g., Deep cellular renewal]",
    "[Potential Benefit 3: E.g., Long-lasting balance]",
    "[Potential Benefit 4: E.g., Visible radiance]"
  ],
  duration: "[e.g., 45-60 Mins]",
  sessions: "[e.g., 3-5 Sessions Recommended]",
  downtime: "[e.g., Minimal / Zero Downtime]",
  aftercare: [
    "[Placeholder Aftercare Step 1: Specific instructions for post-care protection.]",
    "[Placeholder Aftercare Step 2: Product usage and sun protection guidance.]"
  ],
  precautions: [
    "[Placeholder Precaution 1: Conditions or ingredients to avoid prior to session.]",
    "[Placeholder Precaution 2: General safety warnings or medical disclosures.]"
  ],
  faqs: [
    { question: "[Frequently Asked Question 1 Placeholder?]", answer: "[Answer text addressing common queries about the procedure, comfort, or preparation.]" },
    { question: "[Frequently Asked Question 2 Placeholder?]", answer: "[Answer text addressing maintenance, results timeline, or post-care expectations.]" },
    { question: "[Frequently Asked Question 3 Placeholder?]", answer: "[Answer text addressing suitability or combinations with other treatments.]" }
  ]
};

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

const genericTBCD = {
  whatItIs: "To be confirmed during consultation",
  concerns: ["To be confirmed during consultation"],
  suitableFor: "To be confirmed during consultation",
  medicalConsultation: "To be confirmed during consultation",
  benefits: ["To be confirmed during consultation"],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: ["To be confirmed during consultation"],
  precautions: ["To be confirmed during consultation"],
  faqs: [
    { question: "To be confirmed during consultation?", answer: "To be confirmed during consultation" }
  ]
};

const chemicalPeelsData: TreatmentData = {
  name: "Chemical Peels",
  whatItIs: "A chemical peel is a clinical skin-resurfacing procedure that uses specifically formulated solutions to gently exfoliate the uppermost layers of the skin. This process helps remove dead skin cells and encourages cellular turnover, aiming to reveal a smoother, fresher, and more refined complexion.",
  concerns: ["Acne", "Acne Marks", "Pigmentation", "Dull Skin", "Uneven Skin Tone", "Uneven Skin Texture"],
  suitableFor: "Chemical peels can be suitable for individuals looking to address uneven texture, mild pigmentation, or dullness. Various types and strengths of peels are available, and the best option depends entirely on your specific skin type and goals.",
  medicalConsultation: "A medical consultation is essential to evaluate your skin barrier, review your medical history, and determine if a peel is safe for you. It is particularly important if you have sensitive skin, active skin infections, or are using certain topical medications.",
  benefits: [
    "May help refine overall skin texture and tone",
    "Assists in clearing superficial congestion and dead skin",
    "Can help reduce the visible appearance of mild acne marks",
    "Aims to promote a brighter, healthier-looking complexion"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Apply broad-spectrum sunscreen daily and avoid direct sun exposure.",
    "Use a gentle cleanser and a deeply hydrating skin barrier repair cream.",
    "Avoid picking, scratching, or physically rubbing any flaking skin.",
    "Pause the use of active ingredients (like retinol or exfoliating acids) as advised by your doctor."
  ],
  precautions: [
    "Inform your doctor of any medications, allergies, or recent skin treatments.",
    "Avoid strong sun exposure, tanning beds, or laser treatments before the procedure.",
    "This treatment may not be suitable during pregnancy, breastfeeding, or active skin infections."
  ],
  faqs: [
    {
      question: "Are chemical peels painful?",
      answer: "Most patients report only a mild tingling or warm sensation during the application. Discomfort is generally minimal, but this can vary depending on the depth and formulation of the peel used."
    },
    {
      question: "When will I see results?",
      answer: "Initial improvements in skin brightness are often noticed after the skin finishes its short peeling or flaking phase, which typically takes a few days. For more complex concerns, multiple sessions are usually required."
    },
    {
      question: "Can I wear makeup after a peel?",
      answer: "We usually recommend avoiding makeup for at least 24 to 48 hours to allow your skin to breathe and recover safely. Precise post-care instructions are provided after your session."
    }
  ]
};

const acneActiveAcneData: TreatmentData = {
  name: "Acne / Active Acne",
  whatItIs: "Acne management involves a dedicated clinical approach to addressing active breakouts, reducing underlying inflammation, and supporting the skin's barrier. The journey begins with a thorough assessment to determine the root cause, followed by an individualised plan. Where clinically appropriate, this may include possible acne-focused peel, facial protocols, or IPL therapies.",
  concerns: ["Acne / Active Acne"],
  suitableFor: "This approach may be suitable for individuals experiencing recurring breakouts, congested pores, or inflammatory acne. All treatments are carefully customized based on the severity of the condition and your unique skin profile.",
  medicalConsultation: "A medical consultation is a crucial first step. A doctor will evaluate your skin, review potential hormonal or lifestyle triggers, and confirm which clinical interventions are appropriate for you.",
  benefits: [
    "Aims to reduce active breakouts and persistent inflammation",
    "May help regulate excess oil production and clear congestion",
    "Assists in preventing the formation of future blemishes",
    "Can support the journey toward a more balanced, clarified complexion"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Follow the personalized skincare regimen prescribed by your doctor.",
    "Use a gentle, non-comedogenic cleanser and avoid physically scrubbing active breakouts.",
    "Apply a broad-spectrum, oil-free sunscreen daily to protect the skin barrier.",
    "Avoid picking or popping blemishes to minimize the risk of scarring."
  ],
  precautions: [
    "Inform your doctor of any oral or topical acne medications you are currently using.",
    "Avoid harsh at-home exfoliants or unfamiliar active ingredients without medical guidance.",
    "Be prepared to disclose your full medical history, including any hormonal conditions."
  ],
  faqs: [
    {
      question: "What treatments might be included in my plan?",
      answer: "Following your assessment, your customized plan may utilize possible acne-focused peel, facial protocols, or IPL—depending entirely on what is clinically appropriate for your specific skin condition."
    },
    {
      question: "How long does it take to see an improvement?",
      answer: "Acne management requires time and consistency. While some inflammation may subside early on, significant clearing generally requires following your individualised plan closely over several weeks or months."
    },
    {
      question: "Will my breakouts get worse before they get better?",
      answer: "It is possible for some patients to experience a temporary phase where underlying congestion is brought to the surface. Your doctor will guide you on what to expect during your specific treatment journey."
    }
  ]
};

const acneMarksData: TreatmentData = {
  name: "Acne Marks",
  whatItIs: "Acne marks—such as post-inflammatory hyperpigmentation or erythema—are the lingering dark or red spots left behind after active breakouts subside. The journey to addressing them begins with an in-depth clinical assessment to evaluate skin health. From there, your doctor develops an individualised plan which may include a possible peel, brightening-focused treatments, or IPL where clinically appropriate.",
  concerns: ["Acne Marks"],
  suitableFor: "This approach may be suitable for individuals looking to fade lingering, flat discoloration remaining from previous acne. The therapies are tailored based on your individual skin tone, skin type, and the severity of the marks.",
  medicalConsultation: "A medical consultation is the foundational step. A doctor will closely examine your skin to ensure that issues like active inflammation are under control and confirm whether specific interventions—like peels or brightening-focused treatments—are safe and appropriate for your profile.",
  benefits: [
    "Aims to safely fade lingering post-acne discoloration",
    "May help encourage a more even and unified skin tone",
    "Assists in gently turning over superficial layers of the skin",
    "Can support overall skin clarity and natural radiance"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Avoid unprotected sun exposure, which can significantly darken existing marks.",
    "Apply a high-quality, broad-spectrum sunscreen every single day.",
    "Follow the gentle hydration and cleansing routine recommended by your doctor.",
    "Refrain from utilizing harsh at-home exfoliants while undergoing treatment."
  ],
  precautions: [
    "Disclose your complete skincare routine, particularly any use of retinoids or active fading creams.",
    "Inform your doctor of any tendency to develop hyperpigmentation easily.",
    "Avoid tanning beds or prolonged sun exposure in the weeks leading up to your sessions."
  ],
  faqs: [
    {
      question: "What specific treatments could be recommended?",
      answer: "Following your assessment, your doctor will outline an individualised plan. Depending on what is clinically appropriate for your skin, this may involve a possible peel, brightening-focused treatments, or IPL to gently target the pigmentation."
    },
    {
      question: "Are acne marks the same as acne scars?",
      answer: "No. Acne marks are flat and involve color changes (such as red, brown, or dark spots), while true acne scars involve physical changes to the skin's texture, leading to depressions or raised areas."
    },
    {
      question: "Will my marks disappear completely?",
      answer: "A personalized treatment protocol can significantly speed up the fading process and drastically reduce visibility. However, individual results vary, and maintaining daily sun protection is crucial to prevent further darkening."
    }
  ]
};

const acneScarsData: TreatmentData = {
  name: "Acne Scars",
  whatItIs: "Acne scars are true textural changes, such as depressions or raised bumps, left on the skin's surface after severe or deeply inflamed breakouts layer heal. The management journey begins with an expert clinical assessment of your specific scar type. Because every profile is unique, the recommended options depend heavily on the scar type, depth, and overall skin condition—allowing your doctor to formulate a closely individualised plan.",
  concerns: ["Acne Scars"],
  suitableFor: "This clinical approach may be suitable for those with visible textural irregularities—such as rolling scars, boxcar scars, or ice-pick scars. Since no single treatment resolves all scar profiles, suitability for specific procedures is determined strictly through evaluation.",
  medicalConsultation: "A detailed medical consultation is mandatory for addressing acne scarring. A doctor will assess your skin’s texture and active health to determine which protocols are safe and potentially effective, ensuring any active breakouts are adequately managed first.",
  benefits: [
    "Aims to gradually smooth uneven skin surface texture",
    "May help stimulate natural collagen production",
    "Assists over time in reducing the depth and visibility of true scarring",
    "Can support overall improvements in skin resilience"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Commit to the prescribed post-procedure protocols, which frequently include intensive hydration.",
    "Avoid direct sun exposure entirely and adopt rigorous daily sunscreen usage.",
    "Forego harsh scrubs, active exfoliating acids, or retinoids until the skin barrier has fully healed.",
    "Attend all recommended follow-up appointments to monitor tissue healing."
  ],
  precautions: [
    "Inform your doctor of your complete medical history, including any susceptibility to keloid or hypertrophic scarring.",
    "Be aware that active acne is usually medically prioritized and must be cleared before intensive scar revision treatments can begin.",
    "Understand that clinical scar management is a progressive process; significant improvements take time."
  ],
  faqs: [
    {
      question: "What treatments might be grouped into my individualised plan?",
      answer: "Following the assessment of your scar type, options might include professional peels, targeted medical microneedling, or energy-based modalities. The exact combination depends strictly on what your skin condition and scar depth can safely support."
    },
    {
      question: "Can textural acne scars be erased completely?",
      answer: "While carefully planned clinical treatments can significantly improve the visibility, blend, and textural depth of scars, 100% erasure is rarely guaranteed. The goal is to achieve the best possible degree of smoothness safely."
    },
    {
      question: "Does my current skin condition matter before starting?",
      answer: "Yes, entirely. If you have active breakouts or inflammatory acne overlapping with your scars, resolving the active acne is almost always the medical priority before focusing on textural revision."
    }
  ]
};

const pigmentationData: TreatmentData = {
  name: "Pigmentation",
  whatItIs: "Pigmentation concerns—such as sun damage, melasma, or post-inflammatory hyperpigmentation—occur when excess melanin forms localized deposits in the skin. Addressing these complex concerns begins with an in-depth clinical assessment. Based on this evaluation, your doctor will design an individualised plan. Depending on what is clinically appropriate, this journey may include possible brightening treatments, chemical peels, or IPL therapies.",
  concerns: ["Pigmentation"],
  suitableFor: "This approach may be suitable for individuals looking to manage uneven skin tone, stubborn dark spots, or diffuse discoloration. Because pigmentation occurs at various depths within the skin, suitability for specific interventions relies heavily on a thorough clinical evaluation of your unique skin profile.",
  medicalConsultation: "A formal medical consultation is a necessary first step. Because certain types of pigmentation (like melasma) can worsen with incorrect clinical interventions, a doctor must evaluate your condition to ensure that procedures like IPL, targeted peels, or brightening protocols are safe and appropriate for you.",
  benefits: [
    "Aims to safely lighten focal areas of hyperpigmentation",
    "May help encourage a visually brighter and more unified skin tone",
    "Assists in gently turning over melanin-rich superficial skin layers",
    "Can support long-term improvements in skin radiance"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Commit to strict daily usage of broad-spectrum sunscreen and physical sun protection.",
    "Avoid unprotected sun exposure completely, as UV rays aggressively trigger melanin production.",
    "Avoid physical scrubs or aggressive brushing that can irritate the skin barrier.",
    "Follow the specific hydration and gentle brightening topical regimen prescribed by your clinic."
  ],
  precautions: [
    "Inform your doctor of all current topical skincare, particularly acids, retinoids, or bleaching agents.",
    "Disclose your complete medical history, including any hormonal therapies, medications, or active conditions.",
    "Avoid active sunbathing, tanning beds, or aggressive at-home treatments leading up to any procedures."
  ],
  faqs: [
    {
      question: "What specific treatments could be part of my individualised plan?",
      answer: "Following a detailed assessment, your plan will be customized based on what is medically appropriate. Safely targeting your pigmentation may involve a combination of possible brightening treatments, chemical peels, or targeted IPL therapies."
    },
    {
      question: "Can deep pigmentation or melasma be completely cured?",
      answer: "While clinical management can significantly fade dark spots and dramatically improve overall skin tone, some deeper or hormonally driven forms of pigmentation (like melasma) are chronic and require ongoing management and maintenance rather than a one-time absolute cure."
    },
    {
      question: "Why is a formal assessment so important before treatment?",
      answer: "Different types of pigmentation react very differently to clinical interventions. For example, treating hormonally induced pigmentation with an overly aggressive light setting may actually darken it. A precise clinical assessment ensures the safest methodology for your skin type."
    }
  ]
};

const dullSkinData: TreatmentData = {
  name: "Dull Skin",
  whatItIs: "Dull skin often results from a buildup of dead skin cells, dehydration, or environmental stressors, leaving the complexion looking tired or lackluster. The clinical journey to restoring radiance involves evaluating your skin and considering a structured progression of options. Depending on what is clinically appropriate, your individualised plan may explore a brightening treatment, Hydrafacial, OxyGeneo, chemical peel, or another suitable protocol tailored to your unique needs.",
  concerns: ["Dull Skin"],
  suitableFor: "This approach may be suitable for individuals experiencing a lack of natural radiance, minor textural roughness, or seasonal skin dehydration. Since the triggers for dullness vary greatly, treatments are tailored based strictly on your specific skin type and tolerance.",
  medicalConsultation: "A clinical consultation helps determine the underlying causes of your dullness—whether it be profound dehydration, lifestyle factors, or disrupted exfoliation. A doctor or specialist will evaluate your skin barrier to ensure the chosen therapies are safe and potentially effective for you.",
  benefits: [
    "Aims to safely lift away dead and congested surface cells",
    "May help encourage deep cellular hydration and nourishment",
    "Assists in gently renewing the skin for a refreshed look",
    "Can support overall, long-term improvements in skin radiance"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Commit to strict daily usage of a broad-spectrum sunscreen.",
    "Follow the specific hydration routines recommended by your doctor to maintain the newly revealed moisture.",
    "Avoid harsh physical scrubs that can irritate the freshly exfoliated skin barrier.",
    "Refrain from using strong at-home acids or exfoliants immediately following specialized clinic treatments."
  ],
  precautions: [
    "Inform your clinic of all current topical skincare, particularly prescription retinoids or concentrated acids.",
    "Disclose your complete medical history, including any current inflammatory skin conditions like eczema or rosacea.",
    "Avoid active sunbathing or tanning beds leading up to any clinical procedures."
  ],
  faqs: [
    {
      question: "What specific therapies could be included in my plan?",
      answer: "Depending on your skin's condition, your individualised journey might include a dedicated brightening treatment, a Hydrafacial, an OxyGeneo session, a chemical peel, or another suitable protocol directed by your specialist."
    },
    {
      question: "Will one treatment resolve my dull skin forever?",
      answer: "While many patients notice an immediate visible radiance after a clinical facial or peel, maintaining that glow requires consistent home care and occasionally scheduled maintenance sessions. Results vary across individuals."
    },
    {
      question: "Why are there different options like Hydrafacial or Peels?",
      answer: "Dullness can stem from clogged pores, severe dehydration, or cellular buildup. A Hydrafacial focuses heavily on clearing and hydrating, while a peel actively accelerates cell turnover. We customize the progression to specifically target your skin's exact root issue safely."
    }
  ]
};

const unevenSkinToneData: TreatmentData = {
  name: "Uneven Skin Tone",
  whatItIs: "Uneven skin tone typically presents as blotchiness, superficial sun damage, or patchy areas of varying color, stemming from the uneven distribution of melanin. Resolving this issue safely begins with an expert clinical assessment. Through this foundational evaluation, your doctor builds an individualised plan. Where clinically appropriate, this journey may involve targeted brightening treatments, tailored chemical peels, or selected light-based therapies.",
  concerns: ["Uneven Skin Tone"],
  suitableFor: "This clinical management approach may be suitable for people dealing with lingering redness, mild sun damage, or a generally unbalanced complexion. Since individual melanin responses differ widely, treatments are thoroughly customized based on your specific skin type to ensure maximum safety.",
  medicalConsultation: "A detailed medical consultation is crucial. By examining your skin barrier and the core drivers of your uneven tone, your doctor will determine whether particular peels or light-based treatments are safe for your profile, especially if you possess sensitive or reactive skin.",
  benefits: [
    "Aims to gently unify the overall complexion",
    "May help fade superficial patchy and blotchy areas",
    "Assists in clearing dull, unevenly pigmented surface layers",
    "Can support a more balanced, luminous appearance"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Rigorous, daily application of broad-spectrum sunscreen is absolutely essential to protect your progress.",
    "Limit direct sun exposure profoundly and utilize physical protection (like hats) when outdoors.",
    "Follow the specific, deeply hydrating post-care routine prescribed by your clinic.",
    "Avoid harsh physical scrubs or at-home acidic exfoliants until officially cleared by your doctor."
  ],
  precautions: [
    "Disclose all topical ingredients you currently use, particularly retinoids, acids, or strong lightening agents.",
    "Avoid active sun exposure, tanning regimens, or sunbeds for the weeks leading up to appointments.",
    "Inform your doctor immediately if you have any history of melasma or easily triggered pigmentation."
  ],
  faqs: [
    {
      question: "What specific therapies might be recommended?",
      answer: "Depending upon your initial assessment, your doctor may suggest a clinical brightening treatment, a precise chemical peel, or a selected light-based treatment—relying entirely on what is most appropriate for safely balancing your tone."
    },
    {
      question: "How long does it take to notice an improvement?",
      answer: "Unifying the skin tone is a gradual, deliberate process. While some surface brightness improves soon after a mild peel, deeper or more resistant patchiness typically requires consistent adherence to an individualised plan over multiple sessions."
    },
    {
      question: "Will the results be permanent?",
      answer: "The skin naturally continues to react to environmental stressors and UV exposure. While clinical treatments can significantly harmonize your complexion, maintaining your results requires a long-term commitment to diligent sun protection and proper home care."
    }
  ]
};

const unevenSkinTextureData: TreatmentData = {
  name: "Uneven Skin Texture",
  whatItIs: "Uneven skin texture typically manifests as rough patches, enlarged pores, superficial bumps, or a generally coarse surface feel—frequently resulting from the buildup of dead skin cells, environmental damage, or past acne. Addressing this requires a professional approach starting with a thorough clinical assessment. Based on this fundamental evaluation, your doctor maps out an individualised plan. Where clinically appropriate, this journey may involve a targeted chemical peel, selected facial treatments, or other medically suitable options.",
  concerns: ["Uneven Skin Texture"],
  suitableFor: "This clinical management approach may be suitable for individuals experiencing a lack of surface smoothness, persistent dull and rough patches, or visibly prominent pores. Because texture irregularities vary significantly in their depth and specific cause, treatments are strictly customized to respect your individual skin type and baseline tolerance.",
  medicalConsultation: "A formal medical consultation is highly recommended to identify the specific root causes of your textural issues. Your doctor will evaluate your skin barrier and comprehensive medical history to confirm which precise interventions—whether peels, active facials, or otherwise—are realistically safe and potentially effective for you.",
  benefits: [
    "Aims to safely exfoliate and lift away rough, deeply built-up surface cells",
    "May help visually refine the appearance of enlarged pores",
    "Assists in clearing superficial congestion that contributes to coarseness",
    "Can support a progressively smoother, softer, and more even complexion"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Maintain strict, daily application of broad-spectrum sunscreen to protect vulnerable, newly renewed skin.",
    "Follow the specifically hydrating and repairing post-care regimen designated by your doctor.",
    "Completely avoid harsh physical scrubs, facial brushes, or at-home acidic exfoliants until officially cleared.",
    "Allow your skin adequate time to naturally shed any potential flakiness without picking or rubbing."
  ],
  precautions: [
    "Inform your doctor of all topical ingredients you currently use, especially daily retinoids or active accelerating acids.",
    "Disclose your complete medical history, including any susceptibility to active eczema, rosacea, or severely dry skin.",
    "Avoid active sun exposure, tanning beds, or aggressive home treatments in the weeks leading up to your appointments."
  ],
  faqs: [
    {
      question: "What specific therapies might be part of my individualised plan?",
      answer: "Following a close assessment, your customized plan might recommend an appropriate chemical peel, targeted selected facial treatments, or other clinically appropriate options—decided entirely by what is demonstrably safest for resolving your unique texture concerns."
    },
    {
      question: "How quickly will my skin become smooth?",
      answer: "Refining skin texture is fundamentally a progressive, biological process. While surface smoothness can occasionally improve rapidly following a gentle peel or clinical facial, deeper roughness or persistent pore congestion typically requires committed adherence to a structured plan over several sessions."
    },
    {
      question: "Will my pores shrink or disappear entirely?",
      answer: "True physical pore size is largely established by genetics and structural age; they cannot physically shrink or erase completely. However, targeted clinical treatments can deeply clear out impactions and safely encourage surrounding collagen, significantly improving their refined visual appearance."
    }
  ]
};

const brighteningTreatmentsData: TreatmentData = {
  name: "Brightening Treatments",
  whatItIs: "Brightening treatments encompass a range of distinct clinical protocols focused on reviving the skin’s natural luminosity and addressing superficial discoloration. The clinical journey starts with a thorough assessment of your skin's condition. Following this foundational evaluation, your doctor will discuss various brightening-focused treatment options, ultimately developing an individualised plan tailored to safely restore clarity and vitality to your complexion.",
  concerns: ["Dull Skin", "Uneven Skin Tone"],
  suitableFor: "These treatments may be suitable for individuals experiencing a lackluster complexion, seasonal dehydration causing noticeable dullness, or mild uneven skin tone. Since underlying causes vary greatly, protocols are precisely customized based on your skin type and baseline sensitivity.",
  medicalConsultation: "A proper medical consultation is legally and clinically required to identify the distinct triggers of your dull or uneven skin. Your practitioner will examine your skin barrier health to confirm which specific brightening-focused options are both safely tolerable and potentially effective for you.",
  benefits: [
    "Aims to safely rejuvenate and illuminate a tired complexion",
    "May help encourage a gentler, more unified skin tone overall",
    "Assists in gently lifting dull, congested superficial cells",
    "Can support optimal hydration and a naturally glowing finish"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Make broad-spectrum sunscreen a strict daily habit to protect the newly brightened skin layers.",
    "Follow the personalized, hydrating post-care routine your doctor recommends.",
    "Avoid harsh physical scrubs or strong at-home acids during the initial recovery phase.",
    "Keep the skin deeply moisturized to support the barrier and maintain your luminous results."
  ],
  precautions: [
    "Disclose all topical skincare you use day-to-day, specifically retinoids or concentrated Vitamin C.",
    "Refrain from utilizing tanning beds or extensive sunbathing prior to any clinical procedures.",
    "Inform your clinic of any history of sensitive skin disorders, such as active eczema or rosacea."
  ],
  faqs: [
    {
      question: "What therapies might be included in my plan?",
      answer: "Following your underlying assessment, your plan could incorporate a carefully selected variety of brightening-focused treatment options, decided entirely by what is clinically most appropriate and safest for your unique skin."
    },
    {
      question: "How quickly will my skin look brighter?",
      answer: "Progressive results are common. While many patients experience an immediate refreshing glow right after a single session, treating established uneven skin tone accurately requires adhering to an individualised plan over multiple visits."
    },
    {
      question: "Can I use my regular brightening serums right after?",
      answer: "It is strictly recommended to pause active ingredients—like strong Vitamin C or exfoliating acids—for a few days post-treatment. Your doctor will explicitly guide you on when it is safe to resume your routine."
    }
  ]
};

const hydrafacialData: TreatmentData = {
  name: "Hydrafacial",
  whatItIs: "Hydrafacial is a multi-step clinical protocol designed to deeply cleanse, gently extract impurities, and intensely hydrate the skin. The journey begins with a thorough assessment of your skin's health. From there, your doctor will discuss suitable treatment options, formulating an individualised plan tailored to safely restore a clear, deeply nourished complexion.",
  concerns: ["Dull Skin", "Uneven Skin Texture"],
  suitableFor: "This clinical facial may be suitable for individuals noticing persistent dullness, superficial congestion, or uneven skin texture. Because of its gentle, non-invasive nature, it can be customized to accommodate various skin types and baseline sensitivities.",
  medicalConsultation: "A medical consultation is a crucial first step. While Hydrafacial is generally well-tolerated, a practitioner must evaluate your skin to ensure that active breakouts or underlying inflammatory conditions are properly managed before proceeding with any advanced facial protocols.",
  benefits: [
    "Aims to safely lift away dead skin cells and surface debris",
    "May help visually refine and smooth uneven skin texture",
    "Assists in clearing superficial congestion from the pores",
    "Can support deep hydration and a natural, healthy-looking glow"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Apply a broad-spectrum sunscreen daily to protect your newly refreshed skin.",
    "Follow a gentle, hydrating skincare routine recommended by your doctor.",
    "Avoid using harsh physical scrubs or active at-home acids for several days.",
    "Stay well-hydrated and avoid excessive heat exposure immediately after treatment."
  ],
  precautions: [
    "Inform your clinic of any prescription topical treatments, notably potent retinoids.",
    "Disclose any history of severe skin sensitivities, active rashes, or rosacea flare-ups.",
    "Suspend the use of active exfoliating products leading up to your session as directed by your doctor."
  ],
  faqs: [
    { question: "What treatments might be grouped into my individualised plan?", answer: "Following your assessment, your customized plan might include a Hydrafacial alongside other suitable treatment options, seamlessly addressing your exact texture and hydration needs." },
    { question: "Will the procedure feel uncomfortable?", answer: "Hydrafacial is designed to be a gentle, soothing procedure. It relies on comfortable fluid-based extraction and deep hydration rather than aggressive physical scraping." },
    { question: "How soon are visual improvements noticeable?", answer: "Many patients notice a feeling of deeply refreshed hydration and a visible, temporary glow immediately following the final step of the session." }
  ]
};

const carbonFacialData: TreatmentData = {
  name: "Carbon Facial",
  whatItIs: "A Carbon Facial combines a specialized carbon lotion with targeted light energy to deeply purify the skin and reduce the appearance of excess oil. The journey begins with a clinical assessment to evaluate the severity of your concerns. From this evaluation, your practitioner will recommend suitable treatment options to build a medically sound, individualised plan.",
  concerns: ["Acne / Active Acne", "Dull Skin"],
  suitableFor: "This targeted protocol may be suitable for individuals managing mild to moderate active acne, excessive oiliness, or noticeable dullness. Since energy-based interactions vary, protocols are individually adjusted to naturally match your specific skin’s tolerance.",
  medicalConsultation: "A formal medical consultation is recommended to assess your active acne and confirm that a Carbon Facial is safe for your skin type. Your doctor will carefully ensure your skin barrier can properly tolerate the use of targeted laser energy.",
  benefits: [
    "Aims to safely clear excess oil and impurities from within the pores",
    "May help visually calm active, superficial acne and breakouts",
    "Assists in gently exfoliating dead skin cells across the surface",
    "Can support an overall brighter and more refreshed facial appearance"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Maintain strict daily application of a broad-spectrum sunscreen.",
    "Cleanse gently and focus entirely on barrier-repairing, hydrating moisturizers.",
    "Avoid hot saunas, strenuous exercise, or excess sweating for 24 to 48 hours.",
    "Do not use harsh at-home acids or physical scrubs until advised by your doctor."
  ],
  precautions: [
    "Inform your doctor if you are taking any oral acne medications, specifically isotretinoin.",
    "Disclose any recent prolonged sun exposure or tanning bed usage.",
    "This treatment may not be appropriate during active pregnancy or severe inflammatory skin conditions."
  ],
  faqs: [
    { question: "What therapies might be included in my plan?", answer: "Following a detailed assessment, your plan will be customized. Your doctor will present suitable treatment options—which may include the Carbon Facial—ensuring the safest approach to clear your stubborn congestion." },
    { question: "Is the energy application uncomfortable?", answer: "Patients typically experience a mild warming or subtle snapping sensation during the application, which is generally well-tolerated without the need for topical numbing creams." },
    { question: "Can it cure my acne completely?", answer: "While a Carbon Facial may significantly reduce active breakouts visually, acne is often a chronic condition requiring an ongoing, carefully individualised plan to properly manage." }
  ]
};

const fireIceFacialData: TreatmentData = {
  name: "Fire & Ice Facial",
  whatItIs: "The Fire & Ice Facial is an intensive, temperature-driven clinical protocol utilizing contrasting sensations to safely resurface and rejuvenate the skin. You will begin with an expert clinical assessment. Following this, your practitioner will review suitable treatment options before establishing a tailored, individualised plan to safely refine your complexion.",
  concerns: ["Uneven Skin Texture", "Dull Skin"],
  suitableFor: "This clinical resurfacing protocol may be suitable for individuals experiencing a persistently dull complexion or noticing an uneven skin texture. The contrasting thermal techniques are customized based strictly on the immediate tolerance and health of your skin barrier.",
  medicalConsultation: "A detailed medical consultation is mandatory. A doctor will evaluate your skin’s integrity and baseline sensitivity to ensure that this intensive combination of active thermal exfoliation and deep cooling is an appropriate option for you.",
  benefits: [
    "Aims to safely accelerate cellular turnover via active exfoliation",
    "May help visually smooth and refine uneven surface texture",
    "Assists in gently lifting away accumulated, dull skin layers",
    "Can support a deeply revitalized and visibly brighter finish"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Rigorous application of a high-quality, broad-spectrum sunscreen is absolutely essential.",
    "Focus exclusively on soothing, deeply moisturizing products to calm the skin barrier.",
    "Completely avoid harsh physical exfoliation, active serums, or home peeling agents.",
    "Avoid hot showers, saunas, and intense exercise for at least 24 hours post-procedure."
  ],
  precautions: [
    "Disclose all current active skincare, especially daily retinoids or strong acids.",
    "Let your doctor know immediately if you have any history of sensitive skin or rosacea.",
    "Avoid active sun exposure, tanning regimens, or sunbeds leading up to your session."
  ],
  faqs: [
    { question: "What therapies could be part of my individualised plan?", answer: "Depending upon your initial assessment, your doctor may suggest a Fire & Ice Facial alongside other thoroughly reviewed, suitable treatment options, relying entirely on what is safest for your unique texture." },
    { question: "Why is it called 'Fire & Ice'?", answer: "The procedure begins with a warm, active exfoliating layer (the 'fire') to encourage cell turnover, followed directly by a deeply cooling and soothing layer (the 'ice') designed to hydrate and comfortably calm the skin." },
    { question: "Will I experience intense visible peeling?", answer: "Unlike deeper pure chemical peels, this protocol is designed to provide clinical resurfacing with very mild, often invisible microscopic cell shedding, rather than producing large, visible flaking." }
  ]
};

const oxygeneoFacialData: TreatmentData = {
  name: "OxyGeneo Facial",
  whatItIs: "An OxyGeneo Facial is an innovative, multi-step clinical treatment that simultaneously exfoliates, oxygenates, and infuses the skin with targeted revitalizing nutrients. This process begins with a careful clinical assessment. Your specialist will review the most suitable treatment options before outlining an individualised plan designed carefully to reawaken your complexion.",
  concerns: ["Dull Skin", "Uneven Skin Tone"],
  suitableFor: "This gentle but active protocol may be suitable for those noticing a dull, lackluster appearance or struggling with an uneven skin tone. The specific infused ingredients can be expertly varied to respect your individual skin type and clinical goals.",
  medicalConsultation: "A formal medical consultation is recommended. A doctor will examine the root causes of your uneven tone or prolonged dullness to confirm whether this active oxygenation approach is safe and potentially effective compared to other clinical therapies.",
  benefits: [
    "Aims to safely oxygenate the skin from within for a natural glow",
    "May help uniformly fade mild, superficial uneven skin tone",
    "Assists in gently polishing away built-up, dull surface cells",
    "Can support optimal absorption of restorative and hydrating nutrients"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Strictly follow daily sun protection protocols with a reliable broad-spectrum SPF.",
    "Apply simple, hydrating moisturizers to maintain the newly infused nourishment.",
    "Avoid intense heat exposure and vigorous exercise immediately after your treatment.",
    "Refrain from utilizing harsh at-home acidic exfoliants for a few days."
  ],
  precautions: [
    "Inform your clinic of all current topical skincare, particularly prescription lightening agents.",
    "Disclose any history of highly reactive skin, severe allergies, or easily triggered eczema.",
    "Avoid aggressive home treatments and active sunbathing prior to your consultation."
  ],
  faqs: [
    { question: "What specific therapies might be recommended?", answer: "Following a detailed assessment, your plan will be customized based on what is medically appropriate. Safely targeting your dullness may involve an OxyGeneo Facial alongside other suitable treatment options." },
    { question: "How does the oxygenation step work?", answer: "The process utilizes a gentle reaction to produce countless minute carbon dioxide bubbles on the skin surface. This procedure conceptually encourages oxygen-rich blood flow to the targeted area." },
    { question: "How long does the radiant appearance last?", answer: "While you may notice an immediate, appealing glow following a single facial, maintaining an optimal, balanced skin tone over the long-term requires following a consistent, individualised clinical plan." }
  ]
};

const foamingEnzymeFacialData: TreatmentData = {
  name: "Foaming & Enzyme Facial",
  whatItIs: "A Foaming & Enzyme Facial utilizes natural, active enzymes to gently dissolve impurities and clear accumulated cellular debris without the use of harsh mechanical scrubbing. The journey starts with a clinical assessment to review your active breakouts and underlying texture. From there, your doctor will pinpoint suitable treatment options to form your individualised plan.",
  concerns: ["Uneven Skin Texture", "Acne / Active Acne"],
  suitableFor: "This clinical management approach may be suitable for individuals dealing with mild active acne, clogged surface pores, or rough, uneven skin texture. Enzyme treatments are generally very gentle, allowing for safe customization across sensitive skin profiles.",
  medicalConsultation: "A medical consultation is a critical first step. By examining your skin barrier and the core drivers of your acne or texture, your doctor will determine whether a gentle enzyme approach or alternative clinical interventions are best suited for your profile.",
  benefits: [
    "Aims to safely dissolve dead skin cells and gentle impactions",
    "May help visibly soften and refine uneven, rough skin texture",
    "Assists in calmly clearing superficial congestion tied to active breakouts",
    "Can support a progressively clearer, deeply balanced complexion"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Maintain rigorous, daily application of broad-spectrum sunscreen to protect your progress.",
    "Use a mild, non-comedogenic cleanser and avoid physically scrubbing active breakouts.",
    "Follow the specific, deeply hydrating post-care routine prescribed by your clinic.",
    "Allow your skin adequate time to naturally shed any potential flakiness without picking or rubbing."
  ],
  precautions: [
    "Disclose all topical ingredients you currently use, particularly retinoids or active accelerating acids.",
    "Inform your doctor of any oral or topical acne medications you are currently taking.",
    "Avoid active sun exposure, tanning regimens, or sunbeds in the weeks leading up to appointments."
  ],
  faqs: [
    { question: "What treatments might be part of my individualised plan?", answer: "Following a close assessment, your customized plan might recommend an appropriate Foaming & Enzyme Facial alongside other suitable treatment options—decided entirely by what is demonstrably safe for resolving your unique concerns." },
    { question: "How exactly do enzymes differ from a chemical peel?", answer: "Enzymes specifically target and break down proteins in dead surface cells, offering a very mild, superficial polish. In contrast, traditional chemical peels utilize varying acid profiles to penetrate and exfoliate deeper into the skin layers." },
    { question: "Will my breakouts get slightly worse before they get better?", answer: "It is biologically possible for some patients to experience a temporary 'purging' phase as deep congestion surfaces. Your doctor will carefully guide you on what to expect." }
  ]
};

const laserHairReductionData: TreatmentData = {
  name: "Laser Hair Reduction",
  whatItIs: "Laser Hair Reduction utilizes focused light energy to safely target and compromise active hair follicles, aiming to significantly reduce long-term hair growth. The journey begins with a formal consultation. Your doctor will carefully assess your suitability and evaluate the dedicated treatment area before building a safe, individualised plan. Please be aware that while highly effective, absolute permanent hair removal cannot be guaranteed.",
  concerns: ["Unwanted Hair"],
  suitableFor: "This clinical treatment may be suitable for individuals looking to manage unwanted hair on the face or body. Because the laser energy specifically targets melanin within the follicle, it generally yields the most straightforward results for individuals with darker hair against lighter skin tones; however, modern systems allow for careful customization.",
  medicalConsultation: "A thorough medical consultation is strictly required prior to processing. Your doctor must evaluate your hair type, baseline skin tone, and investigate underlying hormonal conditions to confirm your absolute safety and suitability for laser energy.",
  benefits: [
    "Aims to safely and significantly diminish long-term hair growth",
    "May help reduce associated complications like chronic ingrown hairs",
    "Assists in keeping the skin surface in the treated area noticeably smoother",
    "Can support long-term relief from the routine of constant shaving or waxing"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Apply a high-quality, broad-spectrum sunscreen to the treated area strictly every single day.",
    "Avoid extreme heat sources like hot showers, active saunas, or rigorous workouts for 24 to 48 hours.",
    "Shedding of the damaged hair may take up to a few weeks; resist the urge to pluck or wax them.",
    "Focus on soothing basic hydration with a gentle, non-irritating barrier moisturizer."
  ],
  precautions: [
    "Avoid intentional direct sun exposure, sunbeds, and self-tanning products for several weeks prior.",
    "Do not wax, pluck, or thread the hair for at least four weeks before a scheduled appointment.",
    "Inform your doctor of any photosensitizing medications or recent clinical skin treatments."
  ],
  faqs: [
    { question: "Can Laser Hair Reduction guarantee complete hair removal?", answer: "No. While clinical laser treatments can drastically reduce overall hair density, thickness, and growth rates over time, achieving a 100% permanently hair-free result is never guaranteed due to natural hormonal cycles." },
    { question: "Is the application procedure painful?", answer: "Patients typically describe the sensation as a series of mild rubber-band snaps. Advanced cooling technologies are commonly utilized alongside the laser to ensure the treatment is as manageable and comfortable as safely possible." },
    { question: "Why are multiple scheduled sessions so necessary?", answer: "The laser can only effectively target hair follicles that are currently in their active growth phase. Because human hair grows in staggered cycles, multiple sessions are essential to appropriately address all surrounding follicles over time." }
  ]
};

const iplData: TreatmentData = {
  name: "IPL",
  whatItIs: "Intense Pulsed Light (IPL) is a broad-spectrum light therapy utilized to safely target melanin and mild vascular concerns directly on the skin's surface. The process begins with a detailed skin assessment. Based on this thorough evaluation, your doctor will deploy IPL where clinically appropriate, seamlessly integrating it into a fully individualised plan. Please remember that results vary widely among patients and absolute outcomes are not guaranteed.",
  concerns: ["Pigmentation", "Uneven Skin Tone"],
  suitableFor: "IPL may be suitable for individuals proactively aiming to address superficial sun damage, diffuse redness, uneven skin tone, or superficial pigmentation. It typically provides the safest and most optimal results on lighter to medium skin tones.",
  medicalConsultation: "A professional medical consultation is absolutely essential prior to an IPL session. Because light-based energy must be carefully calibrated to avoid inadvertently darkening the skin, a doctor must accurately examine your baseline skin tone and exact hyperpigmentation type.",
  benefits: [
    "Aims to safely lighten visually prominent sun spots and superficial age spots",
    "May help unify generally patchy or uneven skin tone effectively",
    "Assists in gently reducing the appearance of minor diffuse redness",
    "Can support a generally brighter, visibly clearer complexion over time"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Strict reliance on a high-SPF, broad-spectrum sunscreen is absolutely critical to protect safely fading areas.",
    "Follow a profoundly gentle hydrating routine to continuously soothe and protect the skin barrier.",
    "Allow dark spots to naturally darken and safely flake off on their own timeframe; never pick or rub them.",
    "Refrain from rigorous exercise, hot showers, and active heat exposure for a few days post-treatment."
  ],
  precautions: [
    "Avoid all unshielded active sun exposure, sunbathing, or tanning products strictly before scheduling.",
    "Disclose the entirety of your current skincare routine, particularly over-the-counter retinols and active bleaching agents.",
    "Inform your clinic immediately if you possess a history of melasma, which can occasionally worsen with certain light therapies."
  ],
  faqs: [
    { question: "What therapies might form my individualised plan?", answer: "Following your dedicated assessment, your customized plan might include IPL where clinically appropriate alongside other suitable topical regimens tailored entirely to the underlying safety of your skin type." },
    { question: "Will my dark spots disappear completely and immediately?", answer: "No. Initially, pigmented areas usually become darker (sometimes resembling 'coffee grounds') before safely flaking off over a week. While significant lightening is the goal, absolute total erasure is not guaranteed." },
    { question: "Why isn't IPL suitable to treat every kind of pigmentation?", answer: "Certain complex pigmentation conditions, like melasma, are deeply hormonal and can structurally be negatively stimulated by the broad energy and heat of IPL. Proper clinical evaluation prevents this." }
  ]
};

const hairFallThinningData: TreatmentData = {
  name: "Hair Fall / Hair Thinning",
  whatItIs: "Hair fall and thinning can result from genetic factors, stress, nutritional deficiencies, or hormonal imbalances. Addressing these concerns effectively requires a highly clinical approach. The journey begins with a detailed hair & scalp consultation and physiological assessment. Following this evaluation, a doctor develops an individualised plan. Depending strictly on this clinical evaluation, your plan may incorporate GFC, PRP, or other appropriate options where clinically indicated.",
  concerns: ["Hair Fall / Hair Thinning"],
  suitableFor: "This clinical approach may be suitable for men and women experiencing active shedding, noticeably reduced density, or early-stage thinning. Because the underlying triggers vary widely, interventions are entirely tailored to your individual scalp health and medical profile.",
  medicalConsultation: "A thorough medical consultation is the mandatory first step. A doctor must evaluate your scalp, review blood work or lifestyle factors if necessary, and ensure that advanced treatments like GFC or PRP are safe and structurally appropriate interventions for your specific type of hair loss.",
  benefits: [
    "Aims to clinically address the underlying contributing factors of hair shedding",
    "May help support a healthier, optimized scalp environment",
    "Assists in directly nourishing the hair follicles where clinically viable",
    "Can support long-term, comprehensive scalp and hair care management"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Follow all personalized topical or lifestyle regimens exactly as prescribed by your doctor.",
    "Avoid using harsh chemical styling products or engaging in aggressive hair brushing.",
    "Protect your scalp meticulously from intense, direct sun exposure.",
    "Maintain a clean, balanced scalp hygiene routine exactly as directed by your clinic."
  ],
  precautions: [
    "Notify your doctor of all current medications, especially blood thinners or hormonal therapies.",
    "Disclose any recent acute illnesses, periods of severe stress, or sudden dietary changes.",
    "Be prepared to share a complete medical history to comprehensively rule out underlying systemic causes."
  ],
  faqs: [
    { question: "What therapies might my individualised plan include?", answer: "Following your dedicated hair & scalp consultation and assessment, your doctor will outline a plan. Depending on your clinical evaluation, this might include GFC, PRP, or other appropriate options directly suited to your medical condition." },
    { question: "Can you guarantee my hair will regrow?", answer: "No clinical protocol can provide guaranteed hair regrowth or unconditionally guarantee a complete halt to hair fall. Our goal is to professionally support follicle health and actively manage shedding using deeply researched, medically sound practices." },
    { question: "How soon might I expect to notice changes?", answer: "Human hair growth cycles are naturally slow. While superficial scalp health may improve early on, noticing changes in shedding or actual density generally requires strict, long-term adherence to your individualised plan." }
  ]
};

const gfcHairTreatmentData: TreatmentData = {
  name: "GFC Hair Treatment",
  whatItIs: "Growth Factor Concentrate (GFC) Therapy is a specialized, targeted procedure that utilizes advanced preparations manually derived from your own blood to deliver concentrated growth factors directly to the scalp. The process begins with a formal hair & scalp consultation and an expert assessment. From there, your doctor shapes an individualised plan, incorporating GFC strictly where clinically appropriate to safely support follicle nourishment.",
  concerns: ["Hair Fall / Hair Thinning"],
  suitableFor: "GFC therapy may be clinically suitable for individuals seeking to actively address recent hair shedding or mild thinning, provided they possess actively viable hair follicles. Patient safety and physiological suitability must be verified solely through professional medical evaluation.",
  medicalConsultation: "A comprehensive medical consultation is absolutely required before proceeding. Your doctor must safely analyze your blood health, current scalp condition, and the nature of your shedding to ensure that a localized GFC intervention is safe and medically appropriate for you.",
  benefits: [
    "Aims to safely deliver concentrated, autologous (your own) nutrients to the scalp",
    "May help encourage a localized, highly supportive environment for existing follicles",
    "Assists in a focused, systematic clinical approach to managing hair shedding",
    "Can support the aesthetic appearance of overall scalp vitality and foundation health"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Strictly refrain from washing your hair or using styling products for at least 24 hours post-treatment.",
    "Avoid intense physical exercise and heavy sweating immediately following your session.",
    "Do not massage, scratch, or aggressively brush the treated, sensitive scalp area.",
    "Protect your scalp meticulously from direct sun exposure and harsh environmental factors."
  ],
  precautions: [
    "Disclose all current medications or oral supplements, particularly any blood-thinning agents.",
    "Inform your clinic immediately if you possess active scalp infections, severe dandruff, or blood disorders.",
    "Abstain from excessive alcohol or heavy smoking around the time of the procedure as instructed."
  ],
  faqs: [
    { question: "How is GFC included in my treatment plan?", answer: "Your doctor will recommend GFC exclusively where clinically appropriate following an in-depth hair & scalp consultation and assessment. If suited for you, this targeted therapy will be integrated carefully into your individualised plan." },
    { question: "Are specific results guaranteed with GFC therapy?", answer: "No. While GFC actively concentrates valuable biological growth factors, individual cellular responses vary significantly. No medical treatment can guarantee hair regrowth or promise a complete cessation of hair loss." },
    { question: "Is the application procedure painful?", answer: "The procedure involves fine, shallow delivery into the scalp. While mild discomfort is typical, your clinic will heavily prioritize your physical comfort and safety throughout the precise application process." }
  ]
};

const prpHairTreatmentData: TreatmentData = {
  name: "PRP Hair Treatment",
  whatItIs: "Platelet-Rich Plasma (PRP) therapy is a clinical procedure that utilizes concentrated platelets derived from your own blood to naturally encourage scalp health and actively support the viability of hair follicles. The journey begins with a detailed hair & scalp consultation and professional assessment. Following this, a specialist will map out an individualised plan, incorporating PRP strictly where clinically appropriate to target your areas of concern safely.",
  concerns: ["Hair Fall / Hair Thinning"],
  suitableFor: "This targeted therapy may be suitable for patients noticing active shedding or early-stage thinning who still possess biologically viable hair follicles. Due to the deeply biological nature of the treatment, an objective clinical evaluation is crucial to determine if it aligns with your specific hair loss profile.",
  medicalConsultation: "A formal medical consultation is unconditionally necessary. Because PRP actively relies upon your body’s own plasma properties, your doctor must critically review your blood health and confirm that this procedure is a safe and structurally appropriate option for addressing your hair fall.",
  benefits: [
    "Aims to deliver concentrated, native biological support directly into the scalp",
    "May help proactively encourage a resilient environment for existing hair",
    "Assists in gently and structurally supporting active follicle health",
    "Can support a professionally guided, long-term approach to managing shedding"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Strictly avoid washing the scalp or applying any chemical styling products for the first 24 hours.",
    "Do not massage, scratch, or physically irritate the treated areas.",
    "Abstain from rigorous physical activity and profuse sweating for 24 to 48 hours.",
    "Strictly avoid intense heat, saunas, and prolonged direct sun exposure immediately post-treatment."
  ],
  precautions: [
    "Provide a complete, accurate medical history, specifically noting any platelet issues or blood thinning medication.",
    "Inform your doctor of any recent severe illnesses, active infections, or periods of poor general health.",
    "Ensure your scalp is entirely clean and completely free of topical products prior to your clinic appointment."
  ],
  faqs: [
    { question: "What therapies might my plan include?", answer: "Following a close hair & scalp consultation and assessment, your doctor will outline an individualised plan. Your specific plan will prescribe PRP strictly where clinically appropriate and demonstrably safe for your unique physiological profile." },
    { question: "Will PRP guarantee my hair grows back?", answer: "No. While it is a clinically established procedure, PRP replies heavily upon your body's inherent biological response mechanisms, which vary immensely by individual. We forcefully do not guarantee treatment results or promise definitive hair regrowth." },
    { question: "Is this procedure technically identical to GFC?", answer: "Both clinical protocols utilize your own blood, but they are processed very differently. PRP isolates plasma rich in healing platelets, while GFC specifically extracts and concentrates singular growth factors. Your doctor will securely determine the optimal clinical option for you." }
  ]
};

const dandruffScalpCareData: TreatmentData = {
  name: "Dandruff / Scalp Care",
  whatItIs: "Dandruff and persistent scalp flakiness can result from overactive sebaceous glands, fungal imbalances, or simple, severe environmental dryness. Addressing this condition systematically requires a professional scalp assessment. Based on this finding, your clinic will proceed with a soothing, scalp-focused treatment to safely regulate the area, escalating securely to a medical consultation where deeper clinical health indications exist.",
  concerns: ["Dandruff / Scalp Concern"],
  suitableFor: "This clinical care protocol may be suitable for individuals experiencing a persistently itchy, flaky, excessively oily, or uncomfortably dry scalp. Professional interventions are carefully formulated to respect the delicate skin barrier and safely balance your scalp’s unique environment gently.",
  medicalConsultation: "While generalized scalp therapies are often quite accessible, a formal medical consultation is actively pursued where deeper clinical triggers—such as severe contact dermatitis or persistent fungal issues—are definitively indicated during your initial assessment.",
  benefits: [
    "Aims to safely lift away uncomfortable flaking and thick, excess oil",
    "May help continuously calm redness, irritation, and localized itchiness",
    "Assists in gently balancing the scalp’s fragile microbiome effectively",
    "Can support the establishment of an optimal foundation for long-term healthy hair"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Consistently utilize the specialized, gentle scalp cleansers directly recommended by your clinic.",
    "Avoid using extremely hot water during showers, which actively strips vital natural scalp moisture.",
    "Refrain from aggressively scratching the scalp to prevent subsequent secondary infections.",
    "Minimize the application of heavy chemical styling products directly on the scalp baseline."
  ],
  precautions: [
    "Disclose all current over-the-counter anti-dandruff medications or strong topical steroids you currently use.",
    "Inform your practitioner immediately if your scalp feels actively raw, broken, or actively weeping.",
    "Avoid tight, restrictive hair ties or unbreathable hats that trap excessive heat and moisture unnecessarily."
  ],
  faqs: [
    { question: "What is the typical journey for addressing my scalp concern?", answer: "Your clinical journey starts with a dedicated scalp assessment, leading securely into a suitable scalp-focused treatment safely formulated for you. A deeper medical consultation is seamlessly arranged where underlying, complex clinical indicators exist." },
    { question: "Will one treatment stop my dandruff permanently?", answer: "No. Dandruff is frequently a chronic or closely seasonal condition representing an ongoing biological scalp imbalance. We strictly do not guarantee permanent treatment results; long-term clinical maintenance routines are typically required." },
    { question: "Why is a healthy scalp so clinically important for hair fall?", answer: "The scalp serves as the biological foundation for your hair follicles. an inflamed, severely flaky, or functionally blocked scalp environment can mechanically and enzymatically weaken the roots, actively compounding existing hair fall concerns." }
  ]
};

const gfcData: TreatmentData = {
  name: "GFC",
  whatItIs: "Growth Factor Concentrate (GFC) therapy is a specialized doctor-led procedure that utilizes advanced biological preparations derived from your own blood. Suitability and treatment planning strictly require an appropriate clinical assessment by a registered professional. Following this evaluation, an individualised treatment plan may be discussed to address your specific patterns of hair fall or thinning safely.",
  concerns: ["Hair Fall / Hair Thinning"],
  suitableFor: "This doctor-led intervention may be clinically considered for individuals experiencing noticeable hair fall or thinning who possess viable follicles. Because biological responses vary widely, determining your exact suitability requires a direct clinical assessment.",
  medicalConsultation: "A formal medical consultation is mandatory. A doctor must evaluate your medical history, current scalp health, and hair fall patterns to ascertain whether clinical options like GFC are appropriate and safe for your specific condition.",
  benefits: [
    "Aims to safely utilize autologous (your own) biological factors",
    "May help support the foundational environment of the scalp",
    "Assists in a medically structured approach to managing hair fall",
    "Can be integrated into a comprehensive, individualised care plan"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Strictly follow any cleansing or topical protocols explicitly provided by your doctor.",
    "Avoid physically irritating the scalp or engaging in intense exercise immediately after the procedure.",
    "Protect the treated area comprehensively from direct sun exposure.",
    "Attend all scheduled follow-up visits to monitor your physiological response."
  ],
  precautions: [
    "You must disclose your full medical history, including related blood disorders or current medications (e.g., blood thinners).",
    "Inform your doctor of any recent illnesses or diagnosed vitamin deficiencies.",
    "The procedure may not be suitable if you have active scalp infections or particular chronic conditions."
  ],
  faqs: [
    { question: "Is GFC suitable for everyone experiencing hair thinning?", answer: "No. Suitability and treatment planning strictly require an appropriate clinical assessment. Your doctor will review your physiological profile to determine if this option aligns with your medical needs safely." },
    { question: "Are the results of GFC guaranteed?", answer: "We do not guarantee treatment results. Every individual's biological response to growth factors differs, and no medical procedure promises absolute, unconditional success." },
    { question: "What is involved in the procedure?", answer: "The procedure involves the collection and preparation of a small sample of your own blood to isolate specific components, which are then administered by a qualified professional in a clinical setting." }
  ]
};

const prpData: TreatmentData = {
  name: "PRP",
  whatItIs: "Platelet-Rich Plasma (PRP) is a clinical, doctor-led procedure utilizing concentrated platelets isolated from your own blood. Suitability and precise treatment planning require an appropriate clinical assessment. Following a formal evaluation, your doctor will outline an individualised plan to address your hair fall or thinning safely.",
  concerns: ["Hair Fall / Hair Thinning"],
  suitableFor: "PRP may be considered for patients dealing with hair shedding or early-stage thinning. Because the procedure relies on a patient’s own biological material, profound clinical assessment is required to ensure it is the right approach for your specific situation.",
  medicalConsultation: "A detailed medical consultation is biologically and clinically necessary to confirm your candidacy. Your doctor will assess your blood profile, active scalp health, and the underlying nature of your hair fall before proceeding.",
  benefits: [
    "Aims to deliver concentrated, native biological support directly to the scalp",
    "May help in proactively managing active hair shedding",
    "Assists in a professionally supervised hair care protocol",
    "Can be seamlessly incorporated into an individualised, long-term plan"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Avoid applying any unapproved topical products or washing your scalp immediately after the procedure.",
    "Do not massage, scratch, or physically irritate the treated areas.",
    "Abstain from rigorous physical activity and profuse sweating for 24 to 48 hours.",
    "Strictly avoid intense heat, saunas, and prolonged direct sun exposure."
  ],
  precautions: [
    "Provide a complete medical history, noting specifically any platelet issues or blood-thinning medications in use.",
    "Inform your doctor of any recent severe illnesses, active infections, or general health concerns.",
    "Ensure your scalp is entirely clean and completely free of topical styling products prior to your appointment."
  ],
  faqs: [
    { question: "How is my suitability for PRP determined?", answer: "Suitability and treatment planning definitively require an appropriate clinical assessment by a registered doctor who understands your specific form of hair thinning." },
    { question: "Will PRP guarantee my hair grows back completely?", answer: "No. While clinically established, PRP relies heavily upon your body's inherent biological mechanisms, which vary immensely. We strictly do not guarantee treatment results." },
    { question: "Can I combine this with other therapies?", answer: "This will be evaluated entirely during your assessment. Any combination therapies are determined solely by your doctor to ensure medical appropriateness and safety." }
  ]
};

const ivTreatmentsData: TreatmentData = {
  name: "IV Treatments",
  whatItIs: "IV Treatments are doctor-led clinical procedures involving the intravenous administration of fluids. Suitability, exact formulation, and your overarching treatment plan must be expressly determined by an appropriate registered medical professional following a comprehensive medical consultation.",
  concerns: ["Dull Skin", "Wellness"],
  suitableFor: "Suitability for intravenous therapies is highly individualized. It must be determined exclusively by an appropriate registered medical professional after carefully reviewing your medical history, current physiological state, and specific clinical needs.",
  medicalConsultation: "A strict, formal medical consultation is legally and clinically required. Your registered medical professional will assess your vital signs, medical background, and individual indications to determine whether IV treatment is safe and appropriate for your health.",
  benefits: [
    "Aims to provide direct, doctor-administered clinical support",
    "May effectively support individualised hydration parameters",
    "Assists in addressing specific indications exactly as diagnosed by your doctor",
    "Carefully overseen and adjusted according to your unique clinical response"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Follow all explicit post-care instructions provided by your registered medical professional.",
    "Keep the administration site clean and actively monitor it for any signs of prolonged redness or swelling.",
    "Maintain excellent oral hydration unless explicitly directed otherwise.",
    "Report any unexpected physical sensations or prolonged discomfort to your clinic immediately."
  ],
  precautions: [
    "You must disclose your full, complete medical history, including any cardiovascular, renal, or hepatic conditions.",
    "Inform your doctor of all your current oral medications, supplements, and known allergies.",
    "IV Treatments are medical procedures and carry inherent physical risks that your doctor will thoroughly explain."
  ],
  faqs: [
    { question: "What ingredients or dosages are used during an IV session?", answer: "We do not generalize formulations. Suitability, specific formulation profiles, and precise dosage must be determined uniquely by an appropriate registered medical professional during your consultation." },
    { question: "Are specific results or health benefits guaranteed?", answer: "No. Individual physiological responses vary securely by patient, and we do not guarantee any specific results or medical outcomes from intravenous therapies." },
    { question: "Can I request a specific IV protocol I researched?", answer: "Your clinical safety is our priority. Every treatment protocol and formulation is meticulously governed by the assessment of a registered medical professional, not by external requests." }
  ]
};

const medicalConsultationData: TreatmentData = {
  name: "Medical Consultation",
  whatItIs: "A Medical Consultation is the foundational step in your clinical journey. This dedicated time with a registered professional explicitly helps assess your individual concerns, thoroughly discuss medically suitable options, and safely determine whether a specific medical treatment is appropriate for you.",
  concerns: ["General"],
  suitableFor: "A consultation is suitable—and often strictly mandatory—for all individuals seeking clinical advice, diagnosis, or targeted interventions for any skin, scalp, hair, or wellness concern.",
  medicalConsultation: "The consultation itself is a comprehensive medical evaluation. It ensures that any subsequent procedures or tailored treatment plans securely prioritize your physiological safety, underlying medical history, and true clinical indications.",
  benefits: [
    "Provides a formal, expert assessment of your individual clinical concerns",
    "Helps discuss and clarify structurally sound, suitable treatment options",
    "Determines accurately whether a medical treatment is genuinely appropriate",
    "Establishes a safe, individualised foundation for your ongoing care plan"
  ],
  duration: "To be confirmed during consultation",
  sessions: "To be confirmed during consultation",
  downtime: "To be confirmed during consultation",
  aftercare: [
    "Adhere broadly to the individualised plan and preliminary advice provided by your medical professional.",
    "Carefully prepare for any recommended next steps or diagnostic evaluations.",
    "Monitor your condition as guided and maintain open communication with your clinic.",
    "Utilize any prescribed gentle baseline routines precisely as instructed."
  ],
  precautions: [
    "Compile and actively disclose your complete medical history prior to discussion.",
    "Bring precise records of any current medications, supplements, or past clinical procedures.",
    "Be completely transparent about your timeline, lifestyle habits, and previous adverse reactions."
  ],
  faqs: [
    { question: "What happens during a Medical Consultation?", answer: "Your doctor will comprehensively assess your individual concerns, review your complete medical profile, discuss suitable options, and logically determine whether medical treatment is appropriate." },
    { question: "Does a consultation guarantee a specific treatment will be performed?", answer: "No. The purpose of the evaluation is to ascertain medical suitability. We do not guarantee treatment results, nor do we promise that every requested procedure will be deemed clinically appropriate." },
    { question: "How should I prepare for my consultation?", answer: "Arrive with a clean face or scalp if possible, and be prepared to candidly discuss your full medical history, daily routines, current medications, and the specific concerns you wish to address." }
  ]
};

const treatmentsData: Record<string, TreatmentData> = {
  // SKIN CONCERNS
  "acne-active-acne": acneActiveAcneData,
  "acne-marks": acneMarksData,
  "acne-scars": acneScarsData,
  "pigmentation": pigmentationData,
  "dull-skin": dullSkinData,
  "uneven-skin-tone": unevenSkinToneData,
  "uneven-skin-texture": unevenSkinTextureData,

  // SKIN TREATMENTS
  "chemical-peels": chemicalPeelsData,
  "brightening-treatments": brighteningTreatmentsData,
  "hydrafacial": hydrafacialData,
  "carbon-facial": carbonFacialData,
  "fire-ice-facial": fireIceFacialData,
  "oxygeneo-facial": oxygeneoFacialData,
  "foaming-enzyme-facial": foamingEnzymeFacialData,

  // LASER & LIGHT
  "laser-hair-reduction": laserHairReductionData,
  "ipl": iplData,

  // HAIR & SCALP
  "hair-fall-hair-thinning": hairFallThinningData,
  "gfc-hair-treatment": gfcHairTreatmentData,
  "prp-hair-treatment": prpHairTreatmentData,
  "dandruff-scalp-care": dandruffScalpCareData,

  // DOCTOR-LED TREATMENTS
  "gfc": gfcData,
  "prp": prpData,
  "iv-treatments": ivTreatmentsData,
  "medical-consultation": medicalConsultationData
};

function TreatmentDetailTemplate() {
  const { serviceSlug } = Route.useParams();

  // Template utilizes specific data if available, otherwise falls back to generic structural rendering
  const data = treatmentsData[serviceSlug] || mockData;

  return (
    <>
      {/* 1. Treatment Name & 2. What It Is */}
      <main className="bg-[#EDE5D8] pt-24 pb-16 md:pt-32 md:pb-20 border-b border-[#D5CCBF]/40">
        <Reveal className="mx-auto max-w-[1200px] w-full px-6 flex flex-col items-start text-left">
          <Link to="/services" className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.15em] text-[#A49688] hover:text-[#3E3028] transition-colors mb-8 md:mb-12">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-16 items-start w-full">
            <div className="flex flex-col">
              <p className="text-[0.65rem] uppercase tracking-[0.2em] font-medium text-[#A49688] mb-4 inline-block">Treatment Template</p>
              <h1 className="font-serif font-normal text-4xl md:text-5xl lg:text-6xl text-[#3E3028] leading-[1.1] mb-8">
                {data.name}
              </h1>

              <div className="max-w-[42rem]">
                <h2 className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[#3E3028] mb-3">
                  What It Is
                </h2>
                <p className="font-sans text-base md:text-lg text-[#66574D] leading-relaxed">
                  {data.whatItIs}
                </p>
              </div>
            </div>

            {treatmentImages[serviceSlug] && (
              <div className="w-full aspect-[4/3] lg:aspect-[5/4] overflow-hidden border border-[#D5CCBF]/60 bg-[#E8E1D7]">
                <img
                  src={treatmentImages[serviceSlug]}
                  alt={data.name}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </Reveal>
      </main>

      {/* 3, 4, 5, 6 - DETAILED CONTENT SECTIONS */}
      <section className="bg-[#F3EEE6] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">

          {/* 3. Concerns It May Address & 4. Who May Be Suitable */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 items-stretch">
            <Reveal delay={0} className="flex flex-col">
              <h2 className="text-[0.75rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-6">Concerns It May Address</h2>
              <ul className="flex flex-col gap-3">
                {data.concerns.map((concern, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A49688] mt-2.5 shrink-0"></span>
                    <span className="font-serif text-xl md:text-2xl text-[#3E3028]">{concern}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100} className="bg-[#EDE5D8] p-8 lg:p-10 border border-[#D5CCBF]/50 rounded-[2px] flex flex-col justify-center">
              <h3 className="font-serif text-2xl text-[#3E3028] mb-4">Who May Be Suitable</h3>
              <p className="font-sans text-[#66574D] leading-relaxed">
                {data.suitableFor}
              </p>
            </Reveal>
          </div>

          {/* 5. When Medical Consultation May Be Needed & 6. Potential Benefits */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
            <Reveal delay={0} className="bg-[#EDE5D8] p-8 lg:p-10 border border-[#D5CCBF]/50 rounded-[2px] flex flex-col justify-center">
              <h3 className="font-serif text-2xl text-[#3E3028] mb-4">When Medical Consultation May Be Needed</h3>
              <p className="font-sans text-[#66574D] leading-relaxed">
                {data.medicalConsultation}
              </p>
            </Reveal>

            <Reveal delay={100} className="flex flex-col">
              <h2 className="text-[0.75rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-6">Potential Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.benefits.map((benefit, i) => (
                  <div key={i} className="bg-[#F9F6F0] border border-[#D5CCBF]/60 p-5 rounded-[2px] flex items-center h-full">
                    <p className="font-sans text-[#3E3028] font-medium text-[0.95rem]">{benefit}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* 7. Treatment Duration | 8. Number of Sessions | 9. Downtime */}
      <section className="bg-[#F9F6F0] py-10 md:py-12 border-y border-[#D5CCBF]/30">
        <Reveal className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#D5CCBF]/50">
            <div className="flex flex-col items-center justify-center text-center p-4">
              <Clock className="w-5 h-5 text-[#A49688] mb-3" strokeWidth={1.5} />
              <span className="text-[0.65rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-1">Treatment Duration</span>
              <span className="font-serif text-xl text-[#3E3028]">{data.duration}</span>
            </div>

            <div className="flex flex-col items-center justify-center text-center p-4">
              <Calendar className="w-5 h-5 text-[#A49688] mb-3" strokeWidth={1.5} />
              <span className="text-[0.65rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-1">Number of Sessions</span>
              <span className="font-serif text-xl text-[#3E3028]">{data.sessions}</span>
            </div>

            <div className="flex flex-col items-center justify-center text-center p-4">
              <Activity className="w-5 h-5 text-[#A49688] mb-3" strokeWidth={1.5} />
              <span className="text-[0.65rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-1">Downtime</span>
              <span className="font-serif text-xl text-[#3E3028]">{data.downtime}</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 10. Aftercare & 11. Precautions */}
      <section className="bg-[#F3EEE6] py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <Reveal delay={0}>
              <h2 className="text-[0.75rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-6">Aftercare Instructions</h2>
              <ul className="flex flex-col gap-4">
                {data.aftercare.map((item, i) => (
                  <li key={i} className="flex gap-4 p-4 bg-[#F9F6F0]/50 border border-[#D5CCBF]/40 rounded-[2px]">
                    <span className="font-serif text-[#A49688] text-lg">{(i + 1).toString().padStart(2, '0')}</span>
                    <p className="font-sans text-[#66574D] text-[0.95rem] leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="text-[0.75rem] uppercase tracking-[0.15em] font-medium text-[#A49688] mb-6">Precautions</h2>
              <ul className="flex flex-col gap-4">
                {data.precautions.map((item, i) => (
                  <li key={i} className="flex gap-4 items-start p-4 bg-[#F9F6F0]/50 border border-[#D5CCBF]/40 rounded-[2px]">
                    <span className="w-1.5 h-1.5 rounded-sm bg-[#A49688] mt-2 shrink-0"></span>
                    <p className="font-sans text-[#66574D] text-[0.95rem] leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12. FAQs */}
      <section className="bg-[#F9F6F0] py-16 md:py-24 border-t border-[#D5CCBF]/30">
        <Reveal className="mx-auto max-w-[800px] px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-[#3E3028] mb-4">Frequently Asked Questions</h2>
            <p className="font-sans text-[#66574D]">Common inquiries regarding safety, results, and procedural expectations.</p>
          </div>

          <div className="flex flex-col border-t border-[#D5CCBF]/60">
            {data.faqs.map((faq, i) => (
              <FAQAccordion key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 13. Book Consultation CTA */}
      <section className="bg-[#6A5145] py-20 md:py-24 px-6 border-t border-[#D5CCBF]/20">
        <Reveal className="mx-auto max-w-[1400px] flex flex-col items-center text-center">
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#D5CCBF] m-0 mb-6 font-medium">
            Expert Guidance
          </p>
          <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-[#F9F6F0] leading-[1.1] m-0 max-w-[48rem]">
            Not Sure Which Treatment Is Right for You?
          </h2>
          <p className="font-sans text-base md:text-lg text-[#D5CCBF] leading-relaxed m-0 max-w-[36rem] mt-6 mb-10">
            Book a consultation to discuss your concerns and understand which options may be suitable for you.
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
