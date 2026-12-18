import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getClinicPatients,
  type ClinicPatient,
} from "../../services/ClinicPatientService";

function Patients() {
  const [patients, setPatients] = useState<ClinicPatient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getClinicPatients();
      setPatients(data);
    } catch (error) {
      console.error(error);
      setError("دریافت بیماران با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return patients;

    return patients.filter((patient) =>
      [
        patient.name,
        patient.type,
        patient.breed,
        patient.owner_name,
        patient.owner_email,
      ].some((value) => String(value ?? "").toLowerCase().includes(query)),
    );
  }, [patients, search]);

  if (loading) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center gap-4">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#E2B887]/20 border-t-[#E2B887]" />
        <p className="text-sm font-medium text-slate-300">
          در حال دریافت اطلاعات بیماران...
        </p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      {/* Header */}
      <section className="overflow-hidden rounded-[2rem] bg-[#F7F3EB] p-6 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-3.5 py-1.5 text-xs font-extrabold text-[#8B6F4E]">
              <span className="h-2 w-2 rounded-full bg-[#8B6F4E]" />
              مدیریت بیماران
            </div>

            <h1 className="text-2xl font-black text-[#1F1C18] sm:text-3xl">
              بیماران کلینیک
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#6B6359] sm:text-base">
              مشاهده اطلاعات حیوانات، صاحبان آن‌ها و پرونده پزشکی
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl bg-[#1A1612] text-[#E2B887] shadow-lg sm:self-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="42"
              height="42"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" />
              <path d="M8.5 12h7" />
              <path d="M12 8.5v7" />
            </svg>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-[#E2B887]/25 bg-[#171D28] p-5 shadow-xl shadow-black/25">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-400">
                تعداد کل بیماران
              </p>
              <p className="mt-2 text-3xl font-black text-[#E2B887]">
                {patients.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                حیوانات ثبت‌شده برای این کلینیک
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E2B887]/15 text-[#E2B887]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v8M8 12h8" />
              </svg>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/25">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-400">
                نتایج جست‌وجو
              </p>
              <p className="mt-2 text-3xl font-black text-white">
                {filteredPatients.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                تعداد بیماران مطابق عبارت جست‌وجو
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] text-slate-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-4 shadow-xl shadow-black/25 sm:p-5">
        <label
          htmlFor="patient-search"
          className="mb-2 block text-sm font-semibold text-slate-300"
        >
          جست‌وجو در بیماران
        </label>

        <div className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>

          <input
            id="patient-search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="نام حیوان، نوع، نژاد یا نام و ایمیل صاحب حیوان..."
            className="w-full rounded-2xl border border-[#2C3545] bg-[#12161E] py-3 pl-4 pr-11 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
          />
        </div>
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-rose-300">{error}</p>

          <button
            type="button"
            onClick={loadPatients}
            className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {/* Patient List */}
      {filteredPatients.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-[#2C3545] bg-[#171D28] px-5 py-14 text-center shadow-xl shadow-black/25">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </div>

          <h2 className="mt-4 text-lg font-bold text-white">
            {patients.length === 0
              ? "هنوز بیماری ثبت نشده است"
              : "بیماری پیدا نشد"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
            {patients.length === 0
              ? "پس از ثبت نوبت برای حیوانات، اطلاعات بیماران در این بخش نمایش داده می‌شود."
              : "عبارت دیگری را جست‌وجو کنید یا فیلد جست‌وجو را پاک کنید."}
          </p>

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E]"
            >
              پاک کردن جست‌وجو
            </button>
          )}
        </section>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-white">فهرست بیماران</h2>

            <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3.5 py-1.5 text-xs font-bold text-[#E2B887]">
              {filteredPatients.length} بیمار
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPatients.map((patient) => (
              <article
                key={patient.id}
                className="group overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/25 transition duration-200 hover:-translate-y-1 hover:border-[#E2B887]/40"
              >
                <div className="h-1.5 bg-gradient-to-l from-[#E2B887] via-[#D4A773] to-[#8B6F4E]" />

                <div className="p-5">
                  {/* Pet info */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E2B887]/15 text-[#E2B887]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="27"
                          height="27"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 21c-3.5 0-6-2-6-5 0-2 1.5-4 4-4 1 0 1.5.5 2 .5s1-.5 2-.5c2.5 0 4 2 4 4 0 3-2.5 5-6 5Z" />
                          <ellipse cx="5" cy="7" rx="2" ry="2.5" />
                          <ellipse cx="10" cy="4.5" rx="2" ry="2.5" />
                          <ellipse cx="15" cy="4.5" rx="2" ry="2.5" />
                          <ellipse cx="19" cy="7" rx="2" ry="2.5" />
                        </svg>
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold text-white">
                          {patient.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-400">
                          {patient.type}
                          {patient.breed && ` · ${patient.breed}`}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3 py-1 text-xs font-semibold text-[#E2B887]">
                      بیمار
                    </span>
                  </div>

                  {/* Pet details */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-3">
                      <p className="text-xs text-slate-400">سن</p>
                      <p className="mt-1 font-semibold text-white">
                        {patient.age ?? "ثبت نشده"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-3">
                      <p className="text-xs text-slate-400">وزن</p>
                      <p className="mt-1 font-semibold text-white">
                        {patient.weight
                          ? `${patient.weight} کیلوگرم`
                          : "ثبت نشده"}
                      </p>
                    </div>

                    <div className="col-span-2 rounded-2xl border border-white/[0.06] bg-[#12161E] p-3">
                      <p className="text-xs text-slate-400">جنسیت</p>
                      <p className="mt-1 font-semibold text-white">
                        {patient.gender ?? "ثبت نشده"}
                      </p>
                    </div>
                  </div>

                  {/* Owner info */}
                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <div className="mb-3 flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-[#E2B887]"
                      >
                        <path d="M20 21a8 8 0 0 0-16 0" />
                        <circle cx="12" cy="8" r="4" />
                      </svg>

                      <p className="text-sm font-bold text-slate-200">
                        اطلاعات صاحب حیوان
                      </p>
                    </div>

                    <p className="break-words text-sm font-medium text-white">
                      {patient.owner_name || "نام ثبت نشده"}
                    </p>

                    <p className="mt-1 break-all text-xs text-slate-400">
                      {patient.owner_email || "ایمیل ثبت نشده"}
                    </p>
                  </div>

                  {/* Action */}
                  <button
                    type="button"
                    onClick={() => navigate(`/clinic/patients/${patient.id}`)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#E2B887] px-4 py-3 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E] focus:outline-none focus:ring-4 focus:ring-[#E2B887]/25"
                  >
                    مشاهده پرونده بیمار
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Patients;