import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import UmrahGuidePage from './pages/UmrahGuidePage';
import HajjGuidePage from './pages/HajjGuidePage';

const Admin = lazy(() => import('./pages/Admin'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/umrah-guide" element={<UmrahGuidePage />} />
      <Route path="/hajj-guide" element={<HajjGuidePage />} />
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<main className="admin-login" role="status">Loading admin workspace…</main>}>
            <Admin />
          </Suspense>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
