export type TherapeuticAreaId =
  | 'orthopedic'
  | 'general-surgery'
  | 'urology'
  | 'nephrology'
  | 'general-medicine';

export interface TherapeuticArea {
  id: TherapeuticAreaId;
  name: string;
  shortDesc: string;
  overview: string;
  clinicalFocus: string[];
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
    shortDesc: 'Targeted bone, joint, and musculoskeletal therapies supporting mobility and post-trauma recovery.',
    overview:
      'Glint Pharmaceuticals supplies WHO-GMP certified orthopedic formulations spanning anti-inflammatory analgesics, topical pain-relief gels, and gastro-protected therapy for bone and joint care.',
    clinicalFocus: [
      'Osteoarthritis & chronic joint pain management',
      'Acute musculoskeletal inflammation & spasm relief',
      'Topical relief for neck, back & joint discomfort',
    ],
    formulations: ['Extended-release capsules', 'Topical analgesic gels', 'Film-coated tablets'],
    partnerCoverage: 'Orthopedic specialty centers, trauma units & retail pharmacies',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    shortDesc: 'Peri-operative antimicrobials, anti-edema enzymes, and post-surgical recovery formulations.',
    overview:
      'Our General Surgery portfolio delivers dependable broad-spectrum antibiotics and post-operative proteolytic enzyme therapies supporting surgical care and tissue recovery.',
    clinicalFocus: [
      'Surgical site infection prophylaxis & treatment',
      'Post-operative pain & tissue edema resolution',
      'Peri-operative wound healing & recovery',
    ],
    formulations: ['Film-coated tablets', 'Enteric-coated tablets', 'Sterile injectable vials'],
    partnerCoverage: 'Surgical wards, multi-specialty hospitals & operation theater pharmacies',
  },
  {
    id: 'urology',
    name: 'Urology',
    shortDesc: 'Evidence-aligned therapies for urinary tract care, BPH management, and stone prevention.',
    overview:
      'We partner with specialized manufacturers to ensure steady availability of extended-release penem antibiotics, alpha-blockers, and targeted urinary tract formulations trusted by urology departments.',
    clinicalFocus: [
      'Complicated & recurrent urinary tract infections',
      'Benign prostatic hyperplasia (BPH) symptom relief',
      'Renal calculi dissolution & urinary alkalinization',
    ],
    formulations: ['Extended-release tablets', 'Modified-release capsules', 'Oral solutions'],
    partnerCoverage: 'Urology clinics, tertiary care centers & specialty dispensaries',
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    shortDesc: 'Renal-safe electrolyte, anemia, and chronic kidney care formulations with strict batch quality.',
    overview:
      'Supporting nephrology teams with dependable access to phosphate binders, keto-analogue nutritional therapy, and renal-calibrated supportive medicines backed by cold-chain integrity.',
    clinicalFocus: [
      'Chronic kidney disease (CKD) nutritional support',
      'Renal bone & phosphate balance management',
      'Dialysis-adjacent metabolic & hematinic care',
    ],
    formulations: ['Film-coated tablets', 'Soft gelatin capsules', 'Sterile injectable vials'],
    partnerCoverage: 'Nephrology institutes, dialysis centers & hospital pharmacies',
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    shortDesc: 'Essential primary-care medicines covering acid-peptic care, infection, and daily wellness.',
    overview:
      'Our General Medicine division ensures consistent regional availability of foundational therapeutics including enteric-coated proton pump inhibitors, gastro-protectives, and oral antimicrobials.',
    clinicalFocus: [
      'Acid-peptic & gastrointestinal symptom control',
      'Acute febrile & community infection management',
      'Metabolic wellness & micronutrient restoration',
    ],
    formulations: ['Sustained-release capsules', 'Tablets & caplets', 'Oral suspensions'],
    partnerCoverage: 'Primary care physicians, community clinics & pharmacy networks',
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
      'Broad-spectrum film-coated cephalosporin and beta-lactamase inhibitor tablet indicated for respiratory, urinary, skin, and post-surgical bacterial infections.',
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
      'Extended-release oral penem antimicrobial tablet offering reliable tissue penetration for urinary tract and resistant bacterial infections.',
    storageCondition:
      'Store in a cool & dry place below 25°C. Protect from direct light & moisture. Swallow whole; do not chew or crush.',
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
      'Fast-absorbing multi-action topical analgesic gel formulated for rapid relief from neck, shoulder, lower back, sprain, and joint pain.',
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
      'Proteolytic enzyme tablet supporting faster resolution of post-surgical edema, inflammation, and soft-tissue trauma recovery.',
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
      'Once-daily extended-release anti-inflammatory analgesic paired with enteric-coated rabeprazole for sustained musculoskeletal relief with gastro-protection.',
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
      'Sustained-release acid-suppressing proton pump inhibitor combined with prokinetic support for effective GERD, acidity, and dyspepsia management.',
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
      'Renal nutritional therapy tablet manufactured under strict WHO-GMP protocols for chronic kidney care support.',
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
      'Calcium-free phosphate binder tablet distributed with full batch traceability for dialysis and CKD programs.',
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
