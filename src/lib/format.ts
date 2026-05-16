import { BRAND } from './constants';

/** Format a numeric price, or "Enquire" when price is null. */
export function price(value: number | null): string {
  if (value == null) return 'Enquire';
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2 });
}

/** Build a WhatsApp deep link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export interface CartLine {
  name: string;
  qty: number;
  price: number | null;
}

/** Compose a WhatsApp checkout message from cart lines. */
export function checkoutMessage(lines: CartLine[]): string {
  const head = `Hello ${BRAND.name}, I would like to place a research order:\n`;
  const body = lines
    .map((l) => `• ${l.name}  ×${l.qty}  — ${price(l.price)}`)
    .join('\n');
  return head + body + '\n\nPlease confirm availability and shipping.';
}
