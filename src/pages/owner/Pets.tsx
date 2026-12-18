import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";

import PetCard from "../../components/common/pet/PetCard";
import { deletePet, getPets, type Pet } from "../../services/PetService";

function Pets() {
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
      setError("دریافت اطلاعات حیوانات با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadPets = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getPets();

        if (!cancelled) {
          setPets(data);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
          setError("دریافت اطلاعات حیوانات با خطا مواجه شد.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadPets();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "آیا مطمئن هستید که می‌خواهید این حیوان را حذف کنید؟",
    );

    if (!confirmed) return;

    try {
      await deletePet(id);

      setPets((currentPets) => currentPets.filter((pet) => pet.id !== id));
    } catch (error) {
      console.error(error);
      alert("حذف حیوان با خطا مواجه شد.");
    }
  };

  return (
    <div dir="rtl" className="mx-auto max-w-7xl space-y-8 text-[#F4EFE6]">
      {/* Page heading */}
      <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#E2B887]">
            <span aria-hidden="true">✦</span>
            فضای شخصی تو
          </p>

          <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            حیوانات من
          </h1>

          <p className="mt-2.5 text-sm leading-7 text-slate-400 sm:text-base">
            دوست‌های کوچکت را از اینجا مدیریت کن و به پرونده سلامتشان دسترسی
            داشته باش.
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

      {/* Pets summary */}
      {!loading && !error && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-2xl text-[#E2B887] ring-1 ring-[#E2B887]/25">
              🐾
            </span>

            <div>
              <p className="text-sm text-slate-400">تعداد حیوانات ثبت‌شده</p>

              <p className="mt-1 text-2xl font-black tabular-nums text-white">
                {pets.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-3xl bg-[#F7F3EB] p-5 text-[#1F1C18] shadow-xl shadow-black/40">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1A1612] text-2xl text-[#E2B887]">
              ♡
            </span>

            <div>
              <p className="text-sm font-black text-[#1F1C18]">
                مراقبت با عشق شروع می‌شود
              </p>

              <p className="mt-1 text-xs leading-6 text-[#6B6359]">
                اطلاعات سلامت دوست کوچکت را همیشه به‌روز نگه دار.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Loading */}
      {loading ? (
        <div
          className="flex min-h-64 flex-col items-center justify-center rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-8 text-center shadow-xl shadow-black/40"
          role="status"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E2B887]/15 ring-1 ring-[#E2B887]/30">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/10 border-t-[#E2B887]" />
          </span>

          <p className="mt-5 text-sm font-bold text-white">
            در حال دریافت فهرست حیوانات...
          </p>

          <p className="mt-2 text-xs text-slate-400">
            کمی صبر کن، اطلاعات دوست‌هایت در حال بارگذاری است.
          </p>
        </div>
      ) : error ? (
        /* Error */
        <div
          className="rounded-[2rem] border border-rose-500/30 bg-[#171D28] p-6 shadow-xl shadow-black/40 sm:p-8"
          role="alert"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 text-xl font-bold text-rose-400">
              !
            </span>

            <div className="min-w-0">
              <h2 className="font-extrabold text-white">
                دریافت فهرست حیوانات انجام نشد
              </h2>

              <p className="mt-2 text-sm leading-7 text-rose-300">{error}</p>

              <button
                type="button"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E]"
                onClick={() => void refreshPets()}
              >
                <span aria-hidden="true">↻</span>
                تلاش دوباره
              </button>
            </div>
          </div>
        </div>
      ) : pets.length ? (
        /* Pets list */
        <section aria-labelledby="pets-list-heading">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2
                id="pets-list-heading"
                className="text-lg font-extrabold text-white"
              >
                دوست‌های دوست‌داشتنی تو
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                برای مشاهده و مدیریت اطلاعات هر حیوان، کارت آن را انتخاب کن.
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-[#E2B887]/30 bg-[#E2B887]/15 px-3.5 py-2 text-xs font-bold text-[#E2B887]">
              {pets.length} حیوان
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pets.map((pet) => (
              <PetCard key={pet.id} pet={pet} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      ) : (
        /* Empty state */
        <section className="flex flex-col items-center rounded-[2rem] border border-dashed border-[#2C3545] bg-[#171D28]/60 px-5 py-12 text-center shadow-lg shadow-black/20 sm:py-16">
          <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E2B887]/15 text-4xl text-[#E2B887]">
            🐾
          </span>

          <h2 className="mt-6 text-xl font-extrabold text-white">
            هنوز حیوانی ثبت نکرده‌ای
          </h2>

          <p className="mt-3 max-w-md text-sm leading-8 text-slate-400">
            با افزودن اولین حیوان، پرونده سلامت او را بساز و اطلاعاتش را در
            پت‌کارت مدیریت کن.
          </p>

          <Link
            to="/dashboard/pets/new"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
          >
            <span className="text-lg font-bold" aria-hidden="true">
              ＋
            </span>
            افزودن اولین حیوان
          </Link>
        </section>
      )}
    </div>
  );
}

export default Pets;