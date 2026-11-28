import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../data/site';

export default function FinalCTASection() {
  return (
    <section className="final-cta-section">
      <div className="page-shell final-cta-content">
        <h2>Ready to Begin Your Journey?</h2>
        <p>
          Whether it's a sacred pilgrimage to Makkah and Madinah, an international adventure,
          or exploring Pakistan's beauty — let's plan your perfect trip together.
        </p>
        <div className="final-cta-buttons">
          <a href="#packages" className="button button-primary">
            Explore All Packages <ArrowRight size={18} />
          </a>
          <a
            href={whatsappUrl('Assalamu Alaikum! I would like to discuss my travel plans with Rihla.')}
            className="button button-secondary"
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
