import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

type Props = {
  providerType: "trainer" | "walker";
};

function ServiceProviderLayout({ providerType }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const isTrainer = providerType === "trainer";
  const title = isTrainer ? "پنل ترینر" : "پنل واکر";

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const linkClass = (path: string) =>
    `block rounded-2xl px-4 py-3 text-sm font-bold transition ${
      location.pathname === path
        ? "bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20"
        : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
    }`;

  return (
    <div dir="rtl" className="min-h-screen bg-[#12161E] text-[#F4EFE6]">
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#171D28]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link
            to={`/${providerType}`}
            className="text-xl font-black text-white"
          >
            پت‌<span className="text-[#E2B887]">کارت</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-4 py-2 text-sm font-bold text-[#E2B887]">
              {title}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>
              خروج از حساب
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-3xl border border-white/[0.06] bg-[#171D28] p-4 shadow-xl shadow-black/25">
          <p className="mb-4 px-3 text-xs font-bold text-slate-500">
            منوی اصلی
          </p>

          <Link
            to={`/${providerType}`}
            className={linkClass(`/${providerType}`)}
          >
            داشبورد
          </Link>

          <Link
            to={`/${providerType}/profile`}
            className={`mt-2 ${linkClass(`/${providerType}/profile`)}`}
          >
            پروفایل من
          </Link>

          <Link
            to={`/${providerType}/schedule`}
            className={`mt-2 ${linkClass(`/${providerType}/schedule`)}`}
          >
            <span className="ml-2">🗓️</span>
            برنامه کاری
          </Link>

          <Link
            to={`/${providerType}/bookings`}
            className={`mt-2 ${linkClass(`/${providerType}/bookings`)}`}
          >
            مدیریت نوبت‌ها
          </Link>

          <Link
            to="/"
            className="mt-2 block rounded-2xl px-4 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/[0.04] hover:text-[#E2B887]"
          >
            بازگشت به سایت
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 w-full rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 md:hidden"
          >
            خروج از حساب
          </button>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ServiceProviderLayout;