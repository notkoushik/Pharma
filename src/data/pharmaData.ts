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
  dosageForm: 'Tablets' | 'Capsules' | 'Oral Suspension' | 'Gel / Topical' | 'Sterile Vial';
  strength: string;
  packSize: string;
  description: string;
  storageCondition: string;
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
      'Glint Pharmaceuticals supplies WHO-GMP certified orthopedic formulations spanning anti-inflammatory analgesics, calcium-vitamin D3 supplementation, and cartilage-protective therapies for bone and joint care.',
    clinicalFocus: [
      'Osteoarthritis & chronic joint pain management',
      'Bone mineralization & fracture recovery support',
      'Acute musculoskeletal inflammation & spasm relief',
    ],
    formulations: ['Film-coated tablets', 'Sustained-release capsules', 'Topical analgesic gels'],
    partnerCoverage: 'Orthopedic specialty centers, trauma units & retail pharmacies',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    shortDesc: 'Peri-operative antimicrobials, hemostatics, and post-surgical recovery formulations.',
    overview:
      'Our General Surgery portfolio delivers hospital-ready sterile injectables, broad-spectrum prophylactic antibiotics, and post-operative pain & enzymatic anti-edema therapies with uninterrupted supply.',
    clinicalFocus: [
      'Surgical site infection prophylaxis',
      'Post-operative pain & tissue edema resolution',
      'Peri-operative gastro-protection & recovery',
    ],
    formulations: ['Sterile injectable vials', 'Enteric-coated tablets', 'Dispersible tablets'],
    partnerCoverage: 'Surgical wards, multi-specialty hospitals & operation theater pharmacies',
  },
  {
    id: 'urology',
    name: 'Urology',
    shortDesc: 'Evidence-aligned therapies for urinary tract care, BPH management, and stone prevention.',
    overview:
      'We partner with specialized manufacturers to ensure steady availability of alpha-blockers, alkalizers, and targeted urinary tract formulations trusted by urology departments.',
    clinicalFocus: [
      'Benign prostatic hyperplasia (BPH) symptom relief',
      'Renal calculi dissolution & urinary alkalinization',
      'Complicated & recurrent urinary tract care',
    ],
    formulations: ['Modified-release capsules', 'Oral solutions', 'Film-coated tablets'],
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
    shortDesc: 'Essential primary-care medicines covering fever, infection, metabolic, and daily wellness.',
    overview:
      'Our General Medicine division ensures consistent regional availability of foundational therapeutics including antipyretics, gastro-protectives, multivitamins, and oral antimicrobials.',
    clinicalFocus: [
      'Acute febrile & community infection management',
      'Acid-peptic & gastrointestinal symptom control',
      'Metabolic wellness & micronutrient restoration',
    ],
    formulations: ['Tablets & caplets', 'Oral suspensions', 'Sustained-release capsules'],
    partnerCoverage: 'Primary care physicians, community clinics & pharmacy networks',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'glint-ortho-01',
    name: 'Glintflex P',
    genericName: 'Aceclofenac 100 mg + Paracetamol 325 mg',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    dosageForm: 'Tablets',
    strength: '100 mg / 325 mg',
    packSize: '10 x 10 Alu-Alu Blister',
    description:
      'Dual-action analgesic and anti-inflammatory tablet distributed for joint stiffness, sprains, and orthopedic recovery.',
    storageCondition: 'Store below 25°C in a dry place, protected from moisture.',
    featured: true,
  },
  {
    id: 'glint-surg-01',
    name: 'Glintcef S 1.5',
    genericName: 'Ceftriaxone 1000 mg + Sulbactam 500 mg',
    areaId: 'general-surgery',
    areaName: 'General Surgery',
    dosageForm: 'Sterile Vial',
    strength: '1.5 g',
    packSize: 'Single Vial + Sterile Water',
    description:
      'Hospital-grade beta-lactamase inhibitor combination injectable used in surgical prophylaxis and post-operative care.',
    storageCondition: 'Store below 25°C. Reconstitute immediately prior to clinical administration.',
    featured: true,
  },
  {
    id: 'glint-uro-01',
    name: 'Glintflow D',
    genericName: 'Tamsulosin 0.4 mg + Dutasteride 0.5 mg',
    areaId: 'urology',
    areaName: 'Urology',
    dosageForm: 'Capsules',
    strength: '0.4 mg / 0.5 mg',
    packSize: '10 x 10 Alu-Alu Blister',
    description:
      'Combined modified-release urological capsule supporting urinary flow improvement and prostate volume management.',
    storageCondition: 'Store below 25°C away from direct sunlight.',
    featured: true,
  },
  {
    id: 'glint-ortho-02',
    name: 'Glintcal D3 Max',
    genericName: 'Calcium Citrate Malate 1000 mg + Vitamin D3 1000 IU',
    areaId: 'orthopedic',
    areaName: 'Orthopedic',
    dosageForm: 'Tablets',
    strength: '1000 mg / 1000 IU',
    packSize: '10 x 15 Strip Pack',
    description:
      'High-bioavailability bone mineralization tablet supporting fracture healing and musculoskeletal strength.',
    storageCondition: 'Store in a cool, dry place below 25°C.',
  },
  {
    id: 'glint-surg-02',
    name: 'Glintzyme Forte',
    genericName: 'Trypsin 48 mg + Bromelain 90 mg + Rutoside 100 mg',
    areaId: 'general-surgery',
    areaName: 'General Surgery',
    dosageForm: 'Tablets',
    strength: '48 / 90 / 100 mg',
    packSize: '10 x 10 Enteric Blister',
    description:
      'Enteric-coated proteolytic enzyme combination formulated to support post-surgical edema reduction and wound healing.',
    storageCondition: 'Store below 25°C in moisture-resistant blister packaging.',
  },
  {
    id: 'glint-uro-02',
    name: 'Glintalk Citrate',
    genericName: 'Potassium Magnesium Citrate 978 mg / 5 mL',
    areaId: 'urology',
    areaName: 'Urology',
    dosageForm: 'Oral Suspension',
    strength: '978 mg / 5 mL',
    packSize: '200 mL Amber Bottle',
    description:
      'Balanced urinary alkalizer solution supporting renal stone prophylaxis and urinary tract comfort.',
    storageCondition: 'Store in a cool place below 25°C; keep tightly capped.',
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
  },
  {
    id: 'glint-gm-01',
    name: 'Glintpraz DSR',
    genericName: 'Pantoprazole 40 mg + Domperidone 30 mg SR',
    areaId: 'general-medicine',
    areaName: 'General Medicine',
    dosageForm: 'Capsules',
    strength: '40 mg / 30 mg',
    packSize: '10 x 10 Alu-Alu Blister',
    description:
      'Sustained-release gastro-protective capsule combining reliable acid suppression with prokinetic relief for daily care.',
    storageCondition: 'Store below 25°C away from direct sunlight.',
  },
  {
    id: 'glint-gm-02',
    name: 'Glintclav 625',
    genericName: 'Amoxicillin 500 mg + Clavulanate 125 mg',
    areaId: 'general-medicine',
    areaName: 'General Medicine',
    dosageForm: 'Tablets',
    strength: '625 mg',
    packSize: '10 x 6 Alu-Alu Strip',
    description:
      'Broad-spectrum primary-care oral antimicrobial packed in triple-laminated moisture-resistant aluminum foil.',
    storageCondition: 'Store below 25°C in a dry environment.',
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
