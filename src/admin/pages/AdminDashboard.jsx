import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  Database,
  Edit3,
  FileEdit,
  FileText,
  Inbox,
  Loader2,
  PhoneCall,
  Plus,
  RefreshCw,
  X,
} from 'lucide-react';
import { AdminLayout } from '@/admin/components/AdminLayout';
import { phpCmsApi } from '@/services/phpCmsApi';
import { ROUTE_PATHS } from '@/routes/routePaths';

export function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    totalEnquiries: 0,
  });
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [activeEnquiry, setActiveEnquiry] = useState(null);
  const [backupMsg, setBackupMsg] = useState('');
  const [backingUp, setBackingUp] = useState(false);

  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [blogRes, enqRes] = await Promise.all([
        phpCmsApi.listBlogs({ scope: 'all' }),
        phpCmsApi.listEnquiries(),
      ]);
      const blogs = blogRes.blogs || [];
      const enquiries = enqRes.enquiries || [];
      setStats({
        totalBlogs: blogs.length,
        publishedBlogs: blogs.filter((b) => b.status === 'published').length,
        draftBlogs: blogs.filter((b) => b.status === 'draft').length,
        totalEnquiries: enquiries.length,
      });
      setRecentBlogs(blogs.slice(0, 5));
      setRecentEnquiries(enquiries.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleBackup = async () => {
    setBackingUp(true);
    setBackupMsg('');
    try {
      const res = await phpCmsApi.createBackup();
      setBackupMsg(`Backup created: ${res.filename || 'snapshot saved'}`);
    } catch (err) {
      setBackupMsg(err.message || 'Backup failed.');
    } finally {
      setBackingUp(false);
    }
  };

  return (
    <AdminLayout title="Dashboard">
      {/* Welcome Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#062E14] sm:text-2xl">
            Welcome back, Admin
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Manage your SUNMARG INDIA website content from one place.
          </p>
          <p className="mt-1.5 text-xs font-semibold text-[#0A5424]">{todayFormatted}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={backingUp}
            onClick={handleBackup}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <Database className="h-3.5 w-3.5 text-[#0A5424]" />
            {backingUp ? 'Backing up...' : 'Backup SQLite DB'}
          </button>
          <Link
            to={`${ROUTE_PATHS.ADMIN_BLOGS}?new=1`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-4 py-2 text-xs font-bold text-white hover:bg-[#063A18]"
          >
            <Plus className="h-4 w-4" />
            Add New Blog
          </Link>
        </div>
      </div>

      {backupMsg && (
        <div className="mb-5 rounded-lg border border-[#0A5424]/25 bg-[#E6F1EA] px-4 py-2.5 text-xs font-semibold text-[#062E14]">
          {backupMsg}
        </div>
      )}

      {error && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={loadDashboard}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">Total Blogs</p>
            <BookOpen className="h-4 w-4 text-[#0A5424]" />
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#062E14]">
            {loading ? '—' : stats.totalBlogs}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
              Published Blogs
            </p>
            <FileText className="h-4 w-4 text-[#0A5424]" />
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#062E14]">
            {loading ? '—' : stats.publishedBlogs}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">Draft Blogs</p>
            <FileEdit className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#062E14]">
            {loading ? '—' : stats.draftBlogs}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
              Total Enquiries
            </p>
            <Inbox className="h-4 w-4 text-[#0A5424]" />
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#062E14]">
            {loading ? '—' : stats.totalEnquiries}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-4">
        <span className="mr-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
          Quick Actions:
        </span>
        <Link
          to={`${ROUTE_PATHS.ADMIN_BLOGS}?new=1`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#063A18]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add New Blog
        </Link>
        <Link
          to={ROUTE_PATHS.ADMIN_BLOGS}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
        >
          <FileText className="h-3.5 w-3.5 text-[#0A5424]" />
          View All Blogs
        </Link>
        <Link
          to={`${ROUTE_PATHS.ADMIN_CONTACT}?tab=settings`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#0A5424]" />
          Manage Contact
        </Link>
        <Link
          to={`${ROUTE_PATHS.ADMIN_CONTACT}?tab=enquiries`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
        >
          <Inbox className="h-3.5 w-3.5 text-[#0A5424]" />
          View Enquiries
        </Link>
      </div>

      {/* Recent Blogs */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#062E14]">Recent Blogs</h2>
          <Link
            to={ROUTE_PATHS.ADMIN_BLOGS}
            className="text-xs font-bold text-[#0A5424] hover:underline"
          >
            View All &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 py-8 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin text-[#0A5424]" />
            Loading recent blogs...
          </div>
        ) : recentBlogs.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-slate-200 p-6 text-center">
            <p className="text-sm font-medium text-slate-600">No blogs found yet.</p>
            <Link
              to={`${ROUTE_PATHS.ADMIN_BLOGS}?new=1`}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-3.5 py-2 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Create First Blog
            </Link>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                <tr>
                  <th className="py-2 pr-4">Article</th>
                  <th className="py-2 pr-4">Category</th>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentBlogs.map((blog) => {
                  const thumb =
                    typeof blog.featuredImage === 'object'
                      ? blog.featuredImage?.src
                      : blog.featured_image;
                  return (
                    <tr key={blog.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-3">
                          {thumb ? (
                            <img
                              src={thumb}
                              alt=""
                              className="h-10 w-14 shrink-0 rounded border border-slate-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded border border-slate-200 bg-slate-100 text-[10px] font-bold text-slate-400">
                              IMG
                            </div>
                          )}
                          <span className="line-clamp-1 font-semibold text-slate-900">
                            {blog.title}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 text-slate-600">{blog.category}</td>
                      <td className="py-2.5 pr-4 text-xs text-slate-500">
                        {blog.published_date || blog.publishedDate || '—'}
                      </td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                            blog.status === 'published'
                              ? 'bg-[#E6F1EA] text-[#0A5424]'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {blog.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-right">
                        <Link
                          to={`${ROUTE_PATHS.ADMIN_BLOGS}?edit=${blog.id}`}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <Edit3 className="h-3.5 w-3.5 text-[#0A5424]" />
                          Edit
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Recent Enquiries */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#062E14]">Recent Enquiries</h2>
          <Link
            to={`${ROUTE_PATHS.ADMIN_CONTACT}?tab=enquiries`}
            className="text-xs font-bold text-[#0A5424] hover:underline"
          >
            View All &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 py-8 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin text-[#0A5424]" />
            Loading recent enquiries...
          </div>
        ) : recentEnquiries.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-slate-200 p-6 text-center">
            <p className="text-sm text-slate-500">No customer enquiries received yet.</p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                <tr>
                  <th className="py-2 pr-4">Customer</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Phone</th>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentEnquiries.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setActiveEnquiry(item)}
                    className="cursor-pointer hover:bg-slate-50"
                  >
                    <td className="py-2.5 pr-4 font-semibold text-slate-900">
                      {item.customer_name || item.full_name}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">{item.email}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{item.phone}</td>
                    <td className="py-2.5 pr-4 text-xs text-slate-500">
                      {(item.created_at || '').slice(0, 10)}
                    </td>
                    <td className="py-2.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                          item.status === 'resolved'
                            ? 'bg-[#E6F1EA] text-[#0A5424]'
                            : item.status === 'contacted'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Enquiry Detail Modal */}
      {activeEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#062E14]">
                  {activeEnquiry.customer_name || activeEnquiry.full_name}
                </h3>
                <p className="text-xs text-slate-500">
                  {activeEnquiry.service} &middot; {(activeEnquiry.created_at || '').slice(0, 10)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveEnquiry(null)}
                aria-label="Close"
                className="rounded p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>
                <strong>Phone:</strong> {activeEnquiry.phone}
              </p>
              <p>
                <strong>Email:</strong> {activeEnquiry.email}
              </p>
              <p>
                <strong>Status:</strong>{' '}
                <span className="capitalize">{activeEnquiry.status}</span>
              </p>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-800">
                {activeEnquiry.message}
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Link
                to={`${ROUTE_PATHS.ADMIN_CONTACT}?tab=enquiries`}
                className="rounded-lg bg-[#0A5424] px-4 py-2 text-xs font-bold text-white hover:bg-[#063A18]"
              >
                Manage in Contact
              </Link>
              <button
                type="button"
                onClick={() => setActiveEnquiry(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default AdminDashboard;
