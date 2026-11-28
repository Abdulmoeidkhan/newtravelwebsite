import { ArrowRight, FileCheck, Plane } from 'lucide-react';

export default function VisaFlightsSection() {
  return (
    <section id="visa-flights" className="section page-shell visa-flights-section">
      <div className="visa-flights-grid">
        <article className="service-feature-card">
          <div className="service-feature-icon-wrap">
            <FileCheck size={48} />
          </div>
          <h3>Visa Services</h3>
          <p>
            Simplify your travel documentation with expert visa assistance for Umrah, Hajj,
            and international destinations including Turkey, Azerbaijan, UAE, and Thailand.
          </p>
          <ul className="service-feature-list">
            <li>Umrah & Hajj visa guidance</li>
            <li>Tourist visa processing</li>
            <li>Document verification support</li>
            <li>Application status tracking</li>
          </ul>
          <a href="#inquiry" className="text-link">
            Get Visa Assistance <ArrowRight size={16} />
          </a>
        </article>

        <article className="service-feature-card">
          <div className="service-feature-icon-wrap">
            <Plane size={48} />
          </div>
          <h3>Flight Bookings</h3>
          <p>
            Secure competitive airfare with flexible options for economy, business class,
            and direct or connecting flights to suit your budget and schedule.
          </p>
          <ul className="service-feature-list">
            <li>Competitive airfare rates</li>
            <li>Flexible booking options</li>
            <li>Group booking discounts</li>
            <li>Flight + accommodation packages</li>
          </ul>
          <a href="#inquiry" className="text-link">
            Book Your Flight <ArrowRight size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}
