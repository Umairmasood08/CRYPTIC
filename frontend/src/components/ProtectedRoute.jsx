import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';
import Footer from './Footer';

export default function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
        <Navbar />
        <main className="flex-1 pt-36 pb-24 px-6 md:px-14 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-3">
            403
          </p>
          <h1 className="font-display text-5xl font-light mb-4">
            Access Restricted
          </h1>
          <p className="text-sm text-[#6e655d] mb-8">
            Your current demo account does not have permission to view this area.
          </p>
          <Link
            to="/"
            className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
          >
            Return Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return children;
}
