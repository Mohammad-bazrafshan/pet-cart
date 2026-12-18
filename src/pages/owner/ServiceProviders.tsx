import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, getApiErrorMessage } from "../../api/client";

type Provider = {
  id: number;
  name: string;
  providerType: "trainer" | "walker";
  province: string | null;
  city: string | null;
  bio: string | null;
  experienceYears: number;
  specialties: string[];
  price: number | null;
  priceUnit: string | null;
};

export default function ServiceProviders() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [providerType, setProviderType] = useState("all");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProviders() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get<Provider[]>("/providers", {
          params: {
            ...(providerType !== "all" ? { providerType } : {}),
            ...(city.trim() ? { city: city.trim() } : {}),
          },
        });

        if (active) {
          setProviders(response.data);
        }
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadProviders();

    return () => {
      active = false;
    };
  }, [providerType, city]);

  const inputClass =
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15";

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      <div>
        <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
          خدمات تخصصی
        </p>
        <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          مربی‌ها و پت‌واکرها
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          ارائه‌دهنده خدمات موردنظرت رو پیدا کن.
        </p>
      </div>

      <div className="grid gap-4 rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 sm:grid-cols-2">
        <div>
          <label
            htmlFor="provider-type"
            className="mb-2 block text-xs font-bold text-slate-300"
          >
            نوع خدمات
          </label>

          <select
            id="provider-type"
            value={providerType}
            onChange={(event) => setProviderType(event.target.value)}
            className={inputClass}
          >
            <option value="all">همه خدمات</option>
            <option value="trainer">مربی حیوانات</option>
            <option value="walker">پت‌واکر</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="provider-city"
            className="mb-2 block text-xs font-bold text-slate-300"
          >
            شهر
          </label>

          <input
            id="provider-city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="مثلاً بابل"
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300"
        >
          {error}
        </p>
      )}

      {loading ? (
        <p className="rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-8 text-center text-sm text-[#E2B887] shadow-xl shadow-black/40">
          در حال دریافت ارائه‌دهندگان...
        </p>
      ) : providers.length === 0 ? (
        <p className="rounded-[2rem] border border-dashed border-[#2C3545] bg-[#171D28]/60 p-8 text-center text-sm text-slate-400 shadow-lg shadow-black/20">
          ارائه‌دهنده‌ای با این مشخصات پیدا نشد.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {providers.map((provider) => (
            <article
              key={provider.id}
              className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:border-[#E2B887]/35 hover:bg-[#1C2331]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    {provider.name}
                  </h2>

                  <p className="mt-1 text-sm font-bold text-[#E2B887]">
                    {provider.providerType === "trainer"
                      ? "مربی حیوانات"
                      : "پت‌واکر"}
                  </p>
                </div>

                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-300">
                  تأییدشده
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-400">
                {[provider.city, provider.province]
                  .filter(Boolean)
                  .join("، ") || "موقعیت ثبت نشده"}
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                {provider.bio || "توضیحاتی برای این ارائه‌دهنده ثبت نشده است."}
              </p>

              <p className="mt-3 text-sm text-slate-400">
                سابقه کاری:{" "}
                <span className="font-semibold text-[#F4EFE6]">
                  {provider.experienceYears ?? 0} سال
                </span>
              </p>

              {provider.specialties?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {provider.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="rounded-full border border-white/[0.08] bg-[#12161E] px-3 py-1 text-xs text-slate-300"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              )}

              {provider.price !== null && (
                <p className="mt-4 text-sm font-black text-[#E2B887]">
                  هزینه: {Number(provider.price).toLocaleString("fa-IR")}{" "}
                  {provider.priceUnit || "تومان"}
                </p>
              )}

              <Link
                to={`/dashboard/service-providers/${provider.id}`}
                className="mt-5 block rounded-full bg-[#E2B887] px-5 py-3 text-center text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
              >
                مشاهده و رزرو نوبت
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}