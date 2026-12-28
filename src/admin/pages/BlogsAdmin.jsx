import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Edit3, Eye, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/admin/components/AdminLayout';
import { AdminConfirmDialog } from '@/admin/components/AdminConfirmDialog';
import { BlogEditorModal } from '@/admin/components/BlogEditorModal';
import { phpCmsApi } from '@/services/phpCmsApi';

const PAGE_SIZE = 10;

export function BlogsAdmin() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [scope, setScope] = useState('all'); // 'all' | 'trash'
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Articles');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await phpCmsApi.listBlogs({ scope });
      setBlogs(res.blogs || []);
      setCategories(res.categories || []);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [scope]);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setEditingBlog(null);
      setEditorOpen(true);
      setSearchParams({}, { replace: true });
      return;
    }

    const editId = searchParams.get('edit');
    if (editId && blogs.length > 0) {
      const target = blogs.find((b) => String(b.id) === String(editId));
      if (target) {
        setEditingBlog(target);
        setEditorOpen(true);
      }
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, blogs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((b) => {
      if (scope === 'all' && statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (categoryFilter !== 'All Articles' && b.category !== categoryFilter) return false;
      if (!q) return true;
      return [b.title, b.slug, b.focus_keyword, b.category].join(' ').toLowerCase().includes(q);
    });
  }, [blogs, scope, statusFilter, categoryFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const action = scope === 'trash' ? 'purge' : 'soft_delete';
      await phpCmsApi.deleteBlog(deleteTarget.id, action);
      setNotice({
        type: 'success',
        message:
          action === 'purge'
            ? `"${deleteTarget.title}" permanently deleted.`
            : `"${deleteTarget.title}" moved to Trash.`,
      });
      setDeleteTarget(null);
      loadBlogs();
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setDeleting(false);
    }
  };

  const handleRestore = async (blog) => {
    try {
      await phpCmsApi.deleteBlog(blog.id, 'restore');
      setNotice({ type: 'success', message: `"${blog.title}" restored.` });
      loadBlogs();
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  return (
    <AdminLayout title="Blogs">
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

      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search blogs..."
              className="w-56 rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All Articles">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          {scope === 'all' && (
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          )}

          <button
            type="button"
            onClick={() => {
              setScope((s) => (s === 'all' ? 'trash' : 'all'));
              setPage(1);
            }}
            className={`rounded-lg border px-3 py-2 text-xs font-bold ${
              scope === 'trash'
                ? 'border-red-300 bg-red-50 text-red-700'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {scope === 'trash' ? 'Viewing Trash' : 'Trash'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingBlog(null);
            setEditorOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-4 py-2 text-xs font-bold text-white hover:bg-[#063A18]"
        >
          <Plus className="h-4 w-4" />
          Add New Blog
        </button>
      </div>

      {/* Blogs Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">Blog</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Published Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                    Loading blogs...
                  </td>
                </tr>
              ) : paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                    No blogs found.
                  </td>
                </tr>
              ) : (
                paginated.map((blog) => (
                  <tr key={blog.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {blog.featured_image ? (
                          <img
                            src={blog.featured_image}
                            alt={blog.featured_image_alt || blog.title}
                            className="h-11 w-16 shrink-0 rounded border border-slate-200 object-cover"
                          />
                        ) : (
                          <div className="h-11 w-16 shrink-0 rounded border border-slate-200 bg-slate-100" />
                        )}
                        <div className="min-w-0 max-w-sm">
                          <p className="truncate font-bold text-slate-900">{blog.title}</p>
                          <p className="truncate font-mono text-xs text-slate-500">/{blog.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{blog.category}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {(blog.published_at || blog.created_at || '').slice(0, 10)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${
                          blog.status === 'published'
                            ? 'bg-[#E6F1EA] text-[#0A5424]'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {scope === 'trash' ? (
                          <button
                            type="button"
                            onClick={() => handleRestore(blog)}
                            aria-label="Restore blog"
                            className="rounded-lg p-1.5 text-[#0A5424] hover:bg-[#E6F1EA]"
                          >
                            <RotateCcw className="h-4 w-4" />
                          </button>
                        ) : (
                          <>
                            <a
                              href={`/blog/${blog.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Preview live URL"
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                            >
                              <Eye className="h-4 w-4" />
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingBlog(blog);
                                setEditorOpen(true);
                              }}
                              aria-label={`Edit ${blog.title}`}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0A5424]"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(blog)}
                          aria-label={`Delete ${blog.title}`}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
            <span>
              Page {page} of {totalPages} ({filtered.length} blogs)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded border border-slate-200 px-3 py-1 font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded border border-slate-200 px-3 py-1 font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {editorOpen && (
        <BlogEditorModal
          initialBlog={editingBlog}
          categories={categories}
          onClose={() => setEditorOpen(false)}
          onSaved={(msg) => {
            setNotice({ type: 'success', message: msg });
            loadBlogs();
          }}
          onError={(msg) => setNotice({ type: 'error', message: msg })}
        />
      )}

      <AdminConfirmDialog
        open={Boolean(deleteTarget)}
        title={scope === 'trash' ? 'Permanently Delete Blog?' : 'Move Blog to Trash?'}
        message={
          scope === 'trash'
            ? `Permanently delete "${deleteTarget?.title}"? This cannot be undone.`
            : `Move "${deleteTarget?.title}" to Trash? You can restore it anytime from Trash.`
        }
        confirmLabel={scope === 'trash' ? 'Delete Permanently' : 'Move to Trash'}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}

export default BlogsAdmin;
