import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How do I choose the right Umrah package?',
    answer: 'Start with your preferred month, number of travellers, room requirements, and comfort level. Explore our packages, then request a quote so our team can help you compare the available options.'
  },
  {
    question: 'Can you arrange a custom or family itinerary?',
    answer: 'Yes—send us your preferred dates, family size, and any mobility or room preferences through the inquiry form. Our team will discuss what can be arranged and provide a personalized quote.'
  },
  {
    question: 'Are flights, meals, and visas included?',
    answer: 'Inclusions vary by package. Review the package details and your written quote. Do not assume flights, meals, insurance, or visa fees are included unless they are explicitly listed.'
  },
  {
    question: 'What destinations do you offer for international tours?',
    answer: 'We offer tour packages to Baku (Azerbaijan), Turkey, Dubai (UAE), and Thailand. Contact us for detailed itineraries, pricing, and departure dates.'
  },
  {
    question: 'Do you provide visa assistance?',
    answer: 'Yes, we provide visa guidance and application support for Umrah, Hajj, and international destinations including Turkey, Azerbaijan, UAE, and Thailand.'
  },
  {
    question: 'How do I express interest in Hajj 2027?',
    answer: 'Use the Hajj 2027 interest button and send the prepared inquiry to our team. This starts a conversation; it does not confirm a booking, permit, or place. Hajj arrangements are subject to government regulations and quotas.'
  },
  {
    question: 'When will my hotel and total price be confirmed?',
    answer: 'The team will confirm the proposed hotel, room type, travel dates, final price, and payment and cancellation terms in a written quote before you commit to a booking.'
  },
  {
    question: 'Where is your office located?',
    answer: 'Our office is located at Shop no 25, Shamim Sky Tower, Gulshan e Shamim, Karachi. You can visit us, call +92 335 3819460, or WhatsApp for inquiries.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'Payment terms, methods, and schedules will be detailed in your booking confirmation. We typically accept bank transfers and other agreed payment methods.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Cancellation terms vary by package, season, and service provider. Your booking confirmation will specify the applicable cancellation policy, fees, and refund terms.'
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="section page-shell faq-section">
      <div className="section-heading">
        <p className="eyebrow text-ocean-600">HAVE QUESTIONS?</p>
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about our services, packages, and booking process.</p>
      </div>

      <div className="faq-container">
        {faqs.map((faq) => (
          <details key={faq.question} className="faq-item">
            <summary>
              {faq.question}
              <ChevronDown size={20} className="faq-icon" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>

      <div className="faq-footer">
        <p>Still have questions? Our team is here to help.</p>
        <a href="#inquiry" className="button button-primary">
          Contact Us
        </a>
      </div>
    </section>
  );
}
