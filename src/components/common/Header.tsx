import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import { getApiErrorMessage } from "../../api/client";
import { useState } from "react";

const pageTitles: Record<string, string> = {
  "/dashboard": "داشبورد",
  "/dashboard/pets": "حیوانات من",
  "/dashboard/pets/new": "افزودن حیوان",
  "/dashboard/appointments": "نوبت‌های دامپزشکی",
  "/dashboard/reminders": "یادآوری‌ها",
  "/dashboard/service-providers": "مربی‌ها و پت‌واکرها",
  "/dashboard/service-bookings": "رزروهای خدمات",
  "/dashboard/profile": "پروفایل من",
};

function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  const pageTitle =
    pathname.startsWith("/dashboard/pets/") &&
    pathname !== "/dashboard/pets/new"
      ? "پرونده سلامت"
      : pageTitles[pathname] ?? "پت‌کارت";

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#12161E]/85 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E2B887] shadow-[0_0_8px_rgba(226,184,135,0.6)]" />
            <p className="text-lg font-black tracking-tight text-[#F4EFE6] sm:text-xl">
              {pageTitle}
            </p>
          </div>
          <p className="mt-1 pr-4 text-xs font-medium text-slate-400 sm:text-sm">
            همراه همیشگی سلامت دوست کوچکت
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-[#171D28]/90 px-3 py-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E2B887]/15 text-base font-black text-[#E2B887] ring-1 ring-[#E2B887]/30">
              {user?.name.slice(0, 1) ?? "م"}
            </span>

            <div className="hidden pl-1 sm:block">
              <p className="text-sm font-bold text-[#F4EFE6]">
                {user?.name ?? "کاربر پت‌کارت"}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[#E2B887]/80">
                {user?.demo ? "حالت نمایشی" : "صاحب حیوان خانگی"}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="خروج از حساب کاربری"
            onClick={async () => {
              setLogoutError("");

              try {
                await logout();
                navigate("/login", { replace: true });
              } catch (error) {
                setLogoutError(getApiErrorMessage(error));
              }
            }}
            className="inline-flex h-[52px] items-center justify-center rounded-2xl border border-white/[0.08] bg-[#171D28] px-4 text-sm font-bold text-slate-300 transition hover:border-rose-500/35 hover:bg-rose-500/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B887]"
          >
            <svg
              viewBox="0 0 24 24"
              className="ml-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 17l5-5-5-5M15 12H3" />
              <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
            </svg>
            <span className="hidden sm:inline">خروج</span>
          </button>
        </div>
      </div>

      {logoutError && (
        <p
          className="mt-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
          role="alert"
        >
          {logoutError}
        </p>
      )}
    </header>
  );
}

export default Header;