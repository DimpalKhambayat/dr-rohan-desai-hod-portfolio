import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { BackToTop } from './BackToTop';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#253247]">
      <Header />
      <main key={pathname} className="flex-1 page-enter">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
