import { Link } from "react-router-dom";
import { Home, Search, ArrowLeft } from "lucide-react";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound__inner">
        <div className="notfound__code">404</div>
        <h1 className="notfound__title">Page Not Found</h1>
        <p className="notfound__desc">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn-primary">
            <Home size={16} />
            Go Home
          </Link>
          <Link to="/jobs" className="btn-secondary">
            <Search size={16} />
            Browse Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}
