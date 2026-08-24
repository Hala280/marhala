import { useEffect, useState } from 'react';
import { contact } from '../content';
import { whatsappHref } from '../lib/whatsapp';

/**
 * Persistent WhatsApp button in the corner.
 *
 * Held back until the visitor has scrolled past the hero — appearing over the
 * opening headline undercuts it, and someone two seconds into the page has
 * nothing to ask about yet. Set contact.whatsapp.floating to false to remove.
 */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    if (!contact.whatsapp.floating) return;

    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /*
     * Stand down over the contact section. There is a full-width WhatsApp
     * button there already, and on a phone the floating one lands on top of
     * the message field — covering the thing we are asking people to fill in.
     */
    const section = document.querySelector('#contact');
    let io: IntersectionObserver | undefined;

    if (section) {
      io = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), {
        threshold: 0.15,
      });
      io.observe(section);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      io?.disconnect();
    };
  }, []);

  const shown = visible && !atContact;

  if (!contact.whatsapp.floating) return null;

  return (
    <a
      className={`wa-float${shown ? ' wa-float--in' : ''}`}
      href={whatsappHref(contact.whatsapp.number, contact.whatsapp.prefill)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Message us on WhatsApp at ${contact.whatsapp.displayNumber}`}
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2zm5.8 15.71c-.25.69-1.42 1.32-2 1.41-.52.08-1.17.11-1.89-.12-.43-.14-.99-.32-1.71-.63-3.01-1.3-4.98-4.33-5.13-4.53-.15-.2-1.23-1.63-1.23-3.1s.77-2.2 1.05-2.5c.27-.3.6-.37.8-.37h.57c.18.01.43-.07.67.51.25.59.84 2.05.92 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.39-.45.53-.15.14-.3.3-.13.6.17.3.77 1.26 1.65 2.05 1.13 1.01 2.08 1.32 2.38 1.47.29.14.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.08.12.08.71-.17 1.4z" />
      </svg>
    </a>
  );
}
