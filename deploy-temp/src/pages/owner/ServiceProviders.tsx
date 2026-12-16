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
    "w-full rounded-xl border border-slate-700/80 bg-[#0F172A] px-3.5 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-sky-400 focus:bg-[#111B30] focus:ring-4 focus:ring-sky-500/15";

  return (
    <div dir="rtl" className="space-y-6 text-slate-200">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100">
          مربی‌ها و پت‌واکرها
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          ارائه‌دهنده خدمات موردنظرت رو پیدا کن.
        </p>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-800 bg-[#141F35] p-4 shadow-lg shadow-slate-950/40 sm:grid-cols-2">
        <div>
          <label
            htmlFor="provider-type"
            className="mb-2 block text-sm font-semibold text-slate-300"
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
            className="mb-2 block text-sm font-semibold text-slate-300"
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
          className="rounded-xl border border-red-500/35 bg-red-500/12 p-4 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      {loading ? (
        <p className="rounded-2xl border border-slate-800 bg-[#141F35] p-8 text-center text-sm text-slate-400 shadow-lg shadow-slate-950/40">
          در حال دریافت ارائه‌دهندگان...
        </p>
      ) : providers.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-700 bg-[#141F35] p-8 text-center text-sm text-slate-400 shadow-lg shadow-slate-950/40">
          ارائه‌دهنده‌ای با این مشخصات پیدا نشد.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {providers.map((provider) => (
            <article
              key={provider.id}
              className="rounded-2xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:border-sky-400/35 hover:bg-[#17243D]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">
                    {provider.name}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-sky-400">
                    {provider.providerType === "trainer"
                      ? "مربی حیوانات"
                      : "پت‌واکر"}
                  </p>
                </div>

                <span className="rounded-full border border-sky-400/25 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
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
                <span className="font-semibold text-slate-200">
                  {provider.experienceYears ?? 0} سال
                </span>
              </p>

              {provider.specialties?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {provider.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="rounded-lg border border-slate-700/80 bg-[#0F172A] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              )}

              {provider.price !== null && (
                <p className="mt-3 text-sm font-bold text-sky-300">
                  هزینه: {Number(provider.price).toLocaleString("fa-IR")}{" "}
                  {provider.priceUnit || "تومان"}
                </p>
              )}

              <Link
                to={`/dashboard/service-providers/${provider.id}`}
                className="mt-5 block rounded-xl bg-gradient-to-l from-blue-600 to-sky-600 px-4 py-3 text-center text-sm font-bold text-slate-50 shadow-lg shadow-slate-950/60 transition hover:from-blue-500 hover:to-sky-500"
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