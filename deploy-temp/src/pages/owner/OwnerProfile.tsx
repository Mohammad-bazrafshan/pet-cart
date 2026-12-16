import { useEffect, useMemo, useState, type FormEvent } from "react";
import { getProvincesList, getCities } from "@code-plate/iran-cities";

import { api, getApiErrorMessage } from "../../api/client";
import { useAuth } from "../../context/useAuth";

type Profile = {
  phone: string;
  province: string;
  city: string;
  address: string;
};

const emptyProfile: Profile = {
  phone: "",
  province: "",
  city: "",
  address: "",
};

const provinces = getProvincesList();

export default function OwnerProfile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const cities = useMemo(
    () => (profile.province ? getCities(profile.province) : []),
    [profile.province],
  );

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const response = await api.get("/auth/me");

        if (!active) return;

        const savedProvince = response.data.province ?? "";
        const savedCity = response.data.city ?? "";

        // نام استان ذخیره‌شده را با فهرست کتابخانه تطبیق می‌دهیم.
        const matchedProvince = provinces.find(
          (province) =>
            province.fa === savedProvince || province.en === savedProvince,
        );

        const provinceValue = matchedProvince?.en ?? savedProvince;

        // شهر قبلی فقط در صورت تعلق به استان انتخاب‌شده حفظ می‌شود.
        const provinceCities = provinceValue ? getCities(provinceValue) : [];

        const matchedCity = provinceCities.find(
          (city) => city.fa === savedCity || city.en === savedCity,
        );

        setProfile({
          phone: response.data.phone ?? "",
          province: provinceValue,
          city: matchedCity?.en ?? savedCity,
          address: response.data.address ?? "",
        });
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err));
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (user?.demo) {
      setLoading(false);
      return () => {
        active = false;
      };
    }

    void loadProfile();

    return () => {
      active = false;
    };
  }, [user]);

  function updateField(field: keyof Profile, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
    setMessage("");
    setError("");
  }

  function handleProvinceChange(value: string) {
    setProfile((current) => ({
      ...current,
      province: value,
      city: "",
    }));

    setMessage("");
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (user?.demo) {
      setError("برای ذخیرهٔ پروفایل، ابتدا با حساب واقعی وارد شوید.");
      return;
    }

    if (profile.province && profile.city) {
      const validCity = cities.some(
        (city) => city.en === profile.city || city.fa === profile.city,
      );

      if (!validCity) {
        setError("لطفاً شهر را از فهرست شهرهای استان انتخاب کن.");
        return;
      }
    }

    // نام فارسی ذخیره می‌شود تا با فیلدهای فعلی دیتابیس سازگار باشد.
    const selectedProvince = provinces.find(
      (province) =>
        province.en === profile.province || province.fa === profile.province,
    );

    const selectedCity = cities.find(
      (city) => city.en === profile.city || city.fa === profile.city,
    );

    const payload = {
      ...profile,
      province: selectedProvince?.fa ?? profile.province,
      city: selectedCity?.fa ?? profile.city,
    };

    try {
      setSaving(true);

      const response = await api.patch("/auth/me", payload);
      const saved = response.data.user;

      setProfile({
        phone: saved.phone ?? "",
        province: selectedProvince?.en ?? profile.province,
        city: selectedCity?.en ?? profile.city,
        address: saved.address ?? "",
      });

      setMessage("اطلاعات پروفایل با موفقیت ذخیره شد.");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-700/80 bg-[#0F172A] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-sky-400 focus:bg-[#111B30] focus:ring-4 focus:ring-sky-500/15 disabled:cursor-not-allowed disabled:border-slate-800 disabled:bg-[#0B1220] disabled:text-slate-600";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-3xl rounded-3xl border border-slate-800 bg-[#141F35] p-8 text-sm text-slate-400 shadow-lg shadow-slate-950/40"
      >
        در حال دریافت اطلاعات پروفایل...
      </div>
    );
  }

  return (
    <main dir="rtl" className="mx-auto max-w-3xl space-y-6 text-slate-200">
      <header>
        <p className="text-xs font-bold text-sky-400">حساب کاربری</p>
        <h1 className="mt-1 text-2xl font-black text-slate-100">پروفایل من</h1>
        <p className="mt-2 text-sm text-slate-400">
          اطلاعات تماس و نشانی خودت را برای هماهنگی خدمات تکمیل کن.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-xl shadow-slate-950/50 sm:p-7">
        <div className="mb-6 flex items-center gap-3.5 border-b border-slate-800 pb-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/15 text-lg font-extrabold text-sky-300">
            {user?.name?.slice(0, 1) ?? "م"}
          </span>
          <div>
            <p className="font-bold text-slate-100">{user?.name}</p>
            <p className="mt-1 text-sm text-slate-400">{user?.email}</p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-500/35 bg-red-500/12 p-3.5 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {message && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-3.5 text-sm text-emerald-300"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-5">
          <div>
            <label
              htmlFor="profile-phone"
              className="mb-2 block text-sm font-bold text-slate-300"
            >
              شماره تماس
            </label>
            <input
              id="profile-phone"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              value={profile.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className={inputClass}
              placeholder="شماره تماس"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-province"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                استان
              </label>
              <select
                id="profile-province"
                value={profile.province}
                onChange={(event) => handleProvinceChange(event.target.value)}
                className={inputClass}
              >
                <option value="">انتخاب استان</option>
                {provinces.map((province) => (
                  <option key={province.id} value={province.en}>
                    {province.fa}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="profile-city"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                شهر
              </label>
              <select
                id="profile-city"
                value={profile.city}
                onChange={(event) => updateField("city", event.target.value)}
                disabled={!profile.province}
                className={inputClass}
              >
                <option value="">
                  {profile.province
                    ? "انتخاب شهر"
                    : "ابتدا استان را انتخاب کن"}
                </option>

                {cities.map((city) => (
                  <option key={city.id} value={city.en}>
                    {city.fa}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-address"
              className="mb-2 block text-sm font-bold text-slate-300"
            >
              نشانی کامل
            </label>
            <textarea
              id="profile-address"
              rows={4}
              maxLength={2000}
              value={profile.address}
              onChange={(event) => updateField("address", event.target.value)}
              className={inputClass}
              placeholder="خیابان، کوچه، پلاک و سایر جزئیات نشانی"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-gradient-to-l from-blue-600 to-sky-600 px-5 py-3.5 font-bold text-slate-50 shadow-lg shadow-slate-950/60 transition hover:from-blue-500 hover:to-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "در حال ذخیره..." : "ذخیرهٔ اطلاعات"}
          </button>
        </form>
      </section>
    </main>
  );
}