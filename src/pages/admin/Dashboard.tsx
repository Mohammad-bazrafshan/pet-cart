import { useEffect, useState } from "react";
import {
  getAdminDashboardStats,
  type AdminDashboardStats,
} from "../../services/AdminService";

function AdminDashboard() {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getAdminDashboardStats();

        setStats(data);
      } catch (error) {
        console.error(error);

        setError("دریافت آمار داشبورد با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6">
        <p className="text-sm text-slate-400">در حال دریافت آمار...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-6">
        <p className="text-sm text-rose-300">{error}</p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="text-[#F4EFE6]">
      <div className="mb-6 rounded-[2rem] bg-[#F7F3EB] px-6 py-7 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:px-8">
        <h2 className="text-2xl font-black text-[#1F1C18]">داشبورد مدیریت</h2>

        <p className="mt-1 text-sm text-[#6B6359]">
          نمای کلی از وضعیت سامانه پت‌کارت
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25">
          <p className="text-sm font-medium text-slate-400">کاربران</p>

          <p className="mt-3 text-4xl font-black text-[#E2B887]">
            {stats?.users ?? 0}
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25">
          <p className="text-sm font-medium text-slate-400">کلینیک‌ها</p>

          <p className="mt-3 text-4xl font-black text-white">
            {stats?.clinics ?? 0}
          </p>
        </div>

        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25">
          <p className="text-sm font-medium text-slate-400">دامپزشکان</p>

          <p className="mt-3 text-4xl font-black text-emerald-300">
            {stats?.veterinarians ?? 0}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;