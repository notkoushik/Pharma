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

export interface ProductItem {
  id: string;
  name: string;
  genericName: string;
  areaId: TherapeuticAreaId;
  areaName: string;
  dosageForm: 'Tablets' | 'Capsules' | 'Gel / Topical' | 'Oral Suspension' | 'Sterile Vial';
  strength: string;
  packSize: string;
  description: string;
  indications: string[];
  keyBenefits: string[];
  prescriptionStatus: string;
  storageCondition: string;
  image: string;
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
      'Musculoskeletal conditions and chronic joint pain affect patients across every age group. Glint Pharmaceuticals delivers WHO-GMP certified orthopedic formulations spanning extended-release anti-inflammatory analgesics with gastro-protection and fast-acting topical gels engineered for targeted relief.',
    clinicalFocus: [
      'Osteoarthritis & rheumatoid joint pain management',
      'Acute musculoskeletal inflammation, sprains & back pain',
      'Gastro-protected long-term analgesic adherence',
    ],
    conditions: ['Osteoarthritis', 'Low Back Pain', 'Cervical Spondylosis', 'Sports Sprains', 'Joint Stiffness'],
    formulations: ['Extended-release capsules', 'Topical analgesic gels', 'Film-coated tablets'],
    partnerCoverage: 'Orthopedic specialty centers, trauma units, physiotherapy clinics & retail pharmacies',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    image: '/images/division-general-surgery.jpg',
    shortDesc: 'Peri-operative antimicrobials, anti-edema enzymes, and post-surgical recovery therapies.',
    overview:
      'Surgical outcomes depend on dependable infection control and rapid tissue recovery. Our General Surgery portfolio equips hospitals and surgical specialists with broad-spectrum beta-lactamase inhibitor antibiotics and oral proteolytic enzyme formulations sourced from certified manufacturing partners.',
    clinicalFocus: [
      'Surgical site infection prophylaxis & acute bacterial therapy',
      'Post-operative edema, swelling & inflammation resolution',
      'Accelerated wound recovery & patient comfort',
    ],
    conditions: ['Post-Op Infections', 'Surgical Edema', 'Skin & Soft Tissue Infections', 'Traumatic Swelling'],
    formulations: ['Film-coated tablets', 'Enteric-coated tablets', 'Sterile injectable vials'],
    partnerCoverage: 'Surgical wards, multi-specialty hospitals & operation theater pharmacies',
  },
  {
    id: 'urology',
    name: 'Urology',
    image: '/images/division-urology.jpg',
    shortDesc: 'Targeted extended-release antimicrobials and urinary tract care formulations.',
    overview:
      'Urinary tract infections and lower urinary tract symptoms demand high tissue-penetrating, evidence-backed formulations. Glint Pharmaceuticals ensures uninterrupted supply of extended-release oral penem therapy and specialized urological medicines trusted by clinicians.',
    clinicalFocus: [
      'Complicated & recurrent urinary tract infections (UTIs)',
      'Resistant gram-positive & gram-negative bacterial coverage',
      'Patient-convenient extended-release once/twice-daily dosing',
    ],
    conditions: ['Acute & Recurrent UTI', 'Prostatitis', 'Pyelonephritis', 'Resistant Bacterial Infections'],
    formulations: ['Extended-release tablets', 'Modified-release capsules', 'Oral solutions'],
    partnerCoverage: 'Urology clinics, tertiary care hospitals & specialty dispensaries',
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    image: '/images/division-nephrology.jpg',
    shortDesc: 'Renal-calibrated nutrition, phosphate balance, and chronic kidney care formulations.',
    overview:
      'Chronic kidney disease requires consistent, traceable, renal-safe therapies. We partner with certified manufacturers to supply keto-analogue nutritional therapy, calcium-free phosphate binders, and supportive formulations backed by strict batch verification.',
    clinicalFocus: [
      'Chronic kidney disease (CKD) nutritional preservation',
      'Hyperphosphatemia & renal bone-mineral balance',
      'Dialysis-adjacent metabolic & hematinic support',
    ],
    conditions: ['Chronic Kidney Disease', 'Hyperphosphatemia', 'Renal Mineral Disorders', 'Dialysis Support'],
    formulations: ['Film-coated tablets', 'Soft gelatin capsules', 'Sterile injectable vials'],
    partnerCoverage: 'Nephrology institutes, dialysis centers & hospital pharmacies',
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    image: '/images/division-general-medicine.jpg',
    shortDesc: 'Essential primary-care medicines covering acid-peptic relief and daily wellness.',
    overview:
      'Our General Medicine division anchors everyday clinical practice with dependable enteric-coated proton pump inhibitors, prokinetic combinations, and core therapeutics that improve patient adherence and day-to-day symptom control.',
    clinicalFocus: [
      'GERD, hyperacidity & functional dyspepsia management',
      'Co-prescription gastro-protection for NSAID & antibiotic therapy',
      'Consistent availability across primary care clinics',
    ],
    conditions: ['GERD & Acid Reflux', 'Peptic Ulcer Disease', 'Dyspepsia & Bloating', 'Gastritis'],
    formulations: ['Sustained-release capsules', 'Tablets & caplets', 'Oral suspensions'],
    partnerCoverage: 'Primary care physicians, community clinics & retail pharmacy networks',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'glincef-cv-500',
    name: 'GLINCEF CV 500',
    genericName: 'Cefuroxime Axetil & Potassium Clavulanate Tablets IP',
    areaId: 'general-surgery',
    areaName: 'General Surgery',
    dosageForm: 'Tablets',
    strength: '500 mg / 125 mg',
    packSize: '1 x 10 Tablets',
    description:
      'Broad-spectrum film-coated cephalosporin and beta-lactamase inhibitor tablet indicated for respiratory, urinary, skin, soft-tissue, and post-surgical bacterial infections.',
    indications: [
      'Surgical site & post-operative bacterial infections',
      'Upper & lower respiratory tract infections',
      'Uncomplicated urinary tract & skin/soft-tissue infections',
    ],
    keyBenefits: [
      'Synergistic beta-lactamase inhibition overcomes resistant strains',
      'Moisture-barrier Alu-Alu blister preserves potency',
      'Manufactured at WHO-GMP certified facility',
    ],
    prescriptionStatus: 'Rx · Schedule H Prescription Drug',
    storageCondition:
      'Store in a cool, dry & dark place below 25°C. Protect from direct sunlight & moisture.',
    image: '/images/med-glincef-cv-500.jpg',
    featured: true,
  },
  {
    id: 'farolight-er',
    name: 'FAROLIGHT ER',
    genericName: 'Faropenem Sodium (ER) Tablets 300 mg',
    areaId: 'urology',
    areaName: 'Urology',
    dosageForm: 'Tablets',
    strength: '300 mg ER',
    packSize: '1 x 10 Tablets',
    description:
      'Extended-release oral penem antimicrobial tablet offering reliable tissue penetration and broad bactericidal coverage for urinary tract and resistant bacterial infections.',
    indications: [
      'Urinary tract infections & bacterial prostatitis',
      'Community-acquired respiratory & ENT infections',
      'Resistant skin & gynecological bacterial infections',
    ],
    keyBenefits: [
      'Extended-release matrix maintains steady therapeutic plasma levels',
      'High stability against extended-spectrum beta-lactamases',
      'Swallow-whole film-coated presentation for patient convenience',
    ],
    prescriptionStatus: 'Rx · Schedule H1 Prescription Drug',
    storageCondition:
      'Store in a cool & dry place below 25°C. Protect from direct light & moisture. Tablet should be swallowed whole; do not chew or crush.',
    image: '/images/med-farolight-er.jpg',
    featured: true,
  },
  {
    id: 'diclolight',
    name: 'DICLOLIGHT',
    genericName: 'Diclofenac Diethylamine, Linseed Oil, Methyl Salicylate, Menthol & Capsaicin Gel',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    dosageForm: 'Gel / Topical',
    strength: '30 gm',
    packSize: '30 gm Tube',
    description:
      'Fast-absorbing multi-action topical analgesic gel combining anti-inflammatory, counter-irritant, and warming soothing actives for rapid relief from neck, shoulder, lower back, sprain, and joint pain.',
    indications: [
      'Lower back pain, neck stiffness & shoulder soreness',
      'Sports sprains, muscular strains & tendonitis',
      'Localized osteoarthritis & joint discomfort',
    ],
    keyBenefits: [
      'Five-active synergistic formula targets pain & stiffness locally',
      'Non-greasy, quick-absorbing gel base with pleasant cooling-warming action',
      'Minimal systemic exposure compared to oral NSAIDs',
    ],
    prescriptionStatus: 'Topical · For External Use Only',
    storageCondition: 'Store in a cool, dry place below 25°C. For external use only.',
    image: '/images/med-diclolight.jpg',
    featured: true,
  },
  {
    id: 'enzolight',
    name: 'ENZOLIGHT',
    genericName: 'Trypsin-Chymotrypsin Tablets',
    areaId: 'general-surgery',
    areaName: 'General Surgery',
    dosageForm: 'Tablets',
    strength: 'Oral Proteolytic Enzyme',
    packSize: '10 x 10 Tablets',
    description:
      'Oral proteolytic enzyme tablet supporting faster resolution of post-surgical edema, inflammation, bruising, and soft-tissue trauma recovery.',
    indications: [
      'Post-operative edema, swelling & incision discomfort',
      'Traumatic soft-tissue inflammation & sprains',
      'Dental, ENT & orthopedic recovery protocols',
    ],
    keyBenefits: [
      'Promotes micro-circulation and clears inflammatory exudates',
      'Well-tolerated adjunct alongside antibiotics & analgesics',
      'Helps shorten recovery time after surgical procedures',
    ],
    prescriptionStatus: 'Rx · Prescription Formulation',
    storageCondition:
      'Store below 25°C in a cool, dry place protected from light and moisture.',
    image: '/images/med-enzolight.jpg',
  },
  {
    id: 'racelight',
    name: 'RACELIGHT',
    genericName: 'Aceclofenac (ER) & Rabeprazole Sodium (EC) Capsules',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    dosageForm: 'Capsules',
    strength: 'ER / EC Combination',
    packSize: '10 x 10 Capsules',
    description:
      'Once-daily extended-release anti-inflammatory analgesic paired with enteric-coated rabeprazole for sustained musculoskeletal pain relief with built-in gastro-protection.',
    indications: [
      'Osteoarthritis, rheumatoid arthritis & ankylosing spondylitis',
      'Acute low back pain & cervical spondylosis',
      'Patients requiring prolonged NSAID therapy with GI protection',
    ],
    keyBenefits: [
      'Extended-release aceclofenac delivers consistent 24-hour pain relief',
      'Enteric-coated rabeprazole shields gastric mucosa from acidity',
      'Improves daily adherence with a single combined capsule',
    ],
    prescriptionStatus: 'Rx · Prescription Formulation',
    storageCondition: 'Store below 25°C in a dry place, protected from moisture.',
    image: '/images/med-racelight.jpg',
  },
  {
    id: 'esolight-d-40',
    name: 'ESOLIGHT D 40',
    genericName: 'Enteric Coated Esomeprazole And Domperidone SR Capsules',
    areaId: 'general-medicine',
    areaName: 'General Medicine',
    dosageForm: 'Capsules',
    strength: '40 mg SR',
    packSize: '10 x 10 Capsules',
    description:
      'Sustained-release acid-suppressing proton pump inhibitor combined with prokinetic domperidone for effective relief from GERD, hyperacidity, nausea, and functional dyspepsia.',
    indications: [
      'Gastroesophageal reflux disease (GERD) & acid reflux',
      'Heartburn, nausea, bloating & delayed gastric emptying',
      'Co-prescription gastro-protection with NSAIDs or antibiotics',
    ],
    keyBenefits: [
      'Dual-action acid suppression and prokinetic motility support',
      'Enteric-coated pellets protect esomeprazole for reliable absorption',
      'Sustained-release profile helps maintain day-long comfort',
    ],
    prescriptionStatus: 'Rx · Prescription Formulation',
    storageCondition: 'Store below 25°C in a cool, dry place away from direct sunlight.',
    image: '/images/med-esolight-d40.jpg',
  },
  {
    id: 'glint-neph-01',
    name: 'Glintketo Alpha',
    genericName: 'Alpha Ketoanalogue Essential Amino Acids',
    areaId: 'nephrology',
    areaName: 'Nephrology',
    dosageForm: 'Tablets',
    strength: '630 mg Equivalent',
    packSize: '10 x 10 Alu-Alu Strip',
    description:
      'Renal nutritional therapy tablet manufactured under strict WHO-GMP protocols to support protein metabolism and nutritional balance in chronic kidney care.',
    indications: [
      'Nutritional therapy in chronic kidney disease (CKD)',
      'Adjunct to protein-restricted renal diets',
    ],
    keyBenefits: [
      'Supports essential amino acid synthesis with minimal nitrogen load',
      'Moisture-resistant Alu-Alu strip packaging',
    ],
    prescriptionStatus: 'Rx · Prescription Formulation',
    storageCondition: 'Store below 25°C, protect from light and humidity.',
    image: '/images/product-box.jpg',
  },
  {
    id: 'glint-neph-02',
    name: 'Glintsev 800',
    genericName: 'Sevelamer Carbonate 800 mg',
    areaId: 'nephrology',
    areaName: 'Nephrology',
    dosageForm: 'Tablets',
    strength: '800 mg',
    packSize: '10 x 10 Blister Pack',
    description:
      'Calcium-free phosphate binder tablet distributed with full batch traceability for dialysis and chronic kidney disease care programs.',
    indications: [
      'Control of serum phosphorus in CKD patients on dialysis',
      'Calcium-free phosphate management protocols',
    ],
    keyBenefits: [
      'Reduces phosphate absorption without adding calcium load',
      'Consistent WHO-GMP batch quality & traceability',
    ],
    prescriptionStatus: 'Rx · Prescription Formulation',
    storageCondition: 'Store below 25°C in original moisture-barrier packaging.',
    image: '/images/product-box.jpg',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'establishment',
    stage: 'Establishment',
    period: 'Foundation',
    title: 'Built on Trust & Quality',
    summary:
      'Glint Pharmaceuticals was established with a singular mission: bridging certified pharmaceutical manufacturers and healthcare providers with transparent, dependable distribution.',
    metric: 'WHO-GMP Partner Base',
  },
  {
    id: 'market-development',
    stage: 'Market Development',
    period: 'Expansion Phase I',
    title: 'Strategic Therapeutic Positioning',
    summary:
      'Expanded scientific engagement across Orthopedic, General Surgery, Urology, Nephrology, and General Medicine segments with specialist prescribers.',
    metric: '5 Core Specialties',
  },
  {
    id: 'network-expansion',
    stage: 'Network Expansion',
    period: 'Expansion Phase II',
    title: 'Regional Supply Resilience',
    summary:
      'Established temperature-controlled regional hubs and real-time batch tracking to guarantee uninterrupted inventory across hospitals and pharmacies.',
    metric: '99.2% On-Time Fulfillment',
  },
  {
    id: 'continued-growth',
    stage: 'Continued Growth',
    period: 'Present & Future',
    title: 'Advancing Accessible Healthcare',
    summary:
      'Continuously onboarding specialized formulations and forging long-term manufacturing alliances to deliver quality medicines where patients need them most.',
    metric: '250+ Healthcare Partners',
  },
];
