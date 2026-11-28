import SEO from '../components/common/SEO';
import MainLayout from '../layouts/MainLayout';

export default function TermsPage() {
  return (
    <MainLayout>
      <SEO
        title="Terms & Conditions"
        description="Terms and Conditions for Rihla Travel and Tours services. Important information about bookings, payments, and travel arrangements."
      />
      <div className="page-shell section">
        <article className="policy-copy" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 42px)', marginBottom: '1.5rem', fontWeight: 600 }}>Terms & Conditions</h1>

          <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '2rem' }}>
            Last updated: November 25, 2026
          </p>

          <h3>Agreement to Terms</h3>
          <p>
            By accessing and using the Rihla Travel and Tours website and services, you agree to be bound by these Terms and Conditions.
            If you do not agree with any part of these terms, please do not use our services.
          </p>

          <h3>Services Overview</h3>
          <p>
            Rihla Travel and Tours is a travel agency based in Karachi, Pakistan, specializing in Umrah, Hajj, and international
            travel packages. We facilitate travel arrangements including accommodation, flights, visas, and guided tours.
          </p>

          <h3>Booking and Reservations</h3>
          <p>
            All bookings are subject to availability and confirmation. Package details, prices, and inclusions displayed on our
            website are illustrative and may change. Final arrangements, prices, and terms will be confirmed in a written quote
            before booking.
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Hotel names, room types, and exact locations are confirmed in your written quote</li>
            <li>Flight details, visa arrangements, and transfers are specified in your booking confirmation</li>
            <li>Package prices may vary based on season, availability, and exchange rates</li>
            <li>Additional costs (meals, insurance, visa fees) may apply unless explicitly included</li>
          </ul>

          <h3>Inquiry and Quote Process</h3>
          <p>
            Submitting an inquiry through our website does not constitute a confirmed booking. Our inquiry form prepares a message
            for you to send via WhatsApp or email. No data is automatically stored or transmitted without your explicit action.
          </p>

          <h3>Payment Terms</h3>
          <p>
            Payment terms, methods, schedules, and cancellation policies will be detailed in your booking confirmation.
            Standard terms typically include:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Advance deposit required to confirm booking</li>
            <li>Balance payment due before departure date</li>
            <li>Payments may be made via bank transfer, cash, or other agreed methods</li>
            <li>Prices quoted in PKR, USD, or SAR as specified</li>
          </ul>

          <h3>Cancellation and Refund Policy</h3>
          <p>
            Cancellation terms vary by package, season, and service provider. Your booking confirmation will specify the applicable
            cancellation policy. General principles include:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Cancellation fees increase as the departure date approaches</li>
            <li>Some services (visa fees, non-refundable flights, hotel deposits) may not be refundable</li>
            <li>Refunds are processed according to the terms agreed at booking</li>
            <li>Force majeure events are handled on a case-by-case basis</li>
          </ul>

          <h3>Travel Documents and Visas</h3>
          <p>
            You are responsible for ensuring you have valid passports, visas, and other required travel documents. While we provide
            visa assistance, final approval is at the discretion of the relevant authorities. We are not responsible for visa rejections
            or travel document issues.
          </p>

          <h3>Hajj 2027 Pre-Registration</h3>
          <p>
            Expressing interest in Hajj 2027 does not guarantee a confirmed booking, government permit, or place allocation.
            Hajj arrangements are subject to:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Saudi Arabian government regulations and quotas</li>
            <li>Pakistani government Hajj policy and procedures</li>
            <li>Eligibility criteria and documentation requirements</li>
            <li>Official registration processes and timelines</li>
          </ul>

          <h3>Liability and Responsibility</h3>
          <p>
            Rihla Travel and Tours acts as an intermediary between you and service providers (airlines, hotels, tour operators).
            We exercise reasonable care in selecting service providers but are not liable for:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Actions, errors, or omissions of third-party service providers</li>
            <li>Flight delays, cancellations, or schedule changes</li>
            <li>Hotel service quality or facility issues</li>
            <li>Personal injury, illness, loss, or damage during travel</li>
            <li>Events beyond our control (natural disasters, political events, pandemics)</li>
          </ul>

          <h3>Travel Insurance</h3>
          <p>
            We strongly recommend purchasing comprehensive travel insurance covering trip cancellation, medical emergencies,
            baggage loss, and other travel-related risks. Travel insurance is not automatically included unless explicitly stated
            in your booking.
          </p>

          <h3>Health and Safety</h3>
          <p>
            You are responsible for ensuring you are medically fit to travel and have necessary vaccinations. Inform us of any
            medical conditions, mobility limitations, or special requirements at the time of booking.
          </p>

          <h3>Accuracy of Information</h3>
          <p>
            While we strive to provide accurate and up-to-date information on our website, details may change. Package descriptions,
            prices, and itineraries are subject to confirmation. Always refer to your written quote and booking confirmation for
            accurate details.
          </p>

          <h3>Intellectual Property</h3>
          <p>
            All content on this website, including text, images, logos, and design, is the property of Rihla Travel and Tours or
            licensed content providers. Unauthorized use, reproduction, or distribution is prohibited.
          </p>

          <h3>Website Use</h3>
          <p>
            You agree to use our website only for lawful purposes and in a manner that does not infringe the rights of others or
            restrict their use of the website. Prohibited activities include:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Transmitting unlawful, harmful, or objectionable content</li>
            <li>Attempting to gain unauthorized access to systems or data</li>
            <li>Using automated systems to scrape or collect website data</li>
            <li>Impersonating others or misrepresenting your affiliation</li>
          </ul>

          <h3>Dispute Resolution</h3>
          <p>
            Any disputes arising from these terms or our services will be governed by the laws of Pakistan. We encourage resolving
            disputes through direct communication before pursuing legal action.
          </p>

          <h3>Changes to Terms</h3>
          <p>
            We reserve the right to modify these Terms and Conditions at any time. Changes will be posted on this page with an
            updated revision date. Continued use of our services after changes constitutes acceptance of the modified terms.
          </p>

          <h3>Contact Information</h3>
          <p>
            For questions about these Terms and Conditions, please contact us:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem', listStyle: 'none' }}>
            <li><strong>Email:</strong> info@rihlatravelandtours.com</li>
            <li><strong>Phone:</strong> +92 335 3819460</li>
            <li><strong>WhatsApp:</strong> +92 335 3819460</li>
            <li><strong>Office:</strong> Shop no 25, Shamim Sky Tower, Gulshan e Shamim, Karachi, Pakistan</li>
          </ul>

          <p style={{ marginTop: '3rem', fontSize: '14px', color: '#64748B' }}>
            By using our website and services, you acknowledge that you have read, understood, and agree to these Terms and Conditions.
          </p>
        </article>
      </div>
    </MainLayout>
  );
}
