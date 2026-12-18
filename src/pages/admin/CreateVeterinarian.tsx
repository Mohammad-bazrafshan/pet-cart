import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  createAdminVeterinarian,
  getAdminClinics,
  type AdminClinic,
} from "../../services/AdminService";

function CreateVeterinarian() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialClinicId = searchParams.get("clinicId") || "";

  const [clinics, setClinics] = useState<AdminClinic[]>([]);
  const [clinicId, setClinicId] = useState(initialClinicId);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [phone, setPhone] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [specialty, setSpecialty] = useState("");

  const [loadingClinics, setLoadingClinics] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadClinics() {
      try {
        const data = await getAdminClinics();
        setClinics(data);
      } catch (err) {
        console.error(err);
        setError("دریافت فهرست کلینیک‌ها ناموفق بود.");
      } finally {
        setLoadingClinics(false);
      }
    }

    loadClinics();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (
      !fullName.trim() ||
      !email.trim() ||
      !password ||
      !phone.trim() ||
      !licenseNumber.trim() ||
      !specialty.trim() ||
      !clinicId
    ) {
      setError("لطفاً تمام فیلدهای الزامی را تکمیل کنید.");
      return;
    }

    if (password.length < 8) {
      setError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    try {
      setSubmitting(true);

      await createAdminVeterinarian({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: phone.trim(),
        licenseNumber: licenseNumber.trim(),
        specialty: specialty.trim(),
        clinicId: Number(clinicId),
      });

      setSuccess("حساب کاربری و اطلاعات دامپزشک با موفقیت ثبت شدند.");

      setTimeout(() => {
        navigate(`/admin/clinics/${clinicId}`);
      }, 1000);
    } catch (err: unknown) {
      console.error(err);

      const message =
        typeof err === "object" && err !== null && "response" in err
          ? (
              err as {
                response?: {
                  data?: { message?: string };
                };
              }
            ).response?.data?.message
          : undefined;

      setError(message || "ثبت دامپزشک با خطا مواجه شد.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15";

  return (
    <div dir="rtl" className="mx-auto max-w-3xl space-y-6 text-[#F4EFE6]">
      <div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-3 text-sm font-semibold text-[#E2B887] transition hover:underline"
        >
          ← بازگشت
        </button>

        <h2 className="text-2xl font-black text-white">ثبت دامپزشک جدید</h2>

        <p className="mt-2 text-sm text-slate-400">
          اطلاعات حرفه‌ای و مشخصات ورود دامپزشک را وارد کنید. با ثبت این فرم،
          حساب کاربری دامپزشک نیز ساخته می‌شود.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-xl shadow-black/25"
      >
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-semibold text-slate-300"
          >
            نام و نام خانوادگی *
          </label>

          <input
            id="fullName"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className={inputClass}
            placeholder="نام کامل دامپزشک"
            autoComplete="name"
            required
          />
        </div>

        <div className="space-y-4 rounded-2xl border border-[#E2B887]/25 bg-[#E2B887]/10 p-4">
          <h3 className="font-bold text-white">اطلاعات حساب کاربری</h3>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              ایمیل ورود *
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
              placeholder="vet@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              رمز عبور *
            </label>

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
              placeholder="حداقل ۸ کاراکتر"
              autoComplete="new-password"
              minLength={8}
              required
            />

            <label className="mt-2 flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(event) => setShowPassword(event.target.checked)}
                className="accent-[#E2B887]"
              />
              نمایش رمز عبور
            </label>

            <p className="mt-2 text-xs text-slate-400">
              این مشخصات را به‌صورت امن در اختیار دامپزشک قرار بده. رمز عبور در
              دیتابیس به‌صورت هش‌شده ذخیره می‌شود.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              شماره تماس *
            </label>

            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={inputClass}
              placeholder="شماره تماس"
              autoComplete="tel"
              required
            />
          </div>

          <div>
            <label
              htmlFor="licenseNumber"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              شماره نظام دامپزشکی *
            </label>

            <input
              id="licenseNumber"
              value={licenseNumber}
              onChange={(event) => setLicenseNumber(event.target.value)}
              className={inputClass}
              placeholder="شماره نظام"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="specialty"
            className="mb-2 block text-sm font-semibold text-slate-300"
          >
            تخصص *
          </label>

          <input
            id="specialty"
            value={specialty}
            onChange={(event) => setSpecialty(event.target.value)}
            className={inputClass}
            placeholder="مثلاً بیماری‌های حیوانات خانگی"
            required
          />
        </div>

        <div>
          <label
            htmlFor="clinicId"
            className="mb-2 block text-sm font-semibold text-slate-300"
          >
            کلینیک محل فعالیت *
          </label>

          <select
            id="clinicId"
            value={clinicId}
            onChange={(event) => setClinicId(event.target.value)}
            className={inputClass}
            required
            disabled={loadingClinics || clinics.length === 0}
          >
            <option value="">
              {loadingClinics ? "در حال دریافت کلینیک‌ها..." : "انتخاب کلینیک"}
            </option>

            {clinics.map((clinic) => (
              <option key={clinic.id} value={String(clinic.id)}>
                {clinic.name}
              </option>
            ))}
          </select>

          {!loadingClinics && clinics.length === 0 && (
            <p className="mt-2 text-sm text-rose-400">
              کلینیکی برای انتخاب وجود ندارد.
            </p>
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300"
          >
            {error}
          </p>
        )}

        {success && (
          <p
            role="status"
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300"
          >
            {success}
          </p>
        )}

        <div className="flex flex-wrap gap-3 border-t border-white/[0.06] pt-4">
          <button
            type="submit"
            disabled={submitting || loadingClinics}
            className="rounded-full bg-[#E2B887] px-6 py-2.5 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "در حال ثبت..." : "ثبت دامپزشک و ایجاد حساب"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-[#2C3545] bg-[#12161E] px-6 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.04]"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateVeterinarian;