export type TherapeuticAreaId =
  | 'orthopedic'
  | 'general-surgery'
  | 'urology'
  | 'nephrology'
  | 'general-medicine';

export interface TherapeuticArea {
  id: TherapeuticAreaId;
  name: string;
  image: string;
  shortDesc: string;
  overview: string;
  clinicalFocus: string[];
  conditions: string[];
  formulations: string[];
  partnerCoverage: string;
}

export interface CompositionItem {
  ingredient: string;
  amount?: string;
  note?: string;
}

/** Manufacturer details exactly as printed on the product pack. */
export interface Manufacturer {
  name: string;
  address: string;
  licence: string;
  certification: string;
}

/** Date the product details below were last updated. */
export const PRODUCT_INFO_UPDATED = '26 December 2026';

const SCHEDULE_H_CAUTION =
  'Schedule H prescription drug. Not to be sold by retail without the prescription of a Registered Medical Practitioner.';

const KEEP_FROM_CHILDREN = 'Keep the medicine out of reach of children.';

const LIFEVISION_HEALTHCARE: Manufacturer = {
  name: 'Lifevision Healthcare',
  address: 'Plot No. 138-139-140-141-142, E.P.I.P., Phase-1, Jharmajri, Baddi, Distt. Solan (H.P.) 174 103',
  licence: 'MNB/09/804 & MB/09/805',
  certification: 'WHO-GMP Certified',
};

const ULTRA_DRUGS = {
  name: 'Ultra Drugs Pvt. Ltd.',
  address: 'Plot No. 1315-1318, VPO Manpura, Baddi-Nalagarh Road, Distt. Solan (H.P.) 174101',
  licence: 'MNB/07/537 & MB/07/538',
};

export interface ProductItem {
  id: string;
  name: string;
  genericName: string;
  areaId: TherapeuticAreaId;
  areaName: string;
  areaIds: TherapeuticAreaId[];
  dosageForm: 'Tablets' | 'Capsules' | 'Gel / Topical' | 'Oral Suspension' | 'Sterile Vial';
  /** Omit when the strength has not been confirmed from the pack. */
  strength?: string;
  packSize: string;
  /** Wording that introduces the composition on the pack, e.g. "Each film coated tablet contains". */
  compositionBasis?: string;
  composition: CompositionItem[];
  colours?: string;
  dosage: string;
  /** Omit when the manufacturer has not been confirmed from the pack. */
  manufacturer?: Manufacturer;
  /** Product-specific safety warning, shown wherever the product is listed. */
  safetyAlert?: string;
  cautions: string[];
  description: string;
  /** What each active does, shown under the description on the product page. */
  activeRoles?: { name: string; role: string }[];
  indications: string[];
  keyBenefits: string[];
  prescriptionStatus: string;
  storageCondition: string;
  image: string;
  /** Vivid and dark ends of the ribbon printed on this product's carton. */
  ribbon: [vivid: string, dark: string];
  featured?: boolean;
}

export interface JourneyMilestone {
  id: string;
  stage: string;
  period: string;
  title: string;
  summary: string;
  metric: string;
}

export const THERAPEUTIC_AREAS: TherapeuticArea[] = [
  {
    id: 'orthopedic',
    name: 'Orthopedic',
    image: '/images/division-orthopedic.jpg',
    shortDesc: 'Bone, joint, and musculoskeletal therapies supporting mobility and pain-free recovery.',
    overview:
      'Musculoskeletal conditions and chronic joint pain affect patients across every age group. Glint Pharmaceuticals markets Quality-Assured Orthopedic formulations spanning anti-inflammatory analgesics with Proton Pump Inhibitors, Proteolytic Enzyme Therapy, topical gels, and targeted antimicrobial support.',
    clinicalFocus: [
      'Osteoarthritis & rheumatoid joint pain management',
      'Acute musculoskeletal inflammation, sprains & back pain',
      'Proton Pump Inhibitor (PPI) co-therapy for long-term analgesic adherence',
    ],
    conditions: ['Osteoarthritis', 'Low Back Pain', 'Cervical Spondylosis', 'Sports Sprains', 'Joint Stiffness'],
    formulations: ['Extended-release capsules', 'Topical analgesic gels', 'Film-coated & enteric tablets'],
    partnerCoverage: 'Orthopedic specialty centers, trauma units, physiotherapy clinics & pharmacies',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    image: '/images/division-general-surgery.jpg',
    shortDesc: 'Peri-operative antimicrobials, Proteolytic Enzyme Therapy, and post-surgical recovery care.',
    overview:
      'Surgical outcomes depend on dependable infection control and rapid tissue recovery. Our General Surgery portfolio supports hospitals and surgical specialists with broad-spectrum antimicrobials, oral Proteolytic Enzyme Therapy, and Proton Pump Inhibitors.',
    clinicalFocus: [
      'Surgical site infection prophylaxis & acute bacterial therapy',
      'Post-operative edema, swelling & inflammation resolution',
      'Peri-operative Proton Pump Inhibitor (PPI) support & patient comfort',
    ],
    conditions: ['Post-Op Infections', 'Surgical Edema', 'Skin & Soft Tissue Infections', 'Traumatic Swelling'],
    formulations: ['Extended-release tablets', 'Film-coated & enteric tablets', 'Sustained-release capsules'],
    partnerCoverage: 'Surgical wards, multi-specialty hospitals & clinical practices',
  },
  {
    id: 'urology',
    name: 'Urology',
    image: '/images/division-urology.jpg',
    shortDesc: 'Targeted extended-release antimicrobials and urinary tract care formulations.',
    overview:
      'Urinary tract infections and lower urinary tract conditions demand high tissue-penetrating, evidence-backed formulations. Glint Pharmaceuticals provides focused access to extended-release oral penem therapy, cephalosporin combinations, Proteolytic Enzyme Therapy, and Proton Pump Inhibitors.',
    clinicalFocus: [
      'Complicated & recurrent urinary tract infections (UTIs)',
      'Resistant gram-positive & gram-negative bacterial coverage',
      'Adjunct recovery & Proton Pump Inhibitor (PPI) support during antimicrobial courses',
    ],
    conditions: ['Acute & Recurrent UTI', 'Prostatitis', 'Pyelonephritis', 'Resistant Bacterial Infections'],
    formulations: ['Extended-release tablets', 'Film-coated & enteric tablets', 'Sustained-release capsules'],
    partnerCoverage: 'Urology clinics, tertiary care hospitals & specialty pharmacies',
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    image: '/images/division-nephrology.jpg',
    shortDesc: 'Antimicrobials, Proteolytic Enzyme Therapy, and Proton Pump Inhibitors for Nephrology practice.',
    overview:
      'Glint Pharmaceuticals supports Nephrology specialists with reliable, Quality-Verified formulations covering urinary and systemic infection management, Proteolytic Enzyme Therapy, and Proton Pump Inhibitors.',
    clinicalFocus: [
      'Urinary & systemic infection management support',
      'Tissue swelling & inflammatory recovery with Proteolytic Enzyme Therapy',
      'Acid-peptic care with Proton Pump Inhibitors (PPIs) under specialist supervision',
    ],
    conditions: ['Urinary Tract Infections', 'Systemic Bacterial Care', 'Post-Procedure Swelling', 'Acid-Peptic Care'],
    formulations: ['Extended-release tablets', 'Film-coated & enteric tablets', 'Sustained-release capsules'],
    partnerCoverage: 'Nephrology clinics, dialysis centers & hospital pharmacies',
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    image: '/images/division-general-medicine.jpg',
    shortDesc: 'Essential primary-care medicines covering infection, pain relief, and acid-peptic care.',
    overview:
      'Our General Medicine division anchors everyday clinical practice with dependable Quality formulations spanning Proteolytic Enzyme Therapy, topical and oral pain relief, broad-spectrum antimicrobials, and enteric-coated Proton Pump Inhibitors.',
    clinicalFocus: [
      'GERD, hyperacidity & functional dyspepsia management',
      'Acute community bacterial infection care',
      'Everyday musculoskeletal pain & inflammation relief',
    ],
    conditions: ['GERD & Acid Reflux', 'Bacterial Infections', 'Joint & Muscle Pain', 'Dyspepsia & Gastritis'],
    formulations: ['Sustained-release capsules', 'Film-coated & extended-release tablets', 'Topical analgesic gels'],
    partnerCoverage: 'Primary care physicians, community clinics & retail pharmacies',
  },
];

