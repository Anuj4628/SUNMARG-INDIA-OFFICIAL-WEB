import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { useAdminAuth } from '@/admin/hooks/useAdminAuth';
import { ROUTE_PATHS } from '@/routes/routePaths';
import brandLogo from '@/assets/images/brand/sunmarg-india-logo.jpg';

export function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { isAuthenticated, loading, signIn } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || ROUTE_PATHS.ADMIN_DASHBOARD;

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [loading, isAuthenticated, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim() || !password) {
      setErrorMessage('Please enter both username and password.');
      return;
    }

    setSubmitting(true);
    const { error } = await signIn(username, password);
    setSubmitting(false);

    if (error) {
      setErrorMessage(error);
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-12 text-slate-900">
      <SeoHead
        title="Admin Login | SUNMARG INDIA"
        description="SUNMARG INDIA Admin Panel Login."
        robots="noindex, nofollow"
        path=""
      />

      <div className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex flex-col items-center text-center">
          <img
            src={brandLogo}
            alt="SUNMARG INDIA Logo"
            className="h-14 w-auto object-contain"
          />
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#E6F1EA] px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#0A5424] uppercase">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Admin Panel
          </div>
          <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#062E14]">
            Sign In
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage SUNMARG INDIA blogs, contact details &amp; enquiries.
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed font-medium text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="admin-username" className="block text-xs font-bold text-slate-700">
              Username or Email
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0A5424] focus:ring-2 focus:ring-[#0A5424]/20 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold text-slate-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-10 pl-3.5 text-sm text-slate-900 focus:border-[#0A5424] focus:ring-2 focus:ring-[#0A5424]/20 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A5424] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#063A18] disabled:opacity-65"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <Link
            to={ROUTE_PATHS.HOME}
            className="text-xs font-semibold text-slate-500 hover:text-[#0A5424]"
          >
            &larr; Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
