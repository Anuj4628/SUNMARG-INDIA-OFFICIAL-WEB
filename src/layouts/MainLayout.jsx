import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { FloatingContactButtons } from '@/components/common/FloatingContactButtons';

/**
 * Main application layout wrapper.
 * Currently renders only the Navbar and route Outlet.
 */
export function MainLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-[99px] lg:pt-[107px]">
        <Outlet />
      </main>
      <FloatingContactButtons />
    </div>
  );
}
