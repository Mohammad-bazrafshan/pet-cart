import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  Users,
  Building2,
  Handshake,
  UserRoundCog,
  PawPrint,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/useAuth";

const navItems = [
  {
    label: "داشبورد",
    to: "/admin",
    end: true,
    icon: LayoutDashboard,
  },
  {
    label: "مدیریت کاربران",
    to: "/admin/users",
    end: false,
    icon: Users,
  },
  {
    label: "مدیریت کلینیک‌ها",
    to: "/admin/clinics",
    end: false,
    icon: Building2,
  },
  {
    label: "درخواست‌های همکاری کلینیک و دامپزشک",
    to: "/admin/cooperation-requests",
    end: false,
    icon: Handshake,
  },
  {
    label: "درخواست‌های ترینر و واکر",
    to: "/admin/providers",
    end: false,
    icon: UserRoundCog,
  },
];

function AdminLayout() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div dir="rtl" className="min-h-screen bg-[#12161E] text-[#F4EFE6]">
      {/* نوار بالای صفحه */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#171D28]/90 backdrop-blur-xl">
        <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-3 md:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* دکمه منوی موبایل */}
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label={sidebarOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={sidebarOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#12161E] text-[#F4EFE6] transition hover:border-[#E2B887]/40 hover:text-[#E2B887] md:hidden"
            >
              {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            {/* عنوان Navbar موبایل */}
            <div className="min-w-0 md:hidden">
              <h1 className="truncate text-base font-bold text-white">
                پنل مدیریت
              </h1>
              <p className="text-xs text-slate-400">
                مدیریت کاربران و کلینیک‌ها
              </p>
            </div>

            {/* عنوان Navbar دسکتاپ */}
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-white">پنل مدیریت</h1>
              <p className="mt-0.5 text-sm text-slate-400">
                مدیریت کاربران و کلینیک‌ها
              </p>
            </div>
          </div>

          {/* اطلاعات کاربر و دکمه خروج */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-white">
                {user?.name || "مدیر سیستم"}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                {user?.email || ""}
              </p>
            </div>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 sm:gap-2 sm:px-4"
            >
              <LogOut size={17} />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* پس‌زمینه تیره هنگام باز بودن سایدبار موبایل */}
        {sidebarOpen && (
          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          />
        )}

        {/* سایدبار */}
        <aside
          className={`fixed inset-y-0 right-0 z-50 flex h-screen w-72 max-w-[85vw] flex-col border-l border-white/[0.06] bg-[#171D28] shadow-2xl transition-transform duration-300 ease-in-out md:sticky md:top-16 md:z-20 md:h-[calc(100vh-4rem)] md:max-w-none md:translate-x-0 md:shadow-none ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* سربرگ سایدبار */}
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20">
                <PawPrint size={24} />
              </div>

              <div>
                <h2 className="text-lg font-black text-white">
                  Pet<span className="text-[#E2B887]">Card</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">پنل مدیریت</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="بستن سایدبار"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/[0.06] hover:text-white md:hidden"
            >
              <X size={20} />
            </button>
          </div>

          {/* لینک‌های سایدبار */}
          <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
            <p className="mb-3 px-3 text-xs font-semibold text-slate-500">
              منوی اصلی
            </p>

            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20"
                        : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={20}
                        className={
                          isActive
                            ? "text-[#1A1612]"
                            : "text-slate-400 group-hover:text-[#E2B887]"
                        }
                      />

                      <span className="flex-1 leading-6">{item.label}</span>

                      {isActive && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#1A1612]" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* بخش اطلاعات پنل؛ بدون دکمه خروج */}
          <div className="border-t border-white/[0.06] p-4">
            <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E2B887]/15 text-[#E2B887]">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">دسترسی مدیر</p>
                  <p className="mt-1 text-xs text-slate-400">
                    مدیریت سامانه PetCard
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* محتوای اصلی */}
        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;