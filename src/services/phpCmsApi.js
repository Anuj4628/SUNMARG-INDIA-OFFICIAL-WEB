import { blogArticles as staticBlogs } from '@/data/blog/blogData';
import { BLOG_CATEGORIES } from '@/data/blog/blogCategories';
import { contactDetails } from '@/data/contact/contactData';

let csrfToken = '';

export function setCsrfToken(token) {
  csrfToken = token || '';
}

export function getCsrfToken() {
  return csrfToken;
}

const DEV_SESSION_KEY = 'sunmarg_dev_admin_session';
const DEV_BLOGS_KEY = 'sunmarg_dev_blogs_v2';
const DEV_CONTACT_KEY = 'sunmarg_dev_contact_v2';
const DEV_ENQUIRIES_KEY = 'sunmarg_dev_enquiries_v2';

const DEV_CATEGORIES = BLOG_CATEGORIES.filter((c) => c !== 'All Articles').map((name, i) => ({
  id: i + 1,
  name,
}));

function resolveDevCategoryName(categoryId, fallback = 'Website Development') {
  const match = DEV_CATEGORIES.find((c) => String(c.id) === String(categoryId));
  return match ? match.name : fallback;
}

function getDevBlogs() {
  try {
    const raw = localStorage.getItem(DEV_BLOGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  const seeded = staticBlogs.map((b, idx) => ({
    ...b,
    id: b.id || idx + 1,
    status: 'published',
    deletedAt: null,
  }));
  try {
    localStorage.setItem(DEV_BLOGS_KEY, JSON.stringify(seeded));
  } catch {
    // ignore
  }
  return seeded;
}

function getDevContact() {
  try {
    const raw = localStorage.getItem(DEV_CONTACT_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    company_phone: contactDetails.phones[0]?.display || '+91 7021837104',
    whatsapp_number: contactDetails.whatsapp || 'https://wa.me/917021837104',
    email: contactDetails.email || 'sunmargind@gmail.com',
    office_address: contactDetails.address || '',
    google_maps_url: contactDetails.directionsUrl || '',
    business_hours: '',
    contact_heading: "Let's Start a Conversation",
    contact_description:
      'Have a project in mind or looking for the right business solutions? Our team is here to understand your requirements and help you move forward with confidence.',
  };
}

function getDevEnquiries() {
  try {
    const raw = localStorage.getItem(DEV_ENQUIRIES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [
    {
      id: 1,
      customer_name: 'Sample Local Enquiry',
      phone: '+91 9876543210',
      email: 'client@example.com',
      service: 'Website Development',
      message: 'Testing local admin enquiry view.',
      status: 'new',
      source_page: '/contact',
      created_at: new Date().toISOString(),
    },
  ];
}

function handleDevFallback(path, method, body) {
  if (path.startsWith('/api/auth/session.php')) {
    const active = sessionStorage.getItem(DEV_SESSION_KEY) === '1';
    return active
      ? { authenticated: true, admin: { username: 'SunmargInd', mustChangePassword: false }, csrfToken: 'dev-csrf' }
      : { authenticated: false };
  }
  if (path.startsWith('/api/auth/login.php')) {
    const { username, password } = body || {};
    if (username === 'SunmargInd' && password === 'sunmarg12345') {
      sessionStorage.setItem(DEV_SESSION_KEY, '1');
      return { ok: true, admin: { username: 'SunmargInd', mustChangePassword: false }, csrfToken: 'dev-csrf' };
    }
    const err = new Error('Invalid username or password.');
    err.status = 401;
    throw err;
  }
  if (path.startsWith('/api/auth/logout.php')) {
    sessionStorage.removeItem(DEV_SESSION_KEY);
    return { ok: true };
  }
  if (path.startsWith('/api/auth/change-password.php')) {
    return { ok: true };
  }
  if (path.startsWith('/api/blogs/list.php')) {
    const url = new URL(path, 'http://localhost');
    const scope = url.searchParams.get('scope') || 'public';
    let blogs = getDevBlogs();
    if (scope === 'public') {
      blogs = blogs.filter((b) => b.status === 'published' && !b.deletedAt);
    } else if (scope === 'trash') {
      blogs = blogs.filter((b) => Boolean(b.deletedAt));
    } else {
      blogs = blogs.filter((b) => !b.deletedAt);
    }
    return {
      blogs,
      categories: DEV_CATEGORIES,
    };
  }
  if (path.startsWith('/api/blogs/get.php')) {
    const url = new URL(path, 'http://localhost');
    const slug = url.searchParams.get('slug');
    const id = url.searchParams.get('id');
    const scope = url.searchParams.get('scope') || 'public';
    const blog = getDevBlogs().find((b) => {
      const matches = slug ? b.slug === slug : String(b.id) === String(id);
      if (!matches) return false;
      if (scope === 'public') {
        return b.status === 'published' && !b.deletedAt;
      }
      return true;
    });
    return { blog: blog || null };
  }
  if (path.startsWith('/api/blogs/create.php')) {
    const blogs = getDevBlogs();
    if (blogs.some((b) => b.slug === body.slug)) {
      const err = new Error('This URL slug is already in use. Please choose a unique slug.');
      err.status = 409;
      throw err;
    }
    const created = {
      ...body,
      id: Date.now(),
      category: resolveDevCategoryName(body.category_id),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      deletedAt: null,
    };
    blogs.unshift(created);
    localStorage.setItem(DEV_BLOGS_KEY, JSON.stringify(blogs));
    return { ok: true, id: created.id, slug: created.slug, blog: created };
  }
  if (path.startsWith('/api/blogs/update.php')) {
    const blogs = getDevBlogs().map((b) =>
      String(b.id) === String(body.id)
        ? {
            ...b,
            ...body,
            category: resolveDevCategoryName(body.category_id, b.category),
            updated_at: new Date().toISOString(),
          }
        : b,
    );
    localStorage.setItem(DEV_BLOGS_KEY, JSON.stringify(blogs));
    return { ok: true };
  }
  if (path.startsWith('/api/blogs/delete.php')) {
    let blogs = getDevBlogs();
    if (body.action === 'purge') {
      blogs = blogs.filter((b) => String(b.id) !== String(body.id));
    } else if (body.action === 'restore') {
      blogs = blogs.map((b) => (String(b.id) === String(body.id) ? { ...b, deletedAt: null } : b));
    } else {
      blogs = blogs.map((b) => (String(b.id) === String(body.id) ? { ...b, deletedAt: new Date().toISOString() } : b));
    }
    localStorage.setItem(DEV_BLOGS_KEY, JSON.stringify(blogs));
    return { ok: true };
  }
  if (path.startsWith('/api/contact/settings-get.php')) {
    return { settings: getDevContact() };
  }
  if (path.startsWith('/api/contact/settings-update.php')) {
    localStorage.setItem(DEV_CONTACT_KEY, JSON.stringify({ ...getDevContact(), ...body }));
    return { ok: true };
  }
  if (path.startsWith('/api/enquiries/list.php')) {
    return { enquiries: getDevEnquiries() };
  }
  if (path.startsWith('/api/enquiries/submit.php')) {
    const list = getDevEnquiries();
    list.unshift({
      id: Date.now(),
      customer_name: body.fullName,
      phone: body.phone,
      email: body.email,
      service: body.service,
      message: body.message,
      status: 'new',
      source_page: body.sourcePage || '/contact',
      created_at: new Date().toISOString(),
    });
    localStorage.setItem(DEV_ENQUIRIES_KEY, JSON.stringify(list));
    return { ok: true, id: list[0].id };
  }
  if (path.startsWith('/api/enquiries/update.php')) {
    const list = getDevEnquiries().map((e) => (String(e.id) === String(body.id) ? { ...e, status: body.status } : e));
    localStorage.setItem(DEV_ENQUIRIES_KEY, JSON.stringify(list));
    return { ok: true };
  }
  if (path.startsWith('/api/enquiries/delete.php')) {
    const list = getDevEnquiries().filter((e) => String(e.id) !== String(body.id));
    localStorage.setItem(DEV_ENQUIRIES_KEY, JSON.stringify(list));
    return { ok: true };
  }
  if (path.startsWith('/api/backup.php')) {
    return { ok: true, backups: [{ filename: 'dev-preview-backup.sqlite', size: 0, createdAt: new Date().toISOString() }] };
  }
  return { ok: true };
}

async function apiRequest(path, { method = 'GET', body = null, isFormData = false } = {}) {
  const headers = {};
  if (!isFormData && body !== null) {
    headers['Content-Type'] = 'application/json';
  }
  if (method !== 'GET' && csrfToken) {
    headers['X-CSRF-Token'] = csrfToken;
  }

  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: 'include',
      headers,
      body: isFormData ? body : body !== null ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    if (import.meta.env.DEV) {
      return handleDevFallback(path, method, body);
    }
    throw err;
  }

  const contentType = response.headers.get('content-type') || '';
  if (import.meta.env.DEV && !contentType.includes('application/json')) {
    return handleDevFallback(path, method, body);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || `Request failed (${response.status})`);
    err.status = response.status;
    err.code = data.code || '';
    throw err;
  }

  return data;
}

export const phpCmsApi = {
  // Auth
  getSession: () => apiRequest('/api/auth/session.php'),
  login: (username, password) =>
    apiRequest('/api/auth/login.php', { method: 'POST', body: { username, password } }),
  changePassword: (currentPassword, newPassword) =>
    apiRequest('/api/auth/change-password.php', {
      method: 'POST',
      body: { currentPassword, newPassword },
    }),
  logout: () => apiRequest('/api/auth/logout.php', { method: 'POST' }),

  // Blogs
  listBlogs: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiRequest(`/api/blogs/list.php${qs ? `?${qs}` : ''}`);
  },
  getBlog: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiRequest(`/api/blogs/get.php?${qs}`);
  },
  createBlog: (payload) => apiRequest('/api/blogs/create.php', { method: 'POST', body: payload }),
  updateBlog: (payload) => apiRequest('/api/blogs/update.php', { method: 'POST', body: payload }),
  deleteBlog: (id, action = 'soft_delete') =>
    apiRequest('/api/blogs/delete.php', { method: 'POST', body: { id, action } }),

  // Uploads
  uploadBlogImage: async (file) => {
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res = await apiRequest('/api/uploads/image-upload.php', {
        method: 'POST',
        body: fd,
        isFormData: true,
      });
      if (res?.url) return res;
    } catch (err) {
      if (!import.meta.env.DEV) throw err;
    }
    if (import.meta.env.DEV && file) {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });
      return { ok: true, url: dataUrl };
    }
    throw new Error('Image upload failed.');
  },
  deleteBlogImage: (url) =>
    apiRequest('/api/uploads/image-delete.php', { method: 'POST', body: { url } }),

  // Contact & Enquiries
  getContactSettings: () => apiRequest('/api/contact/settings-get.php'),
  updateContactSettings: (payload) =>
    apiRequest('/api/contact/settings-update.php', { method: 'POST', body: payload }),
  submitEnquiry: (payload) =>
    apiRequest('/api/enquiries/submit.php', { method: 'POST', body: payload }),
  listEnquiries: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiRequest(`/api/enquiries/list.php${qs ? `?${qs}` : ''}`);
  },
  updateEnquiryStatus: (id, status) =>
    apiRequest('/api/enquiries/update.php', { method: 'POST', body: { id, status } }),
  deleteEnquiry: (id) =>
    apiRequest('/api/enquiries/delete.php', { method: 'POST', body: { id } }),

  // SQLite Backup
  listBackups: () => apiRequest('/api/backup.php'),
  createBackup: () => apiRequest('/api/backup.php', { method: 'POST' }),
};