/**
 * Exact division-wise product ordering per client specification:
 * - Orthopedic & General Medicine: ENZOLIGHT, DICLOLIGHT, RACELIGHT, GLINCEF CV 500, ESOLIGHT D 40, FAROLIGHT ER
 * - General Surgery: FAROLIGHT ER, GLINCEF CV 500, ENZOLIGHT, ESOLIGHT D 40
 * - Urology & Nephrology: FAROLIGHT ER, GLINCEF CV 500, ENZOLIGHT, ESOLIGHT D 40
 */
export const DIVISION_PRODUCT_ORDER: Record<TherapeuticAreaId, string[]> = {
  orthopedic: [
    'enzolight',
    'diclolight',
    'racelight',
    'glincef-cv-500',
    'esolight-d-40',
    'farolight-er',
  ],
  'general-medicine': [
    'enzolight',
    'diclolight',
    'racelight',
    'glincef-cv-500',
    'esolight-d-40',
    'farolight-er',
  ],
  'general-surgery': [
    'farolight-er',
    'glincef-cv-500',
    'enzolight',
    'esolight-d-40',
  ],
  urology: [
    'farolight-er',
    'glincef-cv-500',
    'enzolight',
    'esolight-d-40',
  ],
  nephrology: [
    'farolight-er',
    'glincef-cv-500',
    'enzolight',
    'esolight-d-40',
  ],
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'enzolight',
    name: 'ENZOLIGHT',
    genericName: 'Trypsin-Chymotrypsin Tablets',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    areaIds: ['orthopedic', 'general-medicine', 'general-surgery', 'urology', 'nephrology'],
    dosageForm: 'Tablets',
    strength: '1,00,000 Armour Units (Approx. 6:1)',
    packSize: '10 x 10 Tablets',
    compositionBasis: 'Each enteric coated tablet contains',
    composition: [
      {
        ingredient: 'Trypsin-Chymotrypsin',
        amount: '1,00,000 Armour Units',
        note: 'enzymatic activity supplied by a purified concentrate with specific trypsin and chymotrypsin activity in a ratio of approximately 6:1',
      },
    ],
    colours: 'Ponceau 4R, Sunset Yellow FCF',
    dosage: 'As directed by the Physician.',
    manufacturer: LIFEVISION_HEALTHCARE,
    cautions: [SCHEDULE_H_CAUTION, KEEP_FROM_CHILDREN],
    description:
      'Enteric-coated Proteolytic Enzyme Therapy tablet (1,00,000 Armour Units, Trypsin & Chymotrypsin ~6:1) supporting faster resolution of edema, inflammation, bruising, and post-surgical recovery.',
    indications: [
      'Post-operative edema, swelling & incision discomfort',
      'Traumatic soft-tissue inflammation & sprains',
      'Orthopedic, surgical, dental & ENT recovery protocols',
    ],
    keyBenefits: [
      'Purified enzyme concentrate with ~6:1 Trypsin-Chymotrypsin ratio',
      'Well-tolerated adjunct alongside antibiotics & analgesics',
      'Helps support faster resolution of localized swelling',
    ],
    prescriptionStatus: 'Rx · Schedule H Prescription Drug',
    storageCondition:
      'Store in a dry & dark place below 25°C.',
    image: '/images/pack-enzolight.webp',
    ribbon: ['#C8622E', '#5E2B22'],
    featured: true,
  },
  {
    id: 'diclolight',
    name: 'DICLOLIGHT',
    genericName: 'Diclofenac Diethylamine, Linseed Oil, Methyl Salicylate, Menthol & Capsaicin Gel',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    areaIds: ['orthopedic', 'general-medicine'],
    dosageForm: 'Gel / Topical',
    // TO CONFIRM from the carton back: percentage of each active, storage instructions, schedule,
    // manufacturer, licence number and cautions. Only the carton front has been checked.
    packSize: '30 gm Tube',
    composition: [
      { ingredient: 'Diclofenac Diethylamine' },
      { ingredient: 'Linseed Oil' },
      { ingredient: 'Methyl Salicylate' },
      { ingredient: 'Menthol' },
      { ingredient: 'Capsaicin' },
    ],
    dosage: 'Follow the directions printed on the carton.',
    cautions: ['For external use only.', 'Read the cautions printed on the carton before use.'],
    description:
      'Diclofenac Gel is a topical pain-relieving and anti-inflammatory medicine (NSAID). It is applied externally to reduce localized pain, inflammation and swelling.',
    indications: [
      'Osteoarthritis',
      'Low back pain & joint pain',
      'Sports injuries: sprains and strains',
    ],
    keyBenefits: [
      'Five-active synergistic formula targets pain & stiffness locally',
      'Non-greasy, quick-absorbing gel base with cooling-warming action',
      'Minimal systemic exposure compared to oral NSAIDs',
    ],
    prescriptionStatus: 'Topical · For External Use Only',
    storageCondition: 'Follow the storage instructions printed on the carton.',
    image: '/images/pack-diclolight.webp',
    ribbon: ['#1B8CCB', '#26306F'],
    featured: true,
  },
  {
    id: 'racelight',
    name: 'RACELIGHT',
    genericName: 'Aceclofenac (ER) & Rabeprazole Sodium (EC) Capsules',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    areaIds: ['orthopedic', 'general-medicine'],
    dosageForm: 'Capsules',
    strength: '200 mg ER / 20 mg EC',
    packSize: '10 x 10 Capsules',
    compositionBasis: 'Each hard gelatin capsule contains',
    composition: [
      { ingredient: 'Aceclofenac IP', amount: '200 mg', note: 'as extended release pellets' },
      { ingredient: 'Rabeprazole Sodium IP', amount: '20 mg', note: 'as enteric coated tablet' },
    ],
    colours: 'Red Oxide of Iron, Titanium Dioxide IP',
    dosage: 'As directed by the Physician.',
    manufacturer: LIFEVISION_HEALTHCARE,
    // TO CONFIRM with the manufacturer: CDSCO's 2019 order asks for acute kidney injury to be listed
    // for proton pump inhibitors. The strip checked does not print this caution. If it applies, add
    // it as `safetyAlert`, as for ESOLIGHT D 40.
    cautions: [
      SCHEDULE_H_CAUTION,
      'Capsule should be swallowed whole, not to be chewed or crushed.',
      KEEP_FROM_CHILDREN,
    ],
    description:
      'Aceclofenac 200 mg Extended Release is a non-steroidal anti-inflammatory drug (NSAID) used to relieve pain, inflammation, and swelling. Rabeprazole is a Proton Pump Inhibitor (PPI) medicine that reduces stomach acid production.',
    indications: [
      'Osteoarthritis, rheumatoid arthritis & ankylosing spondylitis',
      'Acute low back pain & cervical spondylosis',
      'Prolonged NSAID therapy requiring Proton Pump Inhibitor (PPI) acid suppression',
    ],
    keyBenefits: [
      'Aceclofenac 200 mg Extended Release relieves pain, inflammation, and swelling',
      'Rabeprazole 20 mg (EC) is a Proton Pump Inhibitor (PPI) that reduces stomach acid production',
      'Swallow-whole capsule supports simple daily adherence',
    ],
    prescriptionStatus: 'Rx · Schedule H Prescription Drug',
    storageCondition:
      'Store below 25°C. Protect from light & moisture.',
    image: '/images/pack-racelight.webp',
    ribbon: ['#AD2B60', '#243A78'],
  },
  {
    id: 'glincef-cv-500',
    name: 'GLINCEF CV 500',
    genericName: 'Cefuroxime Axetil & Potassium Clavulanate Tablets IP',
    areaId: 'general-surgery',
    areaName: 'General Surgery',
    areaIds: ['orthopedic', 'general-medicine', 'general-surgery', 'urology', 'nephrology'],
    dosageForm: 'Tablets',
    strength: '500 mg / 125 mg',
    packSize: '1 x 10 Tablets',
    compositionBasis: 'Each film coated tablet contains',
    composition: [
      { ingredient: 'Cefuroxime Axetil IP', amount: '500 mg', note: 'eq. to Anhydrous Cefuroxime' },
      { ingredient: 'Potassium Clavulanate Diluted IP', amount: '125 mg', note: 'eq. to Clavulanic Acid' },
    ],
    colours: 'Titanium Dioxide IP',
    dosage: 'As directed by the Physician.',
    manufacturer: { ...ULTRA_DRUGS, certification: 'WHO-GMP Certified' },
    cautions: [SCHEDULE_H_CAUTION, KEEP_FROM_CHILDREN],
    description:
      'Cefuroxime 500 mg + Clavulanic Acid 125 mg is a combination antibiotic used to treat certain bacterial infections.',
    activeRoles: [
      {
        name: 'Cefuroxime',
        role: 'A second-generation cephalosporin antibiotic that inhibits bacterial cell-wall synthesis.',
      },
      {
        name: 'Clavulanic Acid',
        role: 'A beta-lactamase inhibitor that protects cefuroxime against certain beta-lactamase enzymes.',
      },
    ],
    indications: [
      'Surgical site & post-operative bacterial infections',
      'Upper & lower respiratory tract infections',
      'Uncomplicated urinary tract & skin/soft-tissue infections',
    ],
    keyBenefits: [
      'Synergistic beta-lactamase inhibition overcomes resistant strains',
      'Moisture-barrier Alu-Alu blister preserves potency',
      'Manufactured by a WHO-GMP Certified company, as stated on the pack',
    ],
    prescriptionStatus: 'Rx · Schedule H Prescription Drug',
    storageCondition:
      'Store in a cool, dry & dark place below 25°C. Protect from direct sunlight & moisture.',
    image: '/images/pack-glincef-cv-500.webp',
    ribbon: ['#B5704A', '#6B3357'],
    featured: true,
  },
  {
    id: 'esolight-d-40',
    name: 'ESOLIGHT D 40',
    genericName: 'Enteric Coated Esomeprazole And Domperidone SR Capsules',
    areaId: 'general-medicine',
    areaName: 'General Medicine',
    areaIds: ['orthopedic', 'general-medicine', 'general-surgery', 'urology', 'nephrology'],
    dosageForm: 'Capsules',
    strength: '40 mg EC / 30 mg SR',
    packSize: '10 x 10 Capsules',
    compositionBasis: 'Each hard gelatin capsule contains',
    composition: [
      {
        ingredient: 'Esomeprazole Magnesium Trihydrate IP',
        amount: '40 mg',
        note: 'eq. to Esomeprazole, as enteric coated pellets',
      },
      { ingredient: 'Domperidone IP', amount: '30 mg', note: 'as sustained release pellets' },
    ],
    colours: 'Titanium Dioxide IP, Sunset Yellow FCF',
    dosage: 'As directed by the Physician.',
    manufacturer: {
      name: 'Ultra Drugs Pvt. Ltd. (Unit-II)',
      address: 'HS No. 211, K. No. 77/1, 78/1, Vill. Katha, Baddi, Distt. Solan (H.P.) 173205',
      licence: 'MNB/17/1004 & MB/17/1005',
      certification: 'WHO-GMP Certified',
    },
    safetyAlert: 'May cause acute kidney injury.',
    cautions: [
      SCHEDULE_H_CAUTION,
      'Capsule should be swallowed whole, not to be opened, chewed or crushed.',
      KEEP_FROM_CHILDREN,
    ],
    description:
      'Enteric-coated Proton Pump Inhibitor (Esomeprazole 40 mg EC pellets) combined with prokinetic Domperidone IP 30 mg (SR pellets) that reduces stomach acid production for effective relief from GERD, hyperacidity, nausea, and dyspepsia.',
    indications: [
      'Gastroesophageal reflux disease (GERD) & acid reflux',
      'Heartburn, nausea, bloating & delayed gastric emptying',
      'Co-prescription Proton Pump Inhibitor (PPI) therapy with NSAIDs or antibiotics',
    ],
    keyBenefits: [
      'Dual-action acid suppression and prokinetic motility support',
      'Enteric-coated & sustained-release pellets for reliable day-long relief',
      'Moisture-barrier Alu-Alu blister preserves stability',
    ],
    prescriptionStatus: 'Rx · Schedule H Prescription Drug',
    storageCondition:
      'Store in a cool, dry & dark place below 25°C. Protect from direct sunlight, heat & moisture.',
    image: '/images/pack-esolight-d40.webp',
    ribbon: ['#0C86C2', '#26306F'],
  },
  {
    id: 'farolight-er',
    name: 'FAROLIGHT ER',
    genericName: 'Faropenem Sodium (ER) Tablets 300 mg',
    areaId: 'urology',
    areaName: 'Urology',
    areaIds: ['orthopedic', 'general-medicine', 'general-surgery', 'urology', 'nephrology'],
    dosageForm: 'Tablets',
    strength: '300 mg ER',
    packSize: '1 x 10 Tablets',
    compositionBasis: 'Each film coated extended release tablet contains',
    composition: [{ ingredient: 'Faropenem Sodium', amount: '300 mg', note: 'eq. to Faropenem' }],
    colours: 'Red Oxide of Iron',
    dosage: 'As directed by the Physician.',
    // The carton prints "A GMP, ISO 9001:2015 Certified Co.", not WHO-GMP.
    manufacturer: { ...ULTRA_DRUGS, certification: 'GMP, ISO 9001:2015 Certified' },
    cautions: [
      'Schedule H1 prescription drug. It is dangerous to take this preparation except in accordance with the medical advice. Not to be sold by retail without the prescription of a Registered Medical Practitioner.',
      'Tablet should be swallowed whole, not to be chewed or crushed.',
      KEEP_FROM_CHILDREN,
    ],
    description:
      'Faropenem is an oral beta-lactam antibiotic of the penem class, known for its broad-spectrum antibacterial activity against Gram-positive & Gram-negative pathogens. Faropenem is safe, effective & well tolerated in UTI, LRTI & SSTI.',
    indications: [
      'Urinary tract infections (UTI)',
      'Lower respiratory tract infections (LRTI)',
      'Skin & soft tissue infections (SSTI)',
    ],
    keyBenefits: [
      'Extended-release matrix maintains steady therapeutic plasma levels',
      'High stability against extended-spectrum beta-lactamases',
      'Swallow-whole film-coated presentation for patient convenience',
    ],
    prescriptionStatus: 'Rx · Schedule H1 Prescription Drug',
    storageCondition:
      'Store in a cool & dry place below 25°C. Protect from direct light & moisture.',
    image: '/images/pack-farolight-er.webp',
    ribbon: ['#BF2F74', '#2B2E66'],
  },
];

