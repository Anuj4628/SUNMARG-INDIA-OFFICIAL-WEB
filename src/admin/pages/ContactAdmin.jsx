import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye, Loader2, Search, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/admin/components/AdminLayout';
import { AdminConfirmDialog } from '@/admin/components/AdminConfirmDialog';
import { phpCmsApi } from '@/services/phpCmsApi';

export function ContactAdmin() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'settings' ? 'settings' : 'enquiries';
  const [tab, setTab] = useState(initialTab); // 'enquiries' | 'settings'
  const [notice, setNotice] = useState(null);

  // Contact Settings State
  const [settings, setSettings] = useState({
    company_phone: '',
    whatsapp_number: '',
    email: '',
    office_address: '',
    google_maps_url: '',
    business_hours: '',
    contact_heading: '',
    contact_description: '',
  });
  const [savingSettings, setSavingSettings] = useState(false);

  // Enquiries State
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeEnquiry, setActiveEnquiry] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoadingEnquiries(true);
    try {
      const [settingsRes, enqRes] = await Promise.all([
        phpCmsApi.getContactSettings(),
        phpCmsApi.listEnquiries({
          status: statusFilter === 'all' ? '' : statusFilter,
          search,
        }),
      ]);
      if (settingsRes.settings) {
        setSettings({
          company_phone: settingsRes.settings.company_phone || '',
          whatsapp_number: settingsRes.settings.whatsapp_number || '',
          email: settingsRes.settings.email || '',
          office_address: settingsRes.settings.office_address || '',
          google_maps_url: settingsRes.settings.google_maps_url || '',
          business_hours: settingsRes.settings.business_hours || '',
          contact_heading: settingsRes.settings.contact_heading || '',
          contact_description: settingsRes.settings.contact_description || '',
        });
      }
      setEnquiries(enqRes.enquiries || []);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setLoadingEnquiries(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setNotice(null);
    try {
      await phpCmsApi.updateContactSettings(settings);
      setNotice({ type: 'success', message: 'Contact information updated.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await phpCmsApi.updateEnquiryStatus(id, nextStatus);
      setNotice({ type: 'success', message: `Enquiry marked as ${nextStatus}.` });
      if (activeEnquiry?.id === id) {
        setActiveEnquiry((p) => ({ ...p, status: nextStatus }));
      }
      loadData();
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleDeleteEnquiry = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await phpCmsApi.deleteEnquiry(deleteTarget.id);
      setDeleteTarget(null);
      setNotice({ type: 'success', message: 'Enquiry deleted.' });
      loadData();
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout title="Contact & Enquiries">
      {notice && (
        <div
          role={notice.type === 'error' ? 'alert' : 'status'}
          className={`mb-5 rounded-lg border px-4 py-3 text-sm font-medium ${
            notice.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-[#0A5424]/25 bg-[#E6F1EA] text-[#062E14]'
          }`}
        >
          {notice.message}
        </div>
      )}

      {/* Simple 2-Tab Switcher */}
      <div className="mb-6 flex gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('enquiries')}
          className={`rounded-lg px-4 py-2 text-xs font-bold ${
            tab === 'enquiries'
              ? 'bg-[#0A5424] text-white'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Customer Enquiries
        </button>
        <button
          type="button"
          onClick={() => setTab('settings')}
          className={`rounded-lg px-4 py-2 text-xs font-bold ${
            tab === 'settings'
              ? 'bg-[#0A5424] text-white'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Contact Information
        </button>
      </div>

      {tab === 'settings' ? (
        <form
          onSubmit={handleSaveSettings}
          className="max-w-3xl space-y-4 rounded-xl border border-slate-200 bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">Company Phone</label>
              <input
                type="text"
                value={settings.company_phone}
                onChange={(e) => setSettings((p) => ({ ...p, company_phone: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">WhatsApp URL / Number</label>
              <input
                type="text"
                value={settings.whatsapp_number}
                onChange={(e) => setSettings((p) => ({ ...p, whatsapp_number: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">Email Address</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings((p) => ({ ...p, email: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Business Hours</label>
              <input
                type="text"
                value={settings.business_hours}
                onChange={(e) => setSettings((p) => ({ ...p, business_hours: e.target.value }))}
                placeholder="e.g., Mon–Sat, 10:00 AM – 6:30 PM"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Office Address</label>
            <textarea
              rows={2}
              value={settings.office_address}
              onChange={(e) => setSettings((p) => ({ ...p, office_address: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Google Maps URL</label>
            <input
              type="text"
              value={settings.google_maps_url}
              onChange={(e) => setSettings((p) => ({ ...p, google_maps_url: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Contact Page Heading</label>
            <input
              type="text"
              value={settings.contact_heading}
              onChange={(e) => setSettings((p) => ({ ...p, contact_heading: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Contact Page Description
            </label>
            <textarea
              rows={3}
              value={settings.contact_description}
              onChange={(e) =>
                setSettings((p) => ({ ...p, contact_description: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#063A18] disabled:opacity-60"
          >
            {savingSettings && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Save Changes
          </button>
        </form>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, phone, email..."
                className="w-60 rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 uppercase">
                  <tr>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loadingEnquiries ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                        Loading enquiries...
                      </td>
                    </tr>
                  ) : enquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                        No enquiries found.
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-bold text-slate-900">
                          {item.customer_name}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          <p>{item.phone}</p>
                          <p>{item.email}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-700">{item.service}</td>
                        <td className="px-4 py-3">
                          <select
                            value={item.status}
                            onChange={(e) => handleStatusChange(item.id, e.target.value)}
                            className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-bold capitalize"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500">
                          {(item.created_at || '').slice(0, 10)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setActiveEnquiry(item)}
                            aria-label="View enquiry"
                            className="mr-1 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            aria-label="Delete enquiry"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Enquiry View Modal */}
      {activeEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-base font-bold text-[#062E14]">
                {activeEnquiry.customer_name}
              </h3>
              <button
                type="button"
                onClick={() => setActiveEnquiry(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <strong>Phone:</strong> {activeEnquiry.phone}
              </p>
              <p>
                <strong>Email:</strong> {activeEnquiry.email}
              </p>
              <p>
                <strong>Service:</strong> {activeEnquiry.service}
              </p>
              <p>
                <strong>Message:</strong>
              </p>
              <p className="whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-slate-700">
                {activeEnquiry.message}
              </p>
            </div>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Enquiry?"
        message={`Delete the enquiry from "${deleteTarget?.customer_name}"?`}
        loading={deleting}
        onConfirm={handleDeleteEnquiry}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}

export default ContactAdmin;
