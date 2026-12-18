import { useEffect, useMemo, useState } from "react";
import {
  getClinicAppointments,
  updateClinicAppointmentStatus,
  type ClinicAppointment,
} from "../../services/ClinicAppointmentService";

type StatusFilter =
  | "all"
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

const statusConfig: Record<
  string,
  { label: string; className: string; dot: string }
> = {
  pending: {
    label: "در انتظار تأیید",
    className: "bg-amber-500/15 text-amber-300 ring-amber-400/25",
    dot: "bg-amber-400",
  },
  confirmed: {
    label: "تأیید شده",
    className: "bg-[#E2B887]/15 text-[#E2B887] ring-[#E2B887]/30",
    dot: "bg-[#E2B887]",
  },
  completed: {
    label: "تکمیل شده",
    className: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/25",
    dot: "bg-emerald-400",
  },
  cancelled: {
    label: "لغو شده",
    className: "bg-rose-500/15 text-rose-300 ring-rose-400/25",
    dot: "bg-rose-400",
  },
};

function Appointments() {
  const [appointments, setAppointments] = useState<ClinicAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getClinicAppointments();
      setAppointments(data);
    } catch (error) {
      console.error(error);
      setError("دریافت نوبت‌ها با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleStatusChange = async (
    id: number,
    status: "confirmed" | "completed",
  ) => {
    try {
      setUpdatingId(id);
      setError("");

      const updatedAppointment =
        await updateClinicAppointmentStatus(id, status);

      setAppointments((currentAppointments) =>
        currentAppointments.map((appointment) =>
          appointment.id === id
            ? { ...appointment, status: updatedAppointment.status }
            : appointment,
        ),
      );
    } catch (error) {
      console.error(error);
      setError("تغییر وضعیت نوبت با خطا مواجه شد.");
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = useMemo(
    () => ({
      all: appointments.length,
      pending: appointments.filter((a) => a.status === "pending").length,
      confirmed: appointments.filter((a) => a.status === "confirmed").length,
      completed: appointments.filter((a) => a.status === "completed").length,
      cancelled: appointments.filter((a) => a.status === "cancelled").length,
    }),
    [appointments],
  );

  const filteredAppointments = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return appointments.filter((appointment) => {
      const matchesStatus =
        statusFilter === "all" || appointment.status === statusFilter;

      const searchableText = [
        appointment.pet_name,
        appointment.veterinarian_name,
        appointment.specialty,
        appointment.description,
        appointment.appointment_date,
        appointment.appointment_time,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase();

      return matchesStatus && searchableText.includes(query);
    });
  }, [appointments, search, statusFilter]);

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[360px] flex-col items-center justify-center gap-4"
      >
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#E2B887]/20 border-t-[#E2B887]" />
        <p className="text-sm font-semibold text-slate-300">
          در حال دریافت نوبت‌ها...
        </p>
      </div>
    );
  }

  const filters: { label: string; value: StatusFilter }[] = [
    { label: "همه نوبت‌ها", value: "all" },
    { label: "در انتظار", value: "pending" },
    { label: "تأیید شده", value: "confirmed" },
    { label: "تکمیل شده", value: "completed" },
    { label: "لغو شده", value: "cancelled" },
  ];

  return (
    <div dir="rtl" className="space-y-7 text-[#F4EFE6]">
      {/* Page header — Editorial Cream Card */}
      <section className="relative overflow-hidden rounded-[2rem] bg-[#F7F3EB] px-6 py-7 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:px-8">
        <div className="relative z-10">
          <span className="inline-flex rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-3.5 py-1 text-xs font-extrabold text-[#8B6F4E]">
            مدیریت کلینیک
          </span>

          <h1 className="mt-4 text-2xl font-black text-[#1F1C18] sm:text-3xl">
            مدیریت نوبت‌ها
          </h1>

          <p className="mt-2 text-sm leading-7 text-[#6B6359] sm:text-base">
            نوبت‌های ثبت‌شده را بررسی کنید و وضعیت آن‌ها را مدیریت کنید.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="absolute -left-8 -top-12 h-44 w-44 rounded-full border-[24px] border-[#D6CEC0]/40"
        />
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm font-semibold text-rose-300">{error}</p>
          <button
            type="button"
            onClick={loadAppointments}
            className="w-fit rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400/50"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {/* Summary cards */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-5">
        {filters.map((filter) => {
          const active = statusFilter === filter.value;
          const count = counts[filter.value];

          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setStatusFilter(filter.value)}
              aria-pressed={active}
              className={`rounded-2xl border p-4 text-right transition focus:outline-none focus:ring-2 focus:ring-[#E2B887]/40 ${
                active
                  ? "border-[#E2B887] bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20"
                  : "border-white/[0.06] bg-[#171D28] text-white hover:border-[#E2B887]/40"
              }`}
            >
              <span
                className={`block text-xs font-bold sm:text-sm ${
                  active ? "text-[#1A1612]/80" : "text-slate-400"
                }`}
              >
                {filter.label}
              </span>
              <span className="mt-2 block text-2xl font-black tabular-nums">
                {count}
              </span>
            </button>
          );
        })}
      </section>

      {/* Search and filters */}
      <section className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-4 shadow-xl shadow-black/25 sm:p-5">
        <label
          htmlFor="appointment-search"
          className="mb-2 block text-sm font-bold text-slate-300"
        >
          جست‌وجو در نوبت‌ها
        </label>

        <div className="relative">
          <svg
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            id="appointment-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="نام حیوان، دامپزشک، تاریخ یا توضیحات..."
            className="w-full rounded-2xl border border-[#2C3545] bg-[#12161E] py-3 pl-4 pr-11 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setStatusFilter(filter.value)}
              className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                statusFilter === filter.value
                  ? "bg-[#E2B887]/15 text-[#E2B887] ring-1 ring-[#E2B887]/40"
                  : "bg-[#12161E] text-slate-300 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      {/* Appointment list */}
      <section className="overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/25">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-extrabold text-white">
              فهرست نوبت‌ها
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {filteredAppointments.length} نوبت قابل نمایش
            </p>
          </div>

          <span className="w-fit rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3.5 py-1.5 text-xs font-bold text-[#E2B887]">
            {statusFilter === "all"
              ? "تمام وضعیت‌ها"
              : filters.find((filter) => filter.value === statusFilter)?.label}
          </span>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-3xl text-[#E2B887]">
              ▦
            </div>
            <h3 className="mt-4 font-bold text-white">نوبتی پیدا نشد</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              عبارت جست‌وجو یا فیلتر انتخاب‌شده را تغییر دهید.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
              className="mt-4 rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E]"
            >
              نمایش همه نوبت‌ها
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {filteredAppointments.map((appointment) => {
              const status = statusConfig[appointment.status];

              return (
                <article
                  key={appointment.id}
                  className="p-5 transition hover:bg-white/[0.02] sm:p-6"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E2B887]/20 bg-[#E2B887]/12 text-2xl">
                        🐾
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-extrabold text-white sm:text-lg">
                            {appointment.pet_name || "نام حیوان ثبت نشده"}
                          </h3>

                          {status && (
                            <span
                              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${status.className}`}
                            >
                              <span
                                className={`h-2 w-2 rounded-full ${status.dot}`}
                              />
                              {status.label}
                            </span>
                          )}
                        </div>

                        <div className="mt-3 grid gap-x-5 gap-y-2 text-sm sm:grid-cols-2 xl:grid-cols-3">
                          <p className="text-slate-300">
                            <span className="font-bold text-[#E2B887]">
                              تاریخ:
                            </span>{" "}
                            {appointment.appointment_date}
                          </p>

                          <p className="text-slate-300">
                            <span className="font-bold text-[#E2B887]">
                              ساعت:
                            </span>{" "}
                            {appointment.appointment_time}
                          </p>

                          <p className="text-slate-300">
                            <span className="font-bold text-[#E2B887]">
                              دامپزشک:
                            </span>{" "}
                            {appointment.veterinarian_name || "تعیین نشده"}
                          </p>

                          {appointment.specialty && (
                            <p className="text-slate-300">
                              <span className="font-bold text-[#E2B887]">
                                تخصص:
                              </span>{" "}
                              {appointment.specialty}
                            </p>
                          )}
                        </div>

                        {appointment.description && (
                          <p className="mt-3 rounded-2xl border border-white/[0.06] bg-[#12161E] p-3 text-sm leading-6 text-slate-300">
                            <span className="font-bold text-white">
                              توضیحات:
                            </span>{" "}
                            {appointment.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 lg:justify-end">
                      {appointment.status === "pending" && (
                        <button
                          type="button"
                          disabled={updatingId === appointment.id}
                          onClick={() =>
                            handleStatusChange(appointment.id, "confirmed")
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E2B887] px-5 py-3 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E] focus:outline-none focus:ring-2 focus:ring-[#E2B887]/50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === appointment.id && (
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#1A1612]/30 border-t-[#1A1612]" />
                          )}
                          {updatingId === appointment.id
                            ? "در حال ثبت..."
                            : "تأیید نوبت"}
                        </button>
                      )}

                      {appointment.status === "confirmed" && (
                        <button
                          type="button"
                          disabled={updatingId === appointment.id}
                          onClick={() =>
                            handleStatusChange(appointment.id, "completed")
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-black text-[#0D1017] transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === appointment.id && (
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0D1017]/30 border-t-[#0D1017]" />
                          )}
                          {updatingId === appointment.id
                            ? "در حال ثبت..."
                            : "تکمیل نوبت"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Appointments;