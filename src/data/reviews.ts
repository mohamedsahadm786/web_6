export interface Review {
  name: string;
  role: string;
  avatar: string;        // testimonials/ slot name
  quote: string;
  rating: number;
  date: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Dr. Emily Carter',
    role: 'Research Lead · Metabolic Lab',
    avatar: 'testimonials/home-testimonial-emily-carter',
    quote:
      'The batch certificates arrive with every pen and the HPLC numbers match what we measure in-house. ALLUVI has become our default supplier for incretin research.',
    rating: 5,
    date: 'Mar 2026',
  },
  {
    name: 'Michael Reed',
    role: 'Laboratory Manager',
    avatar: 'testimonials/home-testimonial-michael-reed',
    quote:
      'Cold-chain packaging is genuinely the best I have handled — temperature logger included, peptide intact on arrival every single time.',
    rating: 5,
    date: 'Feb 2026',
  },
  {
    name: 'Sofia Bennett',
    role: 'Analytical Chemist',
    avatar: 'testimonials/home-testimonial-sofia-bennett',
    quote:
      'Pen calibration removes the reconstitution error we used to fight with. Dose-to-dose consistency across a study is exactly what we needed.',
    rating: 5,
    date: 'Feb 2026',
  },
  {
    name: 'Dr. Julian Mercer',
    role: 'Principal Investigator',
    avatar: '',
    quote:
      'Ordered Retatrutide and Tirzepatide pens for parallel arms — purity was identical batch to batch. Documentation is audit-ready.',
    rating: 5,
    date: 'Jan 2026',
  },
  {
    name: 'Hana Okafor',
    role: 'Regenerative Research Fellow',
    avatar: '',
    quote:
      'The Glow GHK-Cu blend held its fixed ratio across three reorders. Reproducibility like this is rare from a peptide supplier.',
    rating: 5,
    date: 'Jan 2026',
  },
  {
    name: 'Daniel Vossberg',
    role: 'Procurement · University Lab',
    avatar: '',
    quote:
      'Fast UAE-based dispatch, free delivery over $200, and support that actually answers analytical questions. Smooth from order to bench.',
    rating: 5,
    date: 'Dec 2025',
  },
];

/** Short lines for the scrolling reviews ticker. */
export const TICKER_REVIEWS = [
  '99%+ verified purity on every batch',
  '“Documentation is audit-ready.” — J. Mercer',
  'Cold-chain shipped across the UAE & GCC',
  '“Best packaging I have handled.” — M. Reed',
  'Third-party HPLC + mass-spec released',
  '“Our default incretin supplier.” — Dr. E. Carter',
  'cGMP-certified peptide synthesis',
  '“Dose-to-dose consistency we needed.” — S. Bennett',
];
