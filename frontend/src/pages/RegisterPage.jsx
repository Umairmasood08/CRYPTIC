import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/account';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Full name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^[0-9+\-\s()]{7,18}$/.test(form.phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!form.acceptTerms) {
      setError('Please accept the terms to continue.');
      return;
    }

    const res = register(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 flex items-center justify-center">
        <div className="w-full max-w-md border border-[#6e655d]/25 bg-[#f5f1eb] p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
            Demo Registration
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-light mb-6">
            Create Account
          </h1>

          {error && (
            <div className="mb-5 border border-red-700/40 bg-red-50 px-4 py-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0b0a09]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#3d352e] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.acceptTerms}
                onChange={(e) =>
                  setForm({ ...form, acceptTerms: e.target.checked })
                }
              />
              <span>I accept the terms and conditions (demo).</span>
            </label>

            <button
              type="submit"
              className="w-full bg-[#0b0a09] text-[#f5f1eb] py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#3d352e] transition-colors cursor-pointer"
            >
              Register
            </button>
          </form>

          <p className="mt-6 text-xs text-[#6e655d] text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-[#0b0a09] underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
