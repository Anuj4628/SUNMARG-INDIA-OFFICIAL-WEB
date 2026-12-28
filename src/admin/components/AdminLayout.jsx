import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FileText, LayoutDashboard, LogOut, Menu, PhoneCall, X } from 'lucide-react';
import { SeoHead } from '@/components/seo/SeoHead';
import { useAdminAuth } from '@/admin/hooks/useAdminAuth';
import { ROUTE_PATHS } from '@/routes/routePaths';

const NAV_ITEMS = [
  { label: 'Dashboard', to: ROUTE_PATHS.ADMIN_DASHBOARD, icon: LayoutDashboard },
  { label: 'Blogs', to: ROUTE_PATHS.ADMIN_BLOGS, icon: FileText },
  { label: 'Contact', to: ROUTE_PATHS.ADMIN_CONTACT, icon: PhoneCall },
];

export function AdminLayout({ title, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, signOut } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate(ROUTE_PATHS.ADMIN_LOGIN, { replace: true });
  };

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <SeoHead
        title={`${title} | SUNMARG INDIA Admin`}
        description="SUNMARG INDIA Admin Panel."
        robots="noindex, nofollow"
        path=""
      />

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Minimal Sidebar: ONLY Dashboard, Blogs, Contact, Logout */}
      <aside
        aria-label="Admin Navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col bg-[#062E14] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <div>
            <p className="font-display text-sm font-extrabold tracking-[0.12em] uppercase">
              SUNMARG INDIA
            </p>
            <p className="text-[11px] text-[#A8DFBA]">Admin Panel</p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
            className="rounded p-1 text-emerald-100/80 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0A5424] text-white'
                      : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-emerald-100/85 hover:bg-red-500/15 hover:text-red-200"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-[#062E14] sm:text-xl">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-semibold text-slate-600 sm:inline">
              Signed in as <strong className="text-[#062E14]">{admin?.username || 'admin'}</strong>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children || <Outlet />}</main>
      </div>
    </div>
  );
}
