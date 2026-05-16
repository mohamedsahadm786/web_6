import { whatsappLink } from '@/lib/format';
import { BRAND } from '@/lib/constants';
import { IconWhatsapp } from './icons';

/** Floating WhatsApp contact button with a pulsing glow. */
export default function WhatsappButton() {
  return (
    <a
      href={whatsappLink(`Hello ${BRAND.name}, I have a research enquiry.`)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-20 right-4 z-[57] lg:bottom-6 lg:right-6"
      data-cursor
    >
      <span className="absolute inset-0 animate-pulseglow rounded-full bg-[#25d366]/40 blur-md" />
      <span className="relative grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-[#25d366]/40 transition-transform duration-300 group-hover:scale-110">
        <IconWhatsapp className="h-7 w-7" />
      </span>
    </a>
  );
}
