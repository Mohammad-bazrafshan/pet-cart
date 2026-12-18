import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";

function OwnerLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // بستن منو بعد از تغییر صفحه
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-clip bg-[#12161E] text-[#F4EFE6] selection:bg-[#E2B887]/30 selection:text-white"
    >
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* پس‌زمینه هنگام باز بودن منو در موبایل */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <div className="min-w-0 lg:mr-72">
        {/* دکمه منو فقط در موبایل */}
        <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#171D28]/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="باز کردن منو"
            aria-expanded={isSidebarOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#12161E] text-[#F4EFE6] transition hover:border-[#E2B887]/40 hover:text-[#E2B887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B887]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <span className="text-sm font-extrabold text-white">
            پنل کاربری پت‌کارت
          </span>
        </div>

        <Header />

        <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default OwnerLayout;