export const getProductsForArea = (areaId: TherapeuticAreaId): ProductItem[] => {
  const order = DIVISION_PRODUCT_ORDER[areaId] ?? [];
  return order
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is ProductItem => Boolean(p));
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'establishment',
    stage: 'Establishment',
    period: 'Foundation',
    title: 'Built on Trust & Quality',
    summary:
      'Glint Pharmaceuticals was established in Hyderabad with a singular focus: bringing Quality-Assured Pharmaceutical formulations to HealthCare Professionals through transparent, ethical Marketing.',
    metric: 'Established in Hyderabad',
  },
  {
    id: 'market-development',
    stage: 'Market Development',
    period: 'Growth Phase I',
    title: 'Strategic Therapeutic Positioning',
    summary:
      'Expanded scientific engagement across Orthopedic, General Surgery, Urology, Nephrology, and General Medicine segments with specialist prescribers.',
    metric: '5 Core Specialties',
  },
  {
    id: 'network-expansion',
    stage: 'Network Expansion',
    period: 'Growth Phase II',
    title: 'Regional Market Reach',
    summary:
      'Strengthened Quality handling, batch traceability, and responsive medical support serving Hospitals, Clinics, and Pharmacies.',
    metric: 'Hyderabad Head Office',
  },
  {
    id: 'continued-growth',
    stage: 'Continued Growth',
    period: 'Present & Future',
    title: 'Advancing Accessible HealthCare',
    summary:
      'Continuously onboarding specialized formulations to make Quality Medicines reliably accessible where patients need them most.',
    metric: 'Expanding Regional Network',
  },
];
