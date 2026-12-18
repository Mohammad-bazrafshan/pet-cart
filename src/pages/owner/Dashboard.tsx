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
      className="min-h-screen rounded-[2rem] bg-[#12161E] px-4 py-6 text-[#F4EFE6] selection:bg-[#E2B887]/30 selection:text-[#F4EFE6] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Welcome */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#E2B887]">
              <span aria-hidden="true">✦</span>
              فضای شخصی تو
            </p>

            <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              سلام {user?.name}، خوش اومدی 👋
            </h1>

            <p className="mt-2.5 text-sm leading-7 text-slate-400 sm:text-base">
              همه‌چیز برای مراقبت از دوست‌های کوچکت آماده است.
            </p>
          </div>

          <Link
            to="/dashboard/pets/new"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E2B887]/30 sm:self-auto"
          >
            <span className="text-lg font-bold" aria-hidden="true">
              ＋
            </span>
            افزودن حیوان جدید
          </Link>
        </section>

        {/* Welcome Banner - Editorial Cream Passport Card */}
        <section
          aria-label="مراقبت از حیوان خانگی"
          className="relative isolate overflow-hidden rounded-[2rem] bg-[#F7F3EB] p-6 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] sm:p-9 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute -left-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#E2B887]/25 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-24 right-1/3 -z-10 h-64 w-64 rounded-full bg-[#D6CEC0]/40 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-3.5 py-1.5 text-xs font-extrabold text-[#8B6F4E]">
                <span aria-hidden="true">✦</span>
                پاسپورت سلامت پت‌کارت
              </span>

              <h2 className="mt-5 text-2xl font-black leading-relaxed text-[#1F1C18] sm:text-3xl">
                یک قدم کوچک برای سلامتی بیشتر
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-8 text-[#6B6359] sm:text-base">
                سوابق پزشکی، یادآوری واکسن‌ها و بلیت‌های ویزیت دامپزشکی را
                همیشه همراه خودت داشته باش.
              </p>

              <Link
                to="/dashboard/reminders"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#1A1612] px-6 py-3 text-sm font-bold text-[#E2B887] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#2C251E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6F4E]"
              >
                <span>دیدن یادآوری‌ها</span>
                <span aria-hidden="true">←</span>
              </Link>
            </div>

            <div
              aria-hidden="true"
              className="hidden h-44 w-44 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#D6CEC0] bg-[#EFE9DD] shadow-inner sm:flex lg:ml-8"
            >
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#F7F3EB] text-7xl shadow-sm">
                🐱
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section aria-label="خلاصه وضعیت">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-white">خلاصه وضعیت</h2>
            <p className="mt-1 text-sm text-slate-400">
              نگاهی سریع به وضعیت مراقبت از پت‌هایت
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <article className="group rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-[#E2B887]/35 hover:bg-[#1C2331]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    حیوانات من
                  </p>
                  <p className="mt-3 text-3xl font-black tabular-nums text-white">
                    {pets.length}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    دوست‌های دوست‌داشتنی تو
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-2xl text-[#E2B887] ring-1 ring-[#E2B887]/25 transition group-hover:bg-[#E2B887]/25">
                  🐾
                </span>
              </div>
            </article>

            <article className="group rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-[#1C2331]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    نوبت‌های پیش رو
                  </p>
                  <p className="mt-3 text-3xl font-black tabular-nums text-white">
                    ۰
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    بلیت‌های فعال شما
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/12 text-2xl text-amber-300 ring-1 ring-amber-400/20 transition group-hover:bg-amber-500/20">
                  ▦
                </span>
              </div>
            </article>

            <article className="group rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-[#1C2331]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    یادآوری‌های فعال
                  </p>
                  <p className="mt-3 text-3xl font-black tabular-nums text-white">
                    ۰
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    یادآوری‌ها به‌زودی
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 text-2xl text-emerald-300 ring-1 ring-emerald-400/20 transition group-hover:bg-emerald-500/20">
                  ♧
                </span>
              </div>
            </article>

            <article className="group rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-rose-400/30 hover:bg-[#1C2331]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    آخرین ویزیت
                  </p>
                  <p className="mt-3 text-3xl font-black text-white">—</p>
                  <p className="mt-2 text-xs text-slate-500">
                    هنوز ویزیتی ثبت نشده
                  </p>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/12 text-2xl text-rose-300 ring-1 ring-rose-400/20 transition group-hover:bg-rose-500/20">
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
                className="text-xl font-extrabold text-white"
              >
                دوست‌های من
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                نگاهی سریع به وضعیت حیوانات خانگی‌ات
              </p>
            </div>

            <Link
              to="/dashboard/pets"
              className="inline-flex items-center gap-2 self-start text-sm font-bold text-[#E2B887] transition hover:text-[#ECC99E] sm:self-auto"
            >
              مشاهده همه
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          {loading ? (
            <div
              className="flex min-h-40 items-center justify-center gap-3 rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 text-sm text-slate-400 shadow-lg shadow-black/30"
              role="status"
            >
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-[#E2B887]" />
              در حال دریافت اطلاعات دوست‌هایت...
            </div>
          ) : error ? (
            <div
              className="rounded-3xl border border-rose-500/30 bg-[#171D28] p-6 shadow-lg shadow-black/30"
              role="alert"
            >
              <strong className="text-base font-bold text-white">
                دریافت اطلاعات حیوانات انجام نشد
              </strong>

              <p className="mt-2 text-sm leading-6 text-rose-300">{error}</p>

              <button
                type="button"
                className="mt-4 rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E]"
                onClick={() => void refreshPets()}
              >
                تلاش دوباره
              </button>
            </div>
          ) : pets.length ? (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {pets.slice(0, 2).map((pet) => (
                <article
                  className="overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-lg shadow-black/30 transition hover:border-[#E2B887]/35 hover:bg-[#1C2331]"
                  key={pet.id}
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E2B887]/20 bg-[#12161E] text-4xl">
                        {pet.type === "گربه"
                          ? "🐱"
                          : pet.type === "سگ"
                            ? "🐶"
                            : "🐾"}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-lg font-extrabold text-white">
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

                    <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.05] bg-[#12161E] p-4">
                      <div className="text-center">
                        <p className="text-xs text-slate-500">سن</p>
                        <p className="mt-2 text-sm font-bold text-[#F4EFE6]">
                          {pet.age} سال
                        </p>
                      </div>

                      <div className="border-x border-white/[0.06] text-center">
                        <p className="text-xs text-slate-500">وزن</p>
                        <p className="mt-2 text-sm font-bold text-[#F4EFE6]">
                          {pet.weight} کیلوگرم
                        </p>
                      </div>

                      <div className="text-center">
                        <p className="text-xs text-slate-500">جنسیت</p>
                        <p className="mt-2 text-sm font-bold text-[#F4EFE6]">
                          {pet.gender}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.06] pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs text-slate-500">
                        اطلاعات پایه سلامت
                      </span>

                      <Link
                        to={`/dashboard/pets/${pet.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2B887]/30 bg-[#E2B887]/12 px-4 py-2 text-sm font-bold text-[#E2B887] transition hover:border-[#E2B887]/60 hover:bg-[#E2B887] hover:text-[#1A1612]"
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
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-[#2C3545] bg-[#171D28]/60 px-5 py-12 text-center shadow-lg shadow-black/20">
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-4xl text-[#E2B887]">
                🐾
              </span>

              <strong className="mt-5 text-lg font-extrabold text-white">
                هنوز دوستی اضافه نکردی
              </strong>

              <p className="mt-2 max-w-sm text-sm leading-7 text-slate-400">
                برای شروع، مشخصات حیوان خانگی‌ات را ثبت کن.
              </p>

              <Link
                to="/dashboard/pets/new"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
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
          <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">نوبت بعدی</h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  برای اینکه هیچ ویزیتی از دست نرود
                </p>
              </div>

              <Link
                to="/dashboard/appointments"
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-[#E2B887] transition hover:text-[#ECC99E] sm:self-auto"
              >
                همه نوبت‌ها
                <span aria-hidden="true">←</span>
              </Link>
            </div>

            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/[0.05] bg-[#12161E] p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E2B887]/15 text-2xl text-[#E2B887]">
                ♡
              </span>

              <div>
                <strong className="text-sm font-bold text-[#F4EFE6]">
                  نوبتی ثبت نشده است
                </strong>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  برای صدور بلیت نوبت دامپزشکی وارد بخش نوبت‌های دامپزشکی شو.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  یادآوری‌های نزدیک
                </h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  مراقبت‌های پیش رو
                </p>
              </div>

              <Link
                to="/dashboard/reminders"
                className="inline-flex items-center gap-2 self-start text-sm font-bold text-[#E2B887] transition hover:text-[#ECC99E] sm:self-auto"
              >
                همه یادآوری‌ها
                <span aria-hidden="true">←</span>
              </Link>
            </div>

            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/[0.05] bg-[#12161E] p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E2B887]/15 text-2xl text-[#E2B887]">
                ♧
              </span>

              <div>
                <strong className="text-sm font-bold text-[#F4EFE6]">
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