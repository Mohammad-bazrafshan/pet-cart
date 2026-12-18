import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  assignVeterinarianToClinic,
  getAdminClinicDetails,
  getAvailableVeterinarians,
  type AdminClinicDetails,
  type AvailableVeterinarian,
} from "../../services/AdminService";

function ClinicDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [clinic, setClinic] = useState<AdminClinicDetails | null>(null);
  const [veterinarians, setVeterinarians] = useState<AvailableVeterinarian[]>(
    [],
  );

  const [selectedVeterinarian, setSelectedVeterinarian] = useState("");
  const [specialty, setSpecialty] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingVeterinarians, setLoadingVeterinarians] = useState(true);

  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleAssignVeterinarian() {
    setFormError("");

    if (!id) {
      setFormError("شناسه کلینیک نامعتبر است.");
      return;
    }

    if (!selectedVeterinarian) {
      setFormError("لطفاً یک دامپزشک انتخاب کنید.");
      return;
    }

    if (!specialty.trim()) {
      setFormError("لطفاً تخصص دامپزشک را وارد کنید.");
      return;
    }

    try {
      setSubmitting(true);

      await assignVeterinarianToClinic(
        Number(id),
        Number(selectedVeterinarian),
        specialty.trim(),
      );

      const [clinicData, veterinariansData] = await Promise.all([
        getAdminClinicDetails(Number(id)),
        getAvailableVeterinarians(),
      ]);

      setClinic(clinicData);
      setVeterinarians(veterinariansData);

      setSelectedVeterinarian("");
      setSpecialty("");
    } catch (error) {
      console.error(error);
      setFormError("اتصال دامپزشک به کلینیک با خطا مواجه شد.");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    async function loadData() {
      try {
        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
          setError("شناسه کلینیک معتبر نیست.");
          return;
        }

        const [clinicData, veterinariansData] = await Promise.all([
          getAdminClinicDetails(Number(id)),
          getAvailableVeterinarians(),
        ]);

        setClinic(clinicData);
        setVeterinarians(veterinariansData);
      } catch (error) {
        console.error(error);
        setError("دریافت اطلاعات کلینیک با خطا مواجه شد.");
      } finally {
        setLoading(false);
        setLoadingVeterinarians(false);
      }
    }

    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 text-slate-300">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E2B887]/20 border-t-[#E2B887]" />
        <p className="text-sm font-medium">در حال دریافت اطلاعات کلینیک...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
        {error}
      </div>
    );
  }

  if (!clinic) {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
        کلینیک پیدا نشد.
      </div>
    );
  }

  const inputClass =
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15";

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      {/* عنوان و دکمه‌های صفحه */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate("/admin/clinics")}
            className="mb-3 text-sm font-semibold text-[#E2B887] transition hover:underline"
          >
            ← بازگشت به کلینیک‌ها
          </button>

          <h2 className="text-2xl font-black text-white">{clinic.name}</h2>

          <p className="mt-1 text-sm text-slate-400">
            جزئیات کلینیک و مدیریت دامپزشکان
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              navigate(`/admin/veterinarians/new?clinicId=${clinic.id}`)
            }
            className="rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E]"
          >
            + ثبت دامپزشک جدید
          </button>

          <button
            type="button"
            onClick={() => navigate(`/admin/clinics/${clinic.id}/edit`)}
            className="rounded-full border border-amber-400/30 bg-amber-500/15 px-5 py-2.5 text-sm font-bold text-amber-300 transition hover:bg-amber-500/25"
          >
            ویرایش کلینیک
          </button>
        </div>
      </div>

      {/* اطلاعات کلینیک */}
      <section className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25">
        <h3 className="mb-4 text-lg font-bold text-white">اطلاعات کلینیک</h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-4">
            <p className="text-xs text-slate-400">نام کلینیک</p>
            <p className="mt-1 font-bold text-white">{clinic.name}</p>
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-4">
            <p className="text-xs text-slate-400">شماره تماس</p>
            <p className="mt-1 font-bold text-white">
              {clinic.phone || "ثبت نشده"}
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-4">
            <p className="text-xs text-slate-400">آدرس</p>
            <p className="mt-1 font-bold text-white">
              {clinic.address || "ثبت نشده"}
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-4">
            <p className="text-xs text-slate-400">توضیحات</p>
            <p className="mt-1 font-bold text-white">
              {clinic.description || "توضیحی ثبت نشده"}
            </p>
          </div>
        </div>
      </section>

      {/* اتصال دامپزشک دارای حساب کاربری */}
      <section className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25">
        <h3 className="mb-4 text-lg font-bold text-white">
          اتصال دامپزشک دارای حساب کاربری
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="veterinarian"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              دامپزشک
            </label>

            <select
              id="veterinarian"
              value={selectedVeterinarian}
              onChange={(event) => setSelectedVeterinarian(event.target.value)}
              disabled={loadingVeterinarians}
              className={inputClass}
            >
              <option value="">
                {loadingVeterinarians
                  ? "در حال دریافت دامپزشکان..."
                  : "انتخاب دامپزشک"}
              </option>

              {veterinarians.map((vet) => (
                <option key={vet.id} value={vet.id}>
                  {vet.name} - {vet.email}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="specialty"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              تخصص
            </label>

            <input
              id="specialty"
              type="text"
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
              placeholder="مثلاً حیوانات خانگی"
              className={inputClass}
            />
          </div>
        </div>

        {formError && (
          <p
            role="alert"
            className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300"
          >
            {formError}
          </p>
        )}

        <button
          type="button"
          onClick={handleAssignVeterinarian}
          disabled={submitting || loadingVeterinarians}
          className="mt-5 rounded-full bg-[#E2B887] px-6 py-2.5 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "در حال اتصال..." : "اتصال به کلینیک"}
        </button>
      </section>

      {/* دامپزشکان کلینیک */}
      <section className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">دامپزشکان کلینیک</h3>

          <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3 py-1 text-xs font-bold text-[#E2B887]">
            {clinic.veterinarians.length} دامپزشک
          </span>
        </div>

        {clinic.veterinarians.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#2C3545] bg-[#12161E] p-6 text-center text-sm text-slate-400">
            هنوز دامپزشکی به این کلینیک اضافه نشده است.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-semibold text-slate-400">
                  <th className="px-4 py-3">نام</th>
                  <th className="px-4 py-3">ایمیل</th>
                  <th className="px-4 py-3">تخصص</th>
                </tr>
              </thead>

              <tbody>
                {clinic.veterinarians.map((vet) => (
                  <tr
                    key={vet.id}
                    className="border-b border-white/[0.06] last:border-0"
                  >
                    <td className="px-4 py-4 font-semibold text-white">
                      {vet.name}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-300">
                      {vet.email || "حساب کاربری ندارد"}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-300">
                      {vet.specialty || "ثبت نشده"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default ClinicDetails;