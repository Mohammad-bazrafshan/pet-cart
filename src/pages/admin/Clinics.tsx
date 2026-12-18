import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAdminClinics,
  deleteAdminClinic,
  type AdminClinic,
} from "../../services/AdminService";

function AdminClinics() {
  const [clinics, setClinics] = useState<AdminClinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deletingClinicId, setDeletingClinicId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [veterinarianFilter, setVeterinarianFilter] = useState("all");

  const navigate = useNavigate();

  useEffect(() => {
    async function loadClinics() {
      try {
        const data = await getAdminClinics();
        setClinics(data);
      } catch (error) {
        console.error(error);
        setError("دریافت لیست کلینیک‌ها با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    }

    loadClinics();
  }, []);

  const filteredClinics = clinics.filter((clinic) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      clinic.name.toLowerCase().includes(searchValue) ||
      (clinic.phone ?? "").toLowerCase().includes(searchValue) ||
      (clinic.address ?? "").toLowerCase().includes(searchValue);

    const veterinariansCount = clinic.veterinarians_count ?? 0;

    const matchesVeterinarianFilter =
      veterinarianFilter === "all" ||
      (veterinarianFilter === "with-vets" && veterinariansCount > 0) ||
      (veterinarianFilter === "without-vets" && veterinariansCount === 0);

    return matchesSearch && matchesVeterinarianFilter;
  });

  async function handleDeleteClinic(clinic: AdminClinic) {
    const confirmed = window.confirm(
      `آیا از حذف کلینیک «${clinic.name}» مطمئن هستید؟\nاین عملیات قابل بازگشت نیست.`,
    );

    if (!confirmed) return;

    setDeletingClinicId(clinic.id);
    setDeleteError("");
    setDeleteSuccess("");

    try {
      await deleteAdminClinic(clinic.id);

      setClinics((previousClinics) =>
        previousClinics.filter((item) => item.id !== clinic.id),
      );

      setDeleteSuccess(`کلینیک «${clinic.name}» با موفقیت حذف شد.`);
    } catch (error: any) {
      console.error("Delete clinic error:", error);

      const message = error.response?.data?.message;

      setDeleteError(message || "حذف کلینیک با خطا مواجه شد.");
    } finally {
      setDeletingClinicId(null);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6">
        <p className="text-sm text-slate-400">در حال دریافت کلینیک‌ها...</p>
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
      {deleteError && (
        <div className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
          <p className="text-sm text-rose-300">{deleteError}</p>

          <button
            type="button"
            onClick={() => setDeleteError("")}
            className="text-sm font-semibold text-rose-300 hover:text-rose-200"
          >
            بستن
          </button>
        </div>
      )}

      {deleteSuccess && (
        <div className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p className="text-sm text-emerald-300">{deleteSuccess}</p>

          <button
            type="button"
            onClick={() => setDeleteSuccess("")}
            className="text-sm font-semibold text-emerald-300 hover:text-emerald-200"
          >
            بستن
          </button>
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">مدیریت کلینیک‌ها</h2>
          <p className="mt-1 text-sm text-slate-400">
            لیست کلینیک‌های ثبت‌شده در پت‌کارت
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/clinics/new")}
          className="rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E]"
        >
          + ایجاد کلینیک جدید
        </button>
      </div>

      <div className="mb-6 rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/25">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="clinic-search"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              جست‌وجوی کلینیک
            </label>

            <input
              id="clinic-search"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="نام، تلفن یا آدرس کلینیک..."
              className="w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
            />
          </div>

          <div>
            <label
              htmlFor="veterinarian-filter"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              فیلتر بر اساس دامپزشک
            </label>

            <select
              id="veterinarian-filter"
              value={veterinarianFilter}
              onChange={(event) => setVeterinarianFilter(event.target.value)}
              className="w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
            >
              <option value="all">همه کلینیک‌ها</option>
              <option value="with-vets">دارای دامپزشک</option>
              <option value="without-vets">بدون دامپزشک</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <p className="text-sm text-slate-400">
            نمایش{" "}
            <span className="font-bold text-white">
              {filteredClinics.length}
            </span>{" "}
            از <span className="font-bold text-white">{clinics.length}</span>{" "}
            کلینیک
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setVeterinarianFilter("all");
            }}
            disabled={search === "" && veterinarianFilter === "all"}
            className="rounded-xl px-3 py-2 text-sm font-semibold text-[#E2B887] transition hover:bg-[#E2B887]/10 disabled:cursor-not-allowed disabled:text-slate-600 disabled:hover:bg-transparent"
          >
            پاک کردن فیلترها
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/25">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="border-b border-white/[0.06] bg-[#12161E]">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  نام کلینیک
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  تلفن
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  آدرس
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  تعداد دامپزشکان
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  عملیات
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredClinics.length > 0 ? (
                filteredClinics.map((clinic) => (
                  <tr
                    key={clinic.id}
                    className="border-b border-white/[0.06] last:border-0 transition hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 text-sm font-bold text-white">
                      {clinic.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-300">
                      {clinic.phone || "—"}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-300">
                      {clinic.address || "—"}
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3 py-1 text-xs font-bold text-[#E2B887]">
                        {clinic.veterinarians_count ?? 0}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/clinics/${clinic.id}`)
                          }
                          className="whitespace-nowrap rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3.5 py-2 text-xs font-bold text-[#E2B887] transition hover:bg-[#E2B887]/20"
                        >
                          مشاهده جزئیات
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteClinic(clinic)}
                          disabled={deletingClinicId !== null}
                          className="whitespace-nowrap rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingClinicId === clinic.id
                            ? "در حال حذف..."
                            : "حذف کلینیک"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    {clinics.length === 0
                      ? "هنوز کلینیکی ثبت نشده است."
                      : "کلینیکی با این مشخصات پیدا نشد."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminClinics;