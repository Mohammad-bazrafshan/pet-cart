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
      className="min-h-screen overflow-x-clip bg-[#0D1525] text-slate-200 selection:bg-sky-500/30 selection:text-sky-100"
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
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-sm lg:hidden"
        />
      )}

      <div className="min-w-0 lg:mr-72">
        {/* دکمه منو فقط در موبایل */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#10192B]/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="باز کردن منو"
            aria-expanded={isSidebarOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-[#141F35] text-slate-200 transition hover:border-sky-400/45 hover:bg-[#182540] hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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

          <span className="text-sm font-extrabold text-slate-100">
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