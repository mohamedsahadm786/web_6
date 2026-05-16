export type Tint = 'cyan' | 'violet' | 'lime' | 'amber' | 'rose';

export interface Product {
  slug: string;
  name: string;
  short: string;          // sequence / family label
  dose: string;           // e.g. "40 mg"
  category: 'Peptides' | 'Peptide Blends';
  family: string;         // research family tag
  tint: Tint;
  price: number | null;
  compareAt?: number;     // original price → renders a sale badge
  rating: number;
  reviews: number;
  popularity: number;     // higher = more popular (sort key)
  purity: string;
  blurb: string;          // one-line catalogue line
  description: string[];  // 2 paragraphs, product page
  benefits: { title: string; text: string }[];
  specs: { label: string; value: string }[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'retatrutide-20mg',
    name: 'Retatrutide 20mg',
    short: 'GLP-1 · GIP · Glucagon',
    dose: '20 mg',
    category: 'Peptides',
    family: 'Metabolic Research',
    tint: 'amber',
    price: 189.99,
    rating: 4.9,
    reviews: 214,
    popularity: 98,
    purity: '99.2%',
    blurb: 'Triple-receptor agonist for advanced metabolic and energy-balance research.',
    description: [
      'ALLUVI Retatrutide 20mg is a triple-agonist research peptide acting on the GLP-1, GIP and glucagon receptors. Supplied in a pre-filled ALLUVI pen with four calibrated 5 mg doses, it is engineered for reproducible dosing in metabolic and energy-expenditure studies.',
      'Each batch is synthesised in a cGMP-certified facility and released only after third-party HPLC and mass-spectrometry confirmation. Store refrigerated at 2–8 °C; the peptide is intended for laboratory and analytical research use only.',
    ],
    benefits: [
      { title: 'Triple receptor agonism', text: 'Engages GLP-1, GIP and glucagon pathways within a single research compound.' },
      { title: 'Pen-calibrated dosing', text: 'Four pre-set 5 mg doses remove manual reconstitution error.' },
      { title: 'Batch-verified purity', text: 'HPLC and mass-spec on every lot, with downloadable certificates.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 4 × 5 mg' },
      { label: 'Purity', value: '99.2% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
      { label: 'CAS family', value: 'GLP-1 / GIP / Glucagon' },
    ],
  },
  {
    slug: 'retatrutide-40mg',
    name: 'Retatrutide 40mg',
    short: 'GLP-1 · GIP · Glucagon',
    dose: '40 mg',
    category: 'Peptides',
    family: 'Metabolic Research',
    tint: 'amber',
    price: 269.99,
    compareAt: 319.99,
    rating: 4.9,
    reviews: 168,
    popularity: 95,
    purity: '99.3%',
    blurb: 'High-capacity triple agonist pen for extended metabolic study protocols.',
    description: [
      'ALLUVI Retatrutide 40mg delivers the same triple-agonist profile as the 20mg pen at double the research capacity — four 10 mg doses for longer protocols and higher-throughput laboratories.',
      'Manufactured under cGMP controls and verified by independent analytics, the 40mg pen is built for consistency across extended study timelines. For laboratory and analytical research only.',
    ],
    benefits: [
      { title: 'Extended capacity', text: 'Four 10 mg doses support longer or higher-volume research protocols.' },
      { title: 'Consistent across lots', text: 'Tight synthesis tolerances keep results comparable batch to batch.' },
      { title: 'Cold-chain shipped', text: 'Insulated, temperature-monitored delivery preserves peptide integrity.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 4 × 10 mg' },
      { label: 'Purity', value: '99.3% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
      { label: 'CAS family', value: 'GLP-1 / GIP / Glucagon' },
    ],
  },
  {
    slug: 'tirzepatide-5mg',
    name: 'Tirzepatide 5mg',
    short: 'Dual GLP-1 · GIP agonist',
    dose: '5 mg',
    category: 'Peptides',
    family: 'Metabolic Research',
    tint: 'cyan',
    price: 99.99,
    rating: 4.8,
    reviews: 302,
    popularity: 99,
    purity: '99.1%',
    blurb: 'Entry-capacity dual agonist pen — ideal for pilot and dose-finding work.',
    description: [
      'ALLUVI Tirzepatide 5mg is a dual GLP-1 / GIP receptor agonist research peptide supplied in a calibrated ALLUVI pen. The 5mg format is sized for pilot studies, dose-finding and method validation.',
      'Synthesised in a cGMP facility and released against third-party analytics, every pen ships with a batch certificate. Refrigerate at 2–8 °C. Strictly for laboratory and analytical research.',
    ],
    benefits: [
      { title: 'Dual incretin action', text: 'Targets both GLP-1 and GIP receptors in a single research compound.' },
      { title: 'Pilot-friendly format', text: 'Lower capacity keeps early-stage and validation studies economical.' },
      { title: 'Certificate included', text: 'Every pen ships with its lot-specific analytical report.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 5 mg' },
      { label: 'Purity', value: '99.1% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
      { label: 'CAS family', value: 'GLP-1 / GIP' },
    ],
  },
  {
    slug: 'tirzepatide-20mg',
    name: 'Tirzepatide 20mg',
    short: 'Dual GLP-1 · GIP agonist',
    dose: '20 mg',
    category: 'Peptides',
    family: 'Metabolic Research',
    tint: 'cyan',
    price: 179.99,
    rating: 4.9,
    reviews: 256,
    popularity: 97,
    purity: '99.2%',
    blurb: 'Mid-capacity dual agonist pen for standard metabolic research protocols.',
    description: [
      'ALLUVI Tirzepatide 20mg pairs the dual GLP-1 / GIP agonist profile with a four-dose calibrated pen, making it the standard-protocol choice for metabolic and incretin research.',
      'Each lot is cGMP-synthesised and independently verified for identity and purity. Cold-chain shipped and supplied with documentation. Laboratory and analytical research use only.',
    ],
    benefits: [
      { title: 'Standard-protocol size', text: 'Four calibrated doses cover the majority of study designs.' },
      { title: 'Reproducible dosing', text: 'Pre-filled pen eliminates reconstitution variability.' },
      { title: 'Verified identity', text: 'Mass-spec confirmation of sequence on every batch.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 4 × 5 mg' },
      { label: 'Purity', value: '99.2% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
      { label: 'CAS family', value: 'GLP-1 / GIP' },
    ],
  },
  {
    slug: 'tirzepatide-40mg',
    name: 'Tirzepatide 40mg',
    short: 'Dual GLP-1 · GIP agonist',
    dose: '40 mg',
    category: 'Peptides',
    family: 'Metabolic Research',
    tint: 'cyan',
    price: 259.99,
    compareAt: 299.99,
    rating: 5.0,
    reviews: 141,
    popularity: 94,
    purity: '99.4%',
    blurb: 'High-capacity dual agonist pen for extended, high-throughput study work.',
    description: [
      'ALLUVI Tirzepatide 40mg is the high-capacity pen in the dual-agonist line — four 10 mg doses for extended protocols and laboratories running parallel research arms.',
      'Produced under cGMP controls and released only after independent HPLC and mass-spec verification. Insulated cold-chain delivery. For laboratory and analytical research only.',
    ],
    benefits: [
      { title: 'Maximum pen capacity', text: 'Four 10 mg doses support the longest study timelines.' },
      { title: 'Highest verified purity', text: 'This line reaches 99.4% HPLC-confirmed purity.' },
      { title: 'Throughput ready', text: 'Sized for laboratories running parallel research arms.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 4 × 10 mg' },
      { label: 'Purity', value: '99.4% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
      { label: 'CAS family', value: 'GLP-1 / GIP' },
    ],
  },
  {
    slug: 'bpc-157-tb-500-40mg',
    name: 'BPC-157 & TB-500 40mg',
    short: 'Recovery & repair blend',
    dose: '40 mg',
    category: 'Peptide Blends',
    family: 'Recovery Research',
    tint: 'lime',
    price: 149.99,
    rating: 4.9,
    reviews: 188,
    popularity: 96,
    purity: '99.0%',
    blurb: 'Recovery & repair blend pairing BPC-157 with TB-500 in one calibrated pen.',
    description: [
      'ALLUVI BPC-157 & TB-500 40mg is a recovery-research blend combining two of the most-studied repair peptides in a single pre-filled pen — four 10 mg doses for tissue, connective and recovery research.',
      'The blend is co-formulated under cGMP controls so the two peptides arrive in a fixed, reproducible ratio. Independently verified, cold-chain shipped, and supplied for laboratory research only.',
    ],
    benefits: [
      { title: 'Two peptides, one pen', text: 'BPC-157 and TB-500 co-formulated in a fixed research ratio.' },
      { title: 'Recovery-focused design', text: 'Built for tissue, connective and recovery study protocols.' },
      { title: 'Stable co-formulation', text: 'Blend ratio held constant across every batch.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 4 × 10 mg' },
      { label: 'Blend', value: 'BPC-157 + TB-500' },
      { label: 'Purity', value: '99.0% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
    ],
  },
  {
    slug: 'glow-70mg',
    name: 'Glow GHK-CU 70mg',
    short: 'Skin · hair · cellular blend',
    dose: '70 mg',
    category: 'Peptide Blends',
    family: 'Regenerative Research',
    tint: 'rose',
    price: 164.99,
    rating: 4.8,
    reviews: 134,
    popularity: 90,
    purity: '99.0%',
    blurb: 'GHK-Cu regenerative blend with BPC-157 and TB-500 for skin & cellular study.',
    description: [
      'ALLUVI Glow GHK-CU 70mg is a regenerative-research blend — BPC-157 10 mg, TB-500 10 mg and GHK-Cu 50 mg — formulated in one ALLUVI pen for skin, hair and cellular-repair research.',
      'Co-formulated and verified under cGMP controls, the blend delivers all three peptides at a fixed ratio every batch. Refrigerate at 2–8 °C. Laboratory and analytical research use only.',
    ],
    benefits: [
      { title: 'Three-peptide blend', text: 'GHK-Cu with BPC-157 and TB-500 in one calibrated research pen.' },
      { title: 'Regenerative focus', text: 'Designed for skin, hair and cellular-repair study models.' },
      { title: 'Fixed-ratio formula', text: '10 / 10 / 50 mg ratio reproduced on every batch.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 70 mg total' },
      { label: 'Blend', value: 'BPC-157 10 · TB-500 10 · GHK-Cu 50' },
      { label: 'Purity', value: '99.0% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
    ],
  },
  {
    slug: 'nad-1000mg',
    name: 'NAD+ 1000mg',
    short: 'Cellular energy coenzyme',
    dose: '1000 mg',
    category: 'Peptides',
    family: 'Longevity Research',
    tint: 'violet',
    price: 139.99,
    rating: 4.9,
    reviews: 176,
    popularity: 92,
    purity: '99.1%',
    blurb: 'High-dose NAD+ pen for focus, cellular-repair and longevity research.',
    description: [
      'ALLUVI NAD+ 1000mg supplies the nicotinamide adenine dinucleotide coenzyme in a high-capacity ALLUVI pen — built for focus, cellular-repair and longevity research models.',
      'Each pen is cGMP-synthesised and released against independent analytics, with a lot-specific certificate. Cold-chain shipped and refrigerated at 2–8 °C. For laboratory research only.',
    ],
    benefits: [
      { title: 'High-dose capacity', text: '1000 mg of NAD+ per pen for sustained research protocols.' },
      { title: 'Longevity research', text: 'Sized for cellular-repair, focus and anti-ageing study models.' },
      { title: 'Documented release', text: 'Lot-specific analytical certificate ships with every pen.' },
    ],
    specs: [
      { label: 'Format', value: 'Pre-filled pen · 1000 mg' },
      { label: 'Purity', value: '99.1% (HPLC verified)' },
      { label: 'Storage', value: 'Refrigerate 2–8 °C' },
      { label: 'Route', value: 'Subcutaneous research use' },
      { label: 'Compound', value: 'Nicotinamide adenine dinucleotide' },
    ],
  },
];

export const CATEGORIES = ['Peptides', 'Peptide Blends'] as const;

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, n = 3): Product[] {
  const current = getProduct(slug);
  if (!current) return PRODUCTS.slice(0, n);
  return PRODUCTS.filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const sameFam = (p: Product) => (p.family === current.family ? 0 : 1);
      return sameFam(a) - sameFam(b) || b.popularity - a.popularity;
    })
    .slice(0, n);
}
