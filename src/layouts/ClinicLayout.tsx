import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const navItems = [
  { title: "داشبورد", path: "/clinic", end: true, icon: "⌂" },
  { title: "مدیریت نوبت‌ها", path: "/clinic/appointments", icon: "▦" },
  { title: "پرونده بیماران", path: "/clinic/patients", icon: "▤" },
  {
    title: "درخواست‌های همکاری",
    path: "/clinic/veterinarian-applications",
    icon: "♙",
  },
];

function ClinicLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#12161E] text-[#F4EFE6]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#171D28]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[84px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887] text-2xl text-[#1A1612] shadow-lg shadow-[#E2B887]/20">
              🐾
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-white">
                پت‌<span className="text-[#E2B887]">کارت</span>
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-400">
                پنل مدیریت کلینیک
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-left sm:block">
              <p className="text-sm font-bold text-white">
                {user?.name || "کاربر کلینیک"}
              </p>
              <p className="mt-1 text-xs font-medium text-[#E2B887]">
                {user?.role === "veterinarian" ? "دامپزشک" : "عضو کلینیک"}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E2B887]/30 bg-[#E2B887]/15 text-lg font-extrabold text-[#E2B887]">
              {(user?.name || "ک").charAt(0)}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex shrink-0 items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 focus:outline-none focus:ring-2 focus:ring-rose-400/40 sm:px-4"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <path d="m16 17 5-5-5-5" />
                <path d="M21 12H9" />
              </svg>
              <span className="hidden sm:inline">خروج از حساب</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-white/[0.06] bg-[#171D28]">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                [
                  "flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5",
                  "text-sm font-bold transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-[#E2B887]/40",
                  isActive
                    ? "border-[#E2B887] bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20"
                    : "border-transparent bg-[#12161E] text-slate-300 hover:border-[#E2B887]/35 hover:text-white",
                ].join(" ")
              }
            >
              <span className="text-xl leading-none" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.title}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Main */}
      <main className="mx-auto min-h-[calc(100vh-160px)] max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#0D1017] px-4 py-4 text-center text-sm font-medium text-slate-500">
        پت‌کارت؛ مراقبت بهتر، زندگی سالم‌تر
      </footer>
    </div>
  );
}

export default ClinicLayout;