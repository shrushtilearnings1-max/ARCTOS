import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Compass, ShieldCheck, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PolarBackdrop } from '../components/atmosphere/PolarBackdrop';

export const Login = () => {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shake, setShake] = useState(false);

  // If already authenticated, redirect to overview
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Please enter both operator ID and password.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setIsSubmitting(true);
    try {
      await login(username, password, rememberMe);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFillDemo = (user, pass) => {
    setUsername(user);
    setPassword(pass);
    setError('');
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Full-bleed Polar Atmospheric Backdrop */}
      <PolarBackdrop mode="full" />

      {/* Main Login Card - Solid/near-opaque surface for maximum text clarity */}
      <div
        className={`relative z-10 w-full max-w-md polar-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-polar-200 dark:border-polar-800 transition-transform duration-300 ${
          shake ? 'animate-shake' : ''
        }`}
      >
        {/* Header with ARCTOS wordmark */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-polar-900 dark:bg-polar-800 border border-cyanTeal/40 mb-3 shadow-inner">
            <Compass className="w-6 h-6 text-cyanTeal dark:text-cyanTeal-dark" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-polar-900 dark:text-polar-50 font-sans">
            ARCTOS
          </h1>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyanTeal dark:text-cyanTeal-dark mt-1">
            Polar Energy Management System
          </p>
          <p className="text-xs text-polar-500 dark:text-polar-400 mt-1">
            National Centre for Polar & Ocean Research (MoES)
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-polar-700 dark:text-polar-300 mb-1.5">
              Station Operator ID
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. operator"
              autoComplete="username"
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-polar-50 dark:bg-polar-850 border border-polar-300 dark:border-polar-700 text-polar-900 dark:text-polar-100 placeholder-polar-400 focus:outline-none focus:ring-2 focus:ring-cyanTeal/40 focus:border-cyanTeal transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-polar-700 dark:text-polar-300 mb-1.5">
              Terminal Passcode
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-polar-50 dark:bg-polar-850 border border-polar-300 dark:border-polar-700 text-polar-900 dark:text-polar-100 placeholder-polar-400 focus:outline-none focus:ring-2 focus:ring-cyanTeal/40 focus:border-cyanTeal transition-all"
            />
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-polar-600 dark:text-polar-400">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-polar-300 dark:border-polar-700 text-cyanTeal focus:ring-cyanTeal/40"
              />
              <span>Remember this terminal session</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-cyanTeal hover:bg-cyanTeal-hover dark:bg-cyanTeal-dark dark:hover:bg-cyanTeal shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authorizing Microgrid Terminal...</span>
              </>
            ) : (
              <>
                <span>Sign In to Terminal</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo Credentials Quick Fill Buttons */}
        <div className="mt-6 pt-5 border-t border-polar-100 dark:border-polar-800">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-polar-500 dark:text-polar-400 text-center mb-2.5">
            Quick-Fill Seeded Credentials
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFillDemo('operator', 'arctos2026')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-polar-700 dark:text-polar-300 bg-polar-100 dark:bg-polar-800 hover:bg-polar-200 dark:hover:bg-polar-750 transition-colors border border-polar-200 dark:border-polar-700 text-left truncate"
            >
              <span className="font-semibold block text-cyanTeal dark:text-cyanTeal-dark truncate">
                Bharati Operator
              </span>
              <span className="text-[10px] text-polar-500">operator / arctos2026</span>
            </button>

            <button
              type="button"
              onClick={() => handleFillDemo('scientist', 'maitri2026')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-polar-700 dark:text-polar-300 bg-polar-100 dark:bg-polar-800 hover:bg-polar-200 dark:hover:bg-polar-750 transition-colors border border-polar-200 dark:border-polar-700 text-left truncate"
            >
              <span className="font-semibold block text-cyanTeal dark:text-cyanTeal-dark truncate">
                Maitri Scientist
              </span>
              <span className="text-[10px] text-polar-500">scientist / maitri2026</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
