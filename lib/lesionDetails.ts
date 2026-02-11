import type { LesionId } from "./lesions";

export type LesionDetail = {
  overview: string;
  commonSigns: string[];
  riskFactors: string[];
  whenToSeekCare: string[];
  diagnosticEvaluation: string[];
  treatment: string[];
  selfCare: string[];
  followUp: string[];
  questions: string[];
};

export const LESION_DETAILS: Record<LesionId, LesionDetail> = {
  AKIEC: {
    overview:
      "Actinic keratosis is a rough, scaly spot caused by long-term sun damage. It is considered pre-cancerous because a small number can turn into squamous cell skin cancer if left untreated.",
    commonSigns: [
      "Rough or sandpaper-like patch on sun-exposed skin.",
      "Flat or slightly raised lesion that may be pink, red, brown, or skin-colored.",
      "May feel tender, itchy, or occasionally sting."
    ],
    riskFactors: [
      "Years of sun exposure or tanning bed use.",
      "Fair skin, light eyes, or history of sunburns.",
      "Older age or weakened immune system."
    ],
    whenToSeekCare: [
      "A spot that keeps growing, bleeding, or crusting.",
      "Painful, thickened, or ulcerated patches.",
      "Any new or changing lesion on sun-damaged skin."
    ],
    diagnosticEvaluation: [
      "Skin exam and dermoscopy to inspect surface patterns.",
      "Biopsy if the lesion looks unusual or thicker than typical."
    ],
    treatment: [
      "Cryotherapy (freezing) for single lesions.",
      "Topical field treatments (like 5-FU or imiquimod) for multiple spots.",
      "Photodynamic therapy for larger sun-damaged areas."
    ],
    selfCare: [
      "Daily broad-spectrum sunscreen and sun-protective clothing.",
      "Avoid tanning beds and peak sun hours."
    ],
    followUp: [
      "Regular skin checks because new lesions can appear.",
      "Prompt review if any treated area returns or changes."
    ],
    questions: [
      "Is this definitely actinic keratosis or something else?",
      "Which treatment is best for my skin and number of spots?",
      "How often should I come back for checks?"
    ]
  },
  BCC: {
    overview:
      "Basal cell carcinoma is the most common type of skin cancer. It usually grows slowly and rarely spreads, but it can damage nearby skin if not treated.",
    commonSigns: [
      "Shiny or pearly bump, sometimes with tiny blood vessels.",
      "Sore that does not heal or keeps bleeding/crusting.",
      "Flat, scaly patch that slowly enlarges."
    ],
    riskFactors: [
      "Chronic sun exposure or tanning beds.",
      "Fair skin and older age.",
      "History of previous skin cancers."
    ],
    whenToSeekCare: [
      "Any non-healing sore or bleeding spot.",
      "A new growth that keeps enlarging over weeks to months."
    ],
    diagnosticEvaluation: [
      "Clinical exam and dermoscopy by a clinician.",
      "Skin biopsy to confirm the diagnosis and subtype."
    ],
    treatment: [
      "Surgical removal or Mohs surgery (often for face or high-risk sites).",
      "Curettage and cautery or topical therapy for superficial cases.",
      "Radiation therapy when surgery is not possible."
    ],
    selfCare: [
      "Sun protection to reduce new lesions.",
      "Regular self-checks for new or changing spots."
    ],
    followUp: [
      "Scheduled skin exams because recurrence can happen.",
      "Watch for new lesions in other sun-exposed areas."
    ],
    questions: [
      "What type of BCC is this and how deep does it go?",
      "Do I need Mohs surgery or standard excision?",
      "How often should I be checked for new cancers?"
    ]
  },
  BKL: {
    overview:
      "Benign keratoses (including seborrheic keratoses) are common non-cancerous growths. They are harmless and usually do not need treatment.",
    commonSigns: [
      "Waxy, 'stuck-on' looking growths with a rough surface.",
      "Colors range from light tan to dark brown or black.",
      "May itch or catch on clothing."
    ],
    riskFactors: [
      "More common with aging and family history.",
      "Can appear after years of sun exposure."
    ],
    whenToSeekCare: [
      "Sudden change in color, size, or shape.",
      "Bleeding, ulceration, or a very inflamed lesion."
    ],
    diagnosticEvaluation: [
      "Usually diagnosed by appearance alone.",
      "Biopsy if it looks atypical or mimics melanoma."
    ],
    treatment: [
      "No treatment required unless irritated or for cosmetic reasons.",
      "Cryotherapy, shave removal, or curettage if removal is desired."
    ],
    selfCare: [
      "Avoid picking or scratching to prevent bleeding.",
      "Monitor for changes if you have many lesions."
    ],
    followUp: [
      "Return if a lesion changes rapidly or looks very different.",
      "Routine checks if you are unsure about any lesion."
    ],
    questions: [
      "Is this a harmless keratosis or should it be biopsied?",
      "What is the easiest removal option if it bothers me?",
      "Will it come back after removal?"
    ]
  },
  DF: {
    overview:
      "Dermatofibroma is a small, firm, benign bump that often appears on the legs or arms. It is usually harmless.",
    commonSigns: [
      "Firm, small nodule, often brown or pink.",
      "May feel like a deep pebble under the skin.",
      "Sometimes dimples inward when pinched."
    ],
    riskFactors: [
      "Can develop after minor skin injury or insect bite.",
      "More common in adults."
    ],
    whenToSeekCare: [
      "Rapid growth, bleeding, or significant color change.",
      "Pain that persists or a lesion that ulcerates."
    ],
    diagnosticEvaluation: [
      "Clinical exam and dermoscopy.",
      "Biopsy if the lesion looks unusual or keeps changing."
    ],
    treatment: [
      "Often no treatment needed.",
      "Surgical excision if painful or diagnosis is uncertain."
    ],
    selfCare: [
      "Avoid repeated trauma or picking.",
      "Track any change in size or color."
    ],
    followUp: [
      "Review if it grows rapidly or becomes symptomatic.",
      "Scarring risk should be discussed before removal."
    ],
    questions: [
      "Does it need a biopsy to confirm the diagnosis?",
      "What are the pros and cons of removing it?",
      "Could this be something else that needs treatment?"
    ]
  },
  MEL: {
    overview:
      "Melanoma is a serious skin cancer that starts in pigment-making cells. Early detection and treatment greatly improve outcomes.",
    commonSigns: [
      "A new or changing mole, especially one that looks different.",
      "Asymmetry, irregular borders, or multiple colors.",
      "Diameter growth or a spot that keeps evolving."
    ],
    riskFactors: [
      "Intense UV exposure or tanning bed use.",
      "Family history of melanoma or many moles.",
      "Fair skin or history of severe sunburns."
    ],
    whenToSeekCare: [
      "Any ABCDE changes (asymmetry, border, color, diameter, evolving).",
      "A mole that bleeds, crusts, or is painful.",
      "A new mole after age 30."
    ],
    diagnosticEvaluation: [
      "Full skin exam and dermoscopy by a clinician.",
      "Excisional biopsy to confirm melanoma.",
      "Staging tests if melanoma is confirmed."
    ],
    treatment: [
      "Wide local excision surgery is standard for early stages.",
      "Sentinel lymph node biopsy may be advised in some cases.",
      "Immunotherapy or targeted therapy for higher-risk or advanced disease."
    ],
    selfCare: [
      "Monthly skin self-checks using the ABCDE rule.",
      "Daily sunscreen and sun avoidance when possible."
    ],
    followUp: [
      "Regular dermatologist follow-ups after treatment.",
      "Ongoing monitoring for new or recurring lesions."
    ],
    questions: [
      "What stage is this and what does that mean?",
      "Do I need lymph node evaluation?",
      "What follow-up schedule do you recommend?"
    ]
  },
  NV: {
    overview:
      "Melanocytic nevi (moles) are common and usually harmless. Most moles do not turn into cancer.",
    commonSigns: [
      "Small, round or oval spots with even color.",
      "Smooth edges and stable appearance over time."
    ],
    riskFactors: [
      "Genetics and childhood sun exposure.",
      "Having many moles increases monitoring needs."
    ],
    whenToSeekCare: [
      "A mole that changes in size, shape, or color.",
      "Bleeding, itching, or a new mole after age 30."
    ],
    diagnosticEvaluation: [
      "Clinical exam with dermoscopy if needed.",
      "Biopsy for suspicious or changing moles."
    ],
    treatment: [
      "No treatment needed for stable, normal moles.",
      "Removal or biopsy if a mole is changing or symptomatic."
    ],
    selfCare: [
      "Use sun protection to reduce new moles or changes.",
      "Track moles with photos if you have many."
    ],
    followUp: [
      "Routine skin checks, especially if you have many moles.",
      "Seek review if any mole evolves."
    ],
    questions: [
      "Is this mole typical or concerning?",
      "Should I monitor it or remove it?",
      "How often should I get skin checks?"
    ]
  },
  VASC: {
    overview:
      "Vascular lesions are growths made up of blood vessels. Many are benign and stable, but some can bleed or change over time.",
    commonSigns: [
      "Red, purple, or bluish spots that may blanch when pressed.",
      "Can be flat or raised and may vary in size."
    ],
    riskFactors: [
      "Some are present from birth; others appear later.",
      "Certain medications or medical conditions can contribute."
    ],
    whenToSeekCare: [
      "Rapid growth, frequent bleeding, or pain.",
      "Lesions that interfere with function or daily activities."
    ],
    diagnosticEvaluation: [
      "Clinical exam and dermoscopy.",
      "Imaging (like ultrasound) for deeper or complex lesions."
    ],
    treatment: [
      "Observation for stable, asymptomatic lesions.",
      "Laser therapy for cosmetic or symptomatic relief.",
      "Sclerotherapy or surgical options for select cases."
    ],
    selfCare: [
      "Protect the area to reduce bleeding or irritation.",
      "Photograph changes to track growth over time."
    ],
    followUp: [
      "Review if the lesion grows quickly or bleeds often.",
      "Monitor response if treatment is started."
    ],
    questions: [
      "What type of vascular lesion is this?",
      "Do I need imaging or a specialist referral?",
      "What treatment is safest for my case?"
    ]
  }
};
