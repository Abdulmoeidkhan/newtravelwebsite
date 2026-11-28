import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../../data/site';
import type { ServiceSelection } from '../../types';

interface PageCTAProps {
  title?: string;
  text?: string;
  onInquiry: (service?: ServiceSelection, message?: string) => void;
}

/**
 * Contextual call-to-action band for standalone pages. Mirrors the homepage
 * inquiry styling (black band, gold accents) and routes "Request a Quote"
 * through the shared inquiry flow (falls back to /#inquiry).
 */
export default function PageCTA({
  title = 'Ready to Begin Your Journey?',
  text = 'Tell us your dates, travellers, and preferences — our Karachi team will plan the details with you.',
  onInquiry,
}: PageCTAProps) {
  return (
    <section className="page-cta">
      <div className="page-shell page-cta-content">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="page-cta-buttons">
          <button className="button button-primary" onClick={() => onInquiry()}>
            Request a Quote <ArrowRight size={18} />
          </button>
          <a
            className="button button-secondary"
            href={whatsappUrl('Assalamu Alaikum! I would like to discuss my travel plans with Rihla.')}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
