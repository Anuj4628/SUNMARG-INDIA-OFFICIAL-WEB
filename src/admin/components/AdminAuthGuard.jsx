import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AlertCircle, KeyRound, Loader2 } from 'lucide-react';
import { useAdminAuth } from '@/admin/hooks/useAdminAuth';
import { ROUTE_PATHS } from '@/routes/routePaths';

export function AdminAuthGuard({ children }) {
  const { loading, isAuthenticated, mustChangePassword, changePassword, signOut } =
    useAdminAuth();
  const location = useLocation();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-[#062E14]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-[#0A5424]" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-600">Checking session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTE_PATHS.ADMIN_LOGIN}
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  if (mustChangePassword) {
    const handlePasswordUpdate = async (e) => {
      e.preventDefault();
      setErr('');
      if (newPassword.length < 8) {
        setErr('New password must be at least 8 characters long.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setErr('New password and confirmation do not match.');
        return;
      }

      setSaving(true);
      const res = await changePassword(currentPassword, newPassword);
      setSaving(false);
      if (res.error) {
        setErr(res.error);
      }
    };

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="flex items-center gap-2.5 text-[#0A5424]">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
            <h1 className="font-display text-lg font-extrabold text-[#062E14]">
              Change Initial Password
            </h1>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            For security, you must replace the initial setup password before accessing the Admin
            Panel.
          </p>

          {err && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{err}</span>
            </div>
          )}

          <form onSubmit={handlePasswordUpdate} className="mt-5 space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                New Password (min 8 chars)
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={signOut}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Logout
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#063A18] disabled:opacity-60"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Update Password &amp; Continue
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return children;
}
