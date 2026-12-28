import { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { ROUTE_PATHS } from './routePaths';
import { HomePage } from '@/pages/home/HomePage';
import { AboutPage } from '@/pages/about/AboutPage';
import { ServicesPage } from '@/pages/services/ServicesPage';
import { ServiceDetailPage } from '@/pages/services/ServiceDetailPage';
import { CertificationPage } from '@/pages/certification/CertificationPage';
import { IsoCertificationPage } from '@/pages/certification/IsoCertificationPage';
import { CeCertificationPage } from '@/pages/certification/CeCertificationPage';
import { GstRegistrationPage } from '@/pages/certification/GstRegistrationPage';
import { MsmeRegistrationPage } from '@/pages/certification/MsmeRegistrationPage';
import { OtherCertificationsPage } from '@/pages/certification/OtherCertificationsPage';
import { PortfolioPage } from '@/pages/portfolio/PortfolioPage';
import { PortfolioDetailPage } from '@/pages/portfolio/PortfolioDetailPage';
import { BlogPage } from '@/pages/blog/BlogPage';
import { BlogDetailPage } from '@/pages/blog/BlogDetailPage';
import { ContactPage } from '@/pages/contact/ContactPage';
import { LocationServicePage } from '@/pages/locations/LocationServicePage';
import { maharashtraLocationPages } from '@/data/locations/maharashtraLocationsData';

const AdminAuthGuard = lazy(() =>
  import('@/admin/components/AdminAuthGuard').then((m) => ({ default: m.AdminAuthGuard })),
);
const AdminLogin = lazy(() =>
  import('@/admin/pages/AdminLogin').then((m) => ({ default: m.AdminLogin })),
);
const AdminDashboard = lazy(() =>
  import('@/admin/pages/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
);
const BlogsAdmin = lazy(() =>
  import('@/admin/pages/BlogsAdmin').then((m) => ({ default: m.BlogsAdmin })),
);
const ContactAdmin = lazy(() =>
  import('@/admin/pages/ContactAdmin').then((m) => ({ default: m.ContactAdmin })),
);

function AdminLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F5] text-sm font-semibold text-[#0A5424]">
      Loading Admin Panel...
    </div>
  );
}
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTE_PATHS.HOME} element={<HomePage />} />
        <Route path={ROUTE_PATHS.ABOUT} element={<AboutPage />} />
        <Route path={ROUTE_PATHS.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTE_PATHS.SERVICE_DETAIL} element={<ServiceDetailPage />} />
        <Route path={ROUTE_PATHS.CERTIFICATION} element={<CertificationPage />} />
        <Route path={ROUTE_PATHS.CERTIFICATION_ISO} element={<IsoCertificationPage />} />
        <Route path={ROUTE_PATHS.CERTIFICATION_CE} element={<CeCertificationPage />} />
        <Route path={ROUTE_PATHS.CERTIFICATION_GST} element={<GstRegistrationPage />} />
        <Route path={ROUTE_PATHS.CERTIFICATION_MSME} element={<MsmeRegistrationPage />} />
        <Route path={ROUTE_PATHS.CERTIFICATION_OTHER} element={<OtherCertificationsPage />} />
        <Route path={ROUTE_PATHS.PORTFOLIO} element={<PortfolioPage />} />
        <Route path={ROUTE_PATHS.PORTFOLIO_DETAIL} element={<PortfolioDetailPage />} />
        <Route path={ROUTE_PATHS.BLOG} element={<BlogPage />} />
        <Route path={ROUTE_PATHS.BLOG_DETAIL} element={<BlogDetailPage />} />
        <Route path={ROUTE_PATHS.CONTACT} element={<ContactPage />} />
        {maharashtraLocationPages.map((loc) => (
          <Route
            key={loc.slug}
            path={loc.path}
            element={<LocationServicePage slug={loc.slug} />}
          />
        ))}
        <Route path={ROUTE_PATHS.NOT_FOUND} element={<NotFoundPage />} />
      </Route>

      {/* Admin CMS Routes (outside MainLayout, no public Navbar or FloatingContactButtons) */}
      <Route
        path={ROUTE_PATHS.ADMIN_LOGIN}
        element={
          <Suspense fallback={<AdminLoadingFallback />}>
            <AdminLogin />
          </Suspense>
        }
      />
      <Route
        path={ROUTE_PATHS.ADMIN}
        element={
          <Suspense fallback={<AdminLoadingFallback />}>
            <AdminAuthGuard>
              <Outlet />
            </AdminAuthGuard>
          </Suspense>
        }
      >
        <Route index element={<Navigate to={ROUTE_PATHS.ADMIN_DASHBOARD} replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="blogs" element={<BlogsAdmin />} />
        <Route path="contact" element={<ContactAdmin />} />
        <Route path="*" element={<Navigate to={ROUTE_PATHS.ADMIN_DASHBOARD} replace />} />
      </Route>
    </Routes>
  );
}
