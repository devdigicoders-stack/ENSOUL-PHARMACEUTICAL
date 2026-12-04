import type { NavItem } from '../types/navigation';

export const COMPANY_INFO = {
  name: 'ENSOUL PHARMACEUTICAL PVT. LTD.',
  shortName: 'Ensoul Pharmaceutical',
  tagline: 'A moments of caring health',
  officeLabel: 'Local & Registered Office',
  addressLine1: 'Plat & Khasra No-14, Gram Nizampur',
  addressLine2: 'Malhour, Chinhat, Lucknow - 226028',
  stateCountry: 'Uttar Pradesh, India',
  fullAddress: 'Plat & Khasra No-14, Gram Nizampur, Malhour, Chinhat, Lucknow - 226028',
  phones: [
    { display: '+91 94156 50401', raw: '9415650401', href: 'tel:+919415650401' },
    { display: '+91 99180 07815', raw: '9918007815', href: 'tel:+919918007815' },
  ],
  email: 'ensoulpharmaceutical@gmail.com',
  emailHref: 'mailto:ensoulpharmaceutical@gmail.com',
  businessHours: 'Mon – Sat: 9:30 AM – 6:30 PM',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'products', label: 'Products', path: '/products' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export interface TherapeuticDivision {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accent: 'green' | 'red';
}

export const THERAPEUTIC_DIVISIONS: TherapeuticDivision[] = [
  {
    id: 'neuro-pain',
    name: 'Neurology & Pain Management',
    subtitle: 'Targeted Nerve Regeneration & Relief',
    description:
      'Advanced neuroprotective and analgesic formulations combining Sustained-Release Pregabalin, Methylcobalamin, L-Methylfolate, and Nortriptyline for neuropathic pain and nerve conduction recovery.',
    highlights: ['ENSNURO®', 'Folisoul®', 'EPOSOUL-E®', 'EPOSOUL-Forte®'],
    accent: 'green',
  },
  {
    id: 'gynae-fertility',
    name: 'Gynecology, Fertility & Prenatal Care',
    subtitle: 'From Pre-Conception to Healthy Motherhood',
    description:
      'Evidence-backed reproductive therapeutics supporting PCOS management (40:1 Myo/D-Chiro-Inositol + Berberis), Diminished Ovarian Reserve (DHEA SR), Male & Female Fertility, and NVP pregnancy care.',
    highlights: ['Edoxysoul™-OD', 'WONOVA™', '5 GT™', 'ENS-91™'],
    accent: 'red',
  },
  {
    id: 'gastro',
    name: 'Gastroenterology & Digestive Care',
    subtitle: 'Rapid Hyperacidity & Motility Solutions',
    description:
      'Fast-acting Proton Pump Inhibitors (Rabeprazole 20mg), pro-kinetic sustained-release combinations, and sugar-free fiber/osmotic laxatives for GERD, ulcers, and chronic constipation.',
    highlights: ['RABESOUL™ DSR', 'YZR™-20', 'ESVSOUL™'],
    accent: 'green',
  },
  {
    id: 'hematology-bone',
    name: 'Hematology, Bone & Vitality',
    subtitle: 'High-Bioavailability Micronutrient Therapy',
    description:
      'Gentle Sun Active micronised iron without metallic taste or GI irritation alongside stabilized 60,000 I.U. Vitamin-D3 Nano Shots for bone density, immunity, and hemoglobin rise.',
    highlights: ['Folisoul-HB®', 'Soul-Iso-D3'],
    accent: 'red',
  },
];

export const QUALITY_PILLARS = [
  {
    title: 'Enhanced Bioavailability',
    description:
      'Uses bioavailable active forms such as L-Methylfolate (700% more bioavailable than folic acid), Sun Active Micronised Iron, and Pyridoxal-5-Phosphate.',
  },
  {
    title: 'Patient-Friendly Tolerance',
    description:
      'Formulations engineered for superior GI safety—no metallic taste with Folisoul-HB®, sugar-free orange granules in ESVSOUL™, and mango-flavoured Soul-Iso-D3 shots.',
  },
  {
    title: 'Clinically Rational Combinations',
    description:
      'Synergistic multi-ingredient ratios including 40:1 Myo-Inositol to D-Chiro-Inositol in 5 GT™ and sustained-release technology in ENSNURO®, RABESOUL™ DSR, and WONOVA™.',
  },
  {
    title: 'Dual-Division Specialist Reach',
    description:
      'Comprehensive visual-aid portfolio serving Neurologists, Physicians, Orthopedists, Gastroenterologists, and Obstetricians & Gynecologists.',
  },
];
