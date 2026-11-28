import { Link } from 'react-router-dom';

export default function SitePolicies() {
  return (
    <div className="site-policies">
      <Link to="/privacy-policy">Privacy Policy</Link>
      <span>•</span>
      <Link to="/terms">Terms & Conditions</Link>
    </div>
  );
}
