import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 flex items-center justify-center">
        <div className="w-full max-w-md border border-[#6e655d]/25 bg-[#f5f1eb] p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
            Password Recovery
          </p>
          <h1 className="font-display text-4xl font-light mb-4">
            Reset Password
          </h1>

          {submitted ? (
            <div className="space-y-4">
              <p className="text-sm text-[#3d352e] leading-relaxed">
                Simulated reset request recorded for{' '}
                <strong className="font-medium">{email}</strong>. No real email
                was sent (frontend demo mode).
              </p>
              <Link
                to="/login"
                className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
              >
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm text-[#6e655d]">
                Enter your email address to simulate a password reset request.
              </p>
              <div>
                <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0b0a09] text-[#f5f1eb] py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#3d352e] transition-colors cursor-pointer"
              >
                Send Reset Link
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
