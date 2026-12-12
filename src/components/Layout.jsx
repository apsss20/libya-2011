import { Outlet } from 'react-router-dom';
import BackToTop from './BackToTop';
import DesertBackdrop from './DesertBackdrop';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip text-ink">
      <DesertBackdrop />
      <Header />
      <main className="relative z-10 flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Outlet />
        </div>
      </main>
      <BackToTop />
      <Footer />
    </div>
  );
}