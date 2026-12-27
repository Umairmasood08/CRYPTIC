import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/account';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const res = login(email, password, rememberMe);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    if (res.user.role === 'admin' && from === '/account') {
      navigate('/admin', { replace: true });
    } else {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 flex items-center justify-center">
        <div className="w-full max-w-md border border-[#6e655d]/25 bg-[#f5f1eb] p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
            Demo Session
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-light mb-6">
            Sign In
          </h1>

          {error && (
            <div className="mb-5 border border-red-700/40 bg-red-50 px-4 py-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-3 pr-11 text-sm focus:outline-none focus:border-[#0b0a09]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6e655d] hover:text-[#0b0a09] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={1.5} />
                  ) : (
                    <Eye size={16} strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer text-[#3d352e]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-[#6e655d] hover:text-[#0b0a09] underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0b0a09] text-[#f5f1eb] py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#3d352e] transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-xs text-[#6e655d] text-center">
            New to CRYPTIC?{' '}
            <Link
              to="/register"
              state={{ from: location.state?.from }}
              className="text-[#0b0a09] underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-6 border-t border-[#6e655d]/20 pt-4 text-[11px] text-[#6e655d] space-y-1">
            <p className="uppercase tracking-[0.16em] text-[#3d352e]">
              Demo Accounts (Simulated)
            </p>
            <p>Customer: customer@cryptic.demo / Customer123!</p>
            <p>Admin: admin@cryptic.demo / Admin123!</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
