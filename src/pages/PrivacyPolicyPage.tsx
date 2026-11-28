import SEO from '../components/common/SEO';
import MainLayout from '../layouts/MainLayout';

export default function PrivacyPolicyPage() {
  return (
    <MainLayout>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for Rihla Travel and Tours. Learn how we collect, use, and protect your personal information."
      />
      <div className="page-shell section">
        <article className="policy-copy" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 42px)', marginBottom: '1.5rem', fontWeight: 600 }}>Privacy Policy</h1>

          <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '2rem' }}>
            Last updated: November 25, 2026
          </p>

          <h3>Introduction</h3>
          <p>
            Rihla Travel and Tours ("we," "our," or "us") respects your privacy. This Privacy Policy explains how we collect,
            use, and protect your personal information when you visit our website or use our services.
          </p>

          <h3>Information We Collect</h3>
          <p>We may collect the following types of information:</p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Contact information (name, email address, phone number)</li>
            <li>Travel preferences and inquiry details</li>
            <li>Information you provide through our inquiry forms</li>
            <li>Technical information (browser type, IP address, device information)</li>
          </ul>

          <h3>How We Use Your Information</h3>
          <p>We use your information to:</p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Respond to your inquiries and provide travel services</li>
            <li>Process your requests for Umrah, Hajj, and other travel packages</li>
            <li>Send you journey updates and information about our services (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h3>Information Sharing</h3>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share your information with:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Service providers who assist in delivering our services (hotels, airlines, visa agencies)</li>
            <li>Government authorities when required by law</li>
            <li>Third-party platforms you choose to use (WhatsApp, email providers)</li>
          </ul>

          <h3>Data Storage and Security</h3>
          <p>
            Your inquiry form data is stored temporarily in your browser until you choose to send it via WhatsApp or email.
            Once sent, the data is handled according to the respective platform's privacy policy. We implement reasonable
            security measures to protect your information, but no method of transmission over the internet is 100% secure.
          </p>

          <h3>Your Rights</h3>
          <p>You have the right to:</p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Withdraw consent for marketing communications</li>
            <li>Lodge a complaint with relevant data protection authorities</li>
          </ul>

          <h3>Cookies and Tracking</h3>
          <p>
            Our website uses essential cookies to function properly. We do not currently use analytics or advertising cookies.
            If this changes, we will update this policy and provide appropriate consent mechanisms.
          </p>

          <h3>Third-Party Services</h3>
          <p>
            Our website integrates with third-party services including WhatsApp, Google Maps, YouTube, and Firebase.
            When you interact with these services, their respective privacy policies apply. We are not responsible for
            the privacy practices of these third parties.
          </p>

          <h3>Children's Privacy</h3>
          <p>
            Our services are not directed to individuals under 18. We do not knowingly collect personal information from children.
            If you believe we have collected information from a child, please contact us immediately.
          </p>

          <h3>Changes to This Policy</h3>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated
            revision date. We encourage you to review this policy periodically.
          </p>

          <h3>Contact Us</h3>
          <p>
            If you have questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem', listStyle: 'none' }}>
            <li><strong>Email:</strong> info@rihlatravelandtours.com</li>
            <li><strong>Phone:</strong> +92 335 3819460</li>
            <li><strong>Address:</strong> Shop no 25, Shamim Sky Tower, Gulshan e Shamim, Karachi, Pakistan</li>
          </ul>

          <p style={{ marginTop: '3rem', fontSize: '14px', color: '#64748B' }}>
            By using our website and services, you acknowledge that you have read and understood this Privacy Policy.
          </p>
        </article>
      </div>
    </MainLayout>
  );
}
