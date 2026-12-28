# SUNMARG INDIA — cPanel Admin Panel & Website Deployment Guide

This guide explains how to deploy the **SUNMARG INDIA** static React/Vite website together with the **PHP 8.1+ + SQLite** Admin CMS (`/admin`) onto traditional cPanel/Apache hosting.

---

## 1. Hosting Prerequisites

Verify in your **cPanel** dashboard:
- **PHP version**: PHP `8.1+` (or `8.2` / `8.3`)
- **PHP extensions enabled** (check *Select PHP Version* or *MultiPHP Manager*):
  - `pdo`
  - `pdo_sqlite`
  - `sqlite3`
  - `fileinfo` (for secure image upload MIME validation)
  - `json`
- **Apache `mod_rewrite`** enabled (standard on cPanel)

> **Important:** The SQLite database file is stored **outside `public_html`** in `../private/sunmarg_cms.sqlite` (one level above `public_html`, e.g., `/home/<cpanel-user>/private/`), so it is never directly downloadable from the web.

---

## 2. Upload & Extract Production Files

1. Upload `sunmargindia-cpanel-dist.zip` into your domain's document root (`public_html/` or addon domain folder) using **cPanel File Manager**.
2. Extract `sunmargindia-cpanel-dist.zip` inside `public_html/`.
   - Ensure `.htaccess` (hidden file — enable *Show Hidden Files* in cPanel File Manager Settings) is present in `public_html/`.
   - Ensure `api/` and `uploads/` folders are present in `public_html/`.
3. Verify directory permissions:
   - `public_html/uploads/blogs/` -> `755` (writable by PHP)
   - `../private/` (created automatically by `setup.php` if parent is writable, or create `/home/<cpanel-user>/private` manually with `750` permissions).

---

## 3. Run the One-Time Setup Script

1. Open your browser and visit:
   `https://sunmargindia.com/api/setup.php`
   *(or send a `GET`/`POST` request to it)*
2. `setup.php` will automatically:
   - Create `/home/<cpanel-user>/private/sunmarg_cms.sqlite`
   - Create all SQLite tables (`admins`, `blog_categories`, `blogs`, `contact_settings`, `enquiries`, `login_attempts`, `enquiry_rate_limits`)
   - Create the initial admin user (`SunmargInd` / `sunmarg12345`) with `must_change_password = 1`
   - Seed `contact_settings`, 8 blog categories, and all **25 blog articles** from `api/seed-blogs.json`
3. Once an admin exists, `setup.php` automatically locks itself and returns HTTP `403` on future requests. For extra hygiene, you may also delete `public_html/api/setup.php` after setup completes.

---

## 4. First Admin Login & Password Change

1. Visit:
   `https://sunmargindia.com/admin`
2. Sign in with the initial setup credentials:
   - **Username:** `SunmargInd`
   - **Password:** `sunmarg12345`
3. You will be immediately prompted to set a **new strong password** (minimum 8 characters) before accessing the Dashboard, Blogs, or Contact modules.

---

## 5. Verification Checklist on cPanel

- [ ] `https://sunmargindia.com/` loads the public homepage cleanly.
- [ ] `https://sunmargindia.com/admin` loads the Admin Login page (refreshing `/admin/blogs` or `/admin/contact` does not 404).
- [ ] `https://sunmargindia.com/api/contact/settings-get.php` returns JSON contact settings.
- [ ] Submitting the public Contact form at `/contact` saves the enquiry into SQLite and shows it under **Admin -> Contact -> Customer Enquiries**.
- [ ] Creating/editing a blog post under **Admin -> Blogs** immediately reflects on `/blog`, `/blog/<slug>`, and `/sitemap.xml`.
- [ ] Uploading a blog image saves into `/uploads/blogs/` and PHP execution inside `/uploads/` is blocked by `uploads/.htaccess`.
- [ ] Clicking **Backup SQLite DB** on the Admin Dashboard creates an atomic `VACUUM INTO` snapshot in `../private/backups/`.
