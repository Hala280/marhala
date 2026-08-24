/**
 * wa.me link building.
 *
 * The number must be full international format with digits only — no plus
 * sign, no spaces, no leading zero from the local format. An Egyptian mobile
 * written locally as 01001188448 is 201001188448 here (20 = Egypt, leading
 * zero dropped). Get this wrong and the link does not error, it just opens
 * WhatsApp to nothing, which is why it so often ships broken.
 */
export function whatsappHref(number: string, prefill?: string) {
  const digits = number.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  return prefill ? `${base}?text=${encodeURIComponent(prefill)}` : base;
}
