import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import MainLayout from '../layouts/MainLayout';

export default function NotFoundPage() {
  return (
    <MainLayout>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to Rihla Travel and Tours homepage."
      />
      <div className="page-shell section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', padding: '2rem' }}>
          <h1 style={{ fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 700, marginBottom: '1rem', color: '#1E293B' }}>
            404
          </h1>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 600, marginBottom: '1rem', color: '#334155' }}>
            Page Not Found
          </h2>
          <p style={{ fontSize: '18px', color: '#64748B', marginBottom: '2rem', lineHeight: 1.6 }}>
            The page you're looking for doesn't exist or may have been moved.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/"
              className="cta-primary"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: '#B28618',
                color: '#FFFFFF',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: 600,
                transition: 'all 0.3s ease'
              }}
            >
              Return Home
            </Link>
            <Link
              to="/#inquiry"
              className="cta-secondary"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: 'transparent',
                color: '#B28618',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: 600,
                border: '2px solid #B28618',
                transition: 'all 0.3s ease'
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
