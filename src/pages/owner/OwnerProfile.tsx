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

        const matchedProvince = provinces.find(
          (province) =>
            province.fa === savedProvince || province.en === savedProvince,
        );

        const provinceValue = matchedProvince?.en ?? savedProvince;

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
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3.5 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15 disabled:cursor-not-allowed disabled:opacity-40";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-3xl rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-8 text-sm text-[#E2B887] shadow-xl shadow-black/40"
      >
        در حال دریافت اطلاعات پروفایل...
      </div>
    );
  }

  return (
    <main dir="rtl" className="mx-auto max-w-3xl space-y-6 text-[#F4EFE6]">
      <header>
        <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
          حساب کاربری
        </p>
        <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          پروفایل من
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          اطلاعات تماس و نشانی خودت را برای هماهنگی خدمات تکمیل کن.
        </p>
      </header>

      <section className="overflow-hidden rounded-[2rem] border border-white/[0.06] bg-[#171D28] shadow-2xl shadow-black/40">
        {/* Editorial User Card Header */}
        <div className="flex items-center gap-4 border-b border-white/[0.06] bg-[#F7F3EB] px-6 py-5 text-[#1F1C18]">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1A1612] text-xl font-black text-[#E2B887]">
            {user?.name?.slice(0, 1) ?? "م"}
          </span>
          <div>
            <p className="text-lg font-black text-[#1F1C18]">{user?.name}</p>
            <p className="mt-0.5 text-sm font-medium text-[#6B6359]">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-300"
            >
              {error}
            </div>
          )}

          {message && (
            <div
              role="status"
              className="mb-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div>
              <label
                htmlFor="profile-phone"
                className="mb-2 block text-xs font-bold text-slate-300"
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
                  className="mb-2 block text-xs font-bold text-slate-300"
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
                  className="mb-2 block text-xs font-bold text-slate-300"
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
                className="mb-2 block text-xs font-bold text-slate-300"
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
              className="rounded-full bg-[#E2B887] px-6 py-3.5 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E2B887]/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "در حال ذخیره..." : "ذخیرهٔ اطلاعات"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}