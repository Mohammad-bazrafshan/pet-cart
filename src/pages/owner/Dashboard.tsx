import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../../context/useAuth";
import { getPets, type Pet } from "../../services/PetService";

function Dashboard() {
  const { user } = useAuth();

  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshPets = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPets();
      setPets(data);
    } catch (error) {
      console.error(error);
      setError("دریافت اطلاعات حیوانات انجام نشد.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPets();
  }, [refreshPets]);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0D1525] px-4 py-6 text-slate-200 selection:bg-sky-500/30 selection:text-sky-100 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Welcome */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-bold text-sky-400">
              <span aria-hidden="true">✦</span>
              فضای شخصی تو
            </p>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl">
              سلام {user?.name}، خوش اومدی 👋
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
              همه‌چیز برای مراقبت از دوست‌های کوچکت آماده است.
            </p>
          </div>

          <Link
            to="/dashboard/pets/new"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-2xl bg-gradient-to-l from-blue-600 to-sky-600 px-5 py-3 text-sm font-bold text-slate-50 shadow-lg shadow-slate-950/60 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-sky-500 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 sm:self-auto"
          >
            <span className="text-xl" aria-hidden="true">
              ＋
            </span>
            افزودن حیوان جدید
          </Link>
        </section>

        {/* Welcome Banner */}
        <section
          aria-label="مراقبت از حیوان خانگی"
          className="relative isolate overflow-hidden rounded-[2rem] border border-sky-400/25 bg-gradient-to-l from-[#172554] via-[#1E3A8A] to-[#0C4A6E] p-6 text-slate-100 shadow-2xl shadow-slate-950/60 sm:p-9 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute -left-12 -top-16 -z-10 h-56 w-56 rounded-full bg-sky-400/15 blur-2xl"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-24 right-1/3 -z-10 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-[#0F172A]/45 px-3 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur">
                <span aria-hidden="true">✦</span>
                مراقبت هوشمند پت‌کارت
              </span>

              <h2 className="mt-5 text-2xl font-extrabold leading-relaxed text-slate-100 sm:text-3xl">
                یک قدم کوچک برای سلامتی بیشتر
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-8 text-slate-200/90 sm:text-base">
                سوابق پزشکی، یادآوری واکسن‌ها و نوبت‌های دامپزشکی را همیشه
                همراه خودت داشته باش.
              </p>

              <Link
                to="/dashboard/reminders"
                className="mt-6 inline-flex items-center gap-3 rounded-xl border border-sky-300/35 bg-[#0F172A]/85 px-5 py-3 text-sm font-bold text-sky-300 shadow-lg shadow-slate-950/40 transition hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-[#141F35] hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>دیدن یادآوری‌ها</span>
                <span aria-hidden="true">←</span>
              </Link>
            </div>

            <div
              aria-hidden="true"
              className="hidden h-44 w-44 shrink-0 items-center justify-center rounded-full border border-sky-300/25 bg-[#0F172A]/35 shadow-inner backdrop-blur-sm sm:flex lg:ml-8"
            >
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#0F172A]/45 text-7xl">
                🐱
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section aria-label="خلاصه وضعیت">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-slate-100">
              خلاصه وضعیت
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              نگاهی سریع به وضعیت مراقبت از پت‌هایت
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <article className="group rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-sky-400/35 hover:bg-[#17243D]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    حیوانات من
                  </p>
                  <p className="mt-3 text-3xl font-extrabold text-slate-100">
                    {pets.length}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    دوست‌های دوست‌داشتنی تو
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/12 text-2xl text-sky-300 transition group-hover:bg-sky-500/20">
                  🐾
                </span>
              </div>
            </article>

            <article className="group rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-amber-400/35 hover:bg-[#17243D]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    نوبت‌های پیش رو
                  </p>
                  <p className="mt-3 text-3xl font-extrabold text-slate-100">
                    ۰
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    ماژول نوبت‌ها به‌زودی
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-500/12 text-2xl text-amber-300 transition group-hover:bg-amber-500/20">
                  ▦
                </span>
              </div>
            </article>

            <article className="group rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-blue-400/35 hover:bg-[#17243D]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    یادآوری‌های فعال
                  </p>
                  <p className="mt-3 text-3xl font-extrabold text-slate-100">
                    ۰
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    یادآوری‌ها به‌زودی
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/12 text-2xl text-blue-300 transition group-hover:bg-blue-500/20">
                  ♧
                </span>
              </div>
            </article>

            <article className="group rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:-translate-y-1 hover:border-rose-400/35 hover:bg-[#17243D]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    آخرین ویزیت
                  </p>
                  <p className="mt-3 text-3xl font-extrabold text-slate-100">
                    —
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    هنوز ویزیتی ثبت نشده
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/12 text-2xl text-rose-300 transition group-hover:bg-rose-500/20">
                  ♡
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* My Pets */}
        <section aria-labelledby="my-pets-heading">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="my-pets-heading"
                className="text-xl font-extrabold text-slate-100"
              >
                دوست‌های من
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                نگاهی سریع به وضعیت حیوانات خانگی‌ات
              </p>
            </div>

            <Link
              to="/dashboard/pets"
              className="inline-flex items-center gap-2 self-start text-sm font-bold text-sky-400 transition hover:text-sky-300 sm:self-auto"
            >
              مشاهده همه
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          {loading ? (
            <div
              className="flex min-h-40 items-center justify-center gap-3 rounded-3xl border border-slate-800 bg-[#141F35] p-6 text-sm text-slate-400 shadow-lg shadow-slate-950/40"
              role="status"
            >
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-700 border-t-sky-400" />
              در حال دریافت اطلاعات دوست‌هایت...
            </div>
          ) : error ? (
            <div
              className="rounded-3xl border border-red-500/35 bg-[#141F35] p-6 shadow-lg shadow-slate-950/40"
              role="alert"
            >
              <strong className="text-base font-bold text-slate-100">
                دریافت اطلاعات حیوانات انجام نشد
              </strong>

              <p className="mt-2 text-sm leading-6 text-red-300">{error}</p>

              <button
                type="button"
                className="mt-4 rounded-xl bg-blue-600/90 px-4 py-2.5 text-sm font-bold text-slate-50 transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                onClick={() => void refreshPets()}
              >
                تلاش دوباره
              </button>
            </div>
          ) : pets.length ? (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {pets.slice(0, 2).map((pet) => (
                <article
                  className="overflow-hidden rounded-3xl border border-slate-800 bg-[#141F35] shadow-lg shadow-slate-950/40 transition hover:border-sky-400/35 hover:bg-[#17243D]"
                  key={pet.id}
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-400/20 bg-[#0F172A] text-4xl">
                        {pet.type === "گربه"
                          ? "🐱"
                          : pet.type === "سگ"
                            ? "🐶"
                            : "🐾"}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-lg font-extrabold text-slate-100">
                          {pet.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-400">
                          {pet.type} · {pet.breed}
                        </p>
                      </div>

                      <span className="rounded-full border border-emerald-400/25 bg-emerald-500/12 px-3 py-1.5 text-xs font-bold text-emerald-300">
                        <span aria-hidden="true">● </span>
                        پرونده فعال
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-slate-800/90 bg-[#0F172A] p-4">
                      <div className="text-center">
                        <p className="text-xs text-slate-500">سن</p>
                        <p className="mt-2 text-sm font-bold text-slate-200">
                          {pet.age} سال
                        </p>
                      </div>

                      <div className="border-x border-slate-800 text-center">
                        <p className="text-xs text-slate-500">وزن</p>
                        <p className="mt-2 text-sm font-bold text-slate-200">
                          {pet.weight} کیلوگرم
                        </p>
                      </div>

                      <div className="text-center">
                        <p className="text-xs text-slate-500">جنسیت</p>
                        <p className="mt-2 text-sm font-bold text-slate-200">
                          {pet.gender}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 border-t border-slate-800 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs text-slate-500">
                        اطلاعات پایه سلامت
                      </span>

                      <Link
                        to={`/dashboard/pets/${pet.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/25 bg-sky-500/12 px-4 py-2.5 text-sm font-bold text-sky-300 transition hover:border-sky-400/45 hover:bg-sky-500/20 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        پرونده سلامت
                        <span aria-hidden="true">←</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-700 bg-[#141F35] px-5 py-12 text-center shadow-lg shadow-slate-950/40">
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-sky-400/20 bg-[#0F172A] text-4xl">
                🐾
              </span>

              <strong className="mt-5 text-lg font-extrabold text-slate-100">
                هنوز دوستی اضافه نکردی
              </strong>

              <p className="mt-2 max-w-sm text-sm leading-7 text-slate-400">
                برای شروع، مشخصات حیوان خانگی‌ات را ثبت کن.
              </p>

              <Link
                to="/dashboard/pets/new"
                className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-blue-600 to-sky-600 px-5 py-3 text-sm font-bold text-slate-50 shadow-lg shadow-slate-950/50 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30"
              >
                <span aria-hidden="true">＋</span>
                افزودن حیوان
              </Link>
            </div>
          )}
        </section>

        {/* Appointments and Reminders */}
        <section
          className="grid grid-cols-1 gap-5 xl:grid-cols-2"
          aria-label="نوبت و یادآوری"
        >
          <div className="rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-slate-100">
                  نوبت بعدی
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  برای اینکه هیچ ویزیتی از دست نرود
                </p>
              </div>

              <Link
                to="/dashboard/appointments"
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-sky-400 transition hover:text-sky-300 sm:self-auto"
              >
                همه نوبت‌ها
                <span aria-hidden="true">←</span>
              </Link>
            </div>

            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-sky-400/20 bg-[#0F172A] p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-[#141F35] text-2xl text-sky-400 shadow-sm">
                ♡
              </span>

              <div>
                <strong className="text-sm font-bold text-slate-200">
                  نوبتی ثبت نشده است
                </strong>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  امکان ثبت نوبت در مرحله بعد به سامانه اضافه می‌شود.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-slate-100">
                  یادآوری‌های نزدیک
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  مراقبت‌های پیش رو
                </p>
              </div>

              <Link
                to="/dashboard/reminders"
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-sky-400 transition hover:text-sky-300 sm:self-auto"
              >
                همه یادآوری‌ها
                <span aria-hidden="true">←</span>
              </Link>
            </div>

            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-blue-400/20 bg-[#0F172A] p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-[#141F35] text-2xl text-sky-400 shadow-sm">
                ♧
              </span>

              <div>
                <strong className="text-sm font-bold text-slate-200">
                  یادآوری ثبت نشده است
                </strong>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  ثبت و زمان‌بندی یادآوری‌ها به‌زودی اضافه می‌شود.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;