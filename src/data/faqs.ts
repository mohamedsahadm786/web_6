export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'What are ALLUVI peptides intended for?',
    a: 'Every ALLUVI product is supplied strictly for laboratory, analytical and in-vitro research. They are not intended for human or animal consumption and have not been evaluated by any food or drug authority.',
  },
  {
    q: 'How do you verify purity?',
    a: 'Each batch is synthesised in a cGMP-certified facility and released only after independent HPLC and mass-spectrometry testing. A lot-specific certificate of analysis ships with every order.',
  },
  {
    q: 'How are orders shipped and stored?',
    a: 'Peptides ship in insulated, temperature-monitored cold-chain packaging and should be refrigerated at 2–8 °C on arrival. Express delivery is free on research orders over $200.',
  },
  {
    q: 'Can I order a custom peptide or blend?',
    a: 'Yes. Alongside our standard catalogue we synthesise custom sequences and blends for research groups. Use the contact page to share your specification and we will scope it with you.',
  },
  {
    q: 'Which regions do you ship to?',
    a: 'We dispatch from Dubai Science Park across the UAE and the wider GCC, with cold-chain logistics partners for longer routes. Contact us to confirm coverage for your laboratory.',
  },
];

/** Generate a per-product FAQ list. */
export function productFaqs(name: string): Faq[] {
  return [
    {
      q: `Is ${name} third-party tested?`,
      a: `Yes — every ${name} batch is released only after independent HPLC and mass-spectrometry verification, and ships with a lot-specific certificate of analysis.`,
    },
    {
      q: `How should ${name} be stored?`,
      a: `Refrigerate ${name} at 2–8 °C on arrival and keep it away from direct light. It ships in insulated cold-chain packaging with a temperature logger.`,
    },
    {
      q: `What is ${name} sold for?`,
      a: `${name} is supplied strictly for laboratory and analytical research. It is not for human or animal consumption and is not intended to diagnose or treat any condition.`,
    },
    {
      q: `How fast is delivery?`,
      a: `Research orders are dispatched from Dubai Science Park within one business day. Express delivery is free on orders over $200.`,
    },
  ];
}
