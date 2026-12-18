import { useEffect, useState } from "react";
import {
  getClinicAppointments,
  type ClinicAppointment,
} from "../../services/ClinicAppointmentService";

const statusConfig = {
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

function Dashboard() {
  const [appointments, setAppointments] = useState<ClinicAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getClinicAppointments();
      setAppointments(data);
    } catch (error) {
      console.error(error);
      setError("دریافت اطلاعات داشبورد با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const pendingCount = appointments.filter(
    (appointment) => appointment.status === "pending",
  ).length;

  const confirmedCount = appointments.filter(
    (appointment) => appointment.status === "confirmed",
  ).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "completed",
  ).length;

  const cancelledCount = appointments.filter(
    (appointment) => appointment.status === "cancelled",
  ).length;

  const statistics = [
    {
      title: "در انتظار تأیید",
      count: pendingCount,
      description: "نوبت‌های نیازمند بررسی",
      icon: "◷",
      color: "amber",
    },
    {
      title: "تأیید شده",
      count: confirmedCount,
      description: "نوبت‌های تأییدشده",
      icon: "✓",
      color: "gold",
    },
    {
      title: "تکمیل شده",
      count: completedCount,
      description: "ویزیت‌های انجام‌شده",
      icon: "▣",
      color: "emerald",
    },
    {
      title: "لغو شده",
      count: cancelledCount,
      description: "نوبت‌های لغوشده",
      icon: "×",
      color: "rose",
    },
  ];

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[360px] flex-col items-center justify-center gap-4"
      >
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#E2B887]/20 border-t-[#E2B887]" />
        <p className="text-sm font-semibold text-slate-300">
          در حال دریافت اطلاعات داشبورد...
        </p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-7 text-[#F4EFE6]">
      {/* Page heading */}
      <section className="relative overflow-hidden rounded-[2rem] bg-[#F7F3EB] px-6 py-7 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:px-8">
        <div className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-3.5 py-1 text-xs font-extrabold text-[#8B6F4E]">
            نمای کلی کلینیک
          </span>

          <h1 className="mt-4 text-2xl font-black text-[#1F1C18] sm:text-3xl">
            داشبورد کلینیک
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-7 text-[#6B6359] sm:text-base">
            وضعیت نوبت‌ها را بررسی کنید و از آخرین فعالیت‌های کلینیک مطلع شوید.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="absolute -left-8 -top-12 h-44 w-44 rounded-full border-[24px] border-[#D6CEC0]/40"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 left-32 h-40 w-40 rounded-full bg-[#D6CEC0]/25"
        />
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm font-medium text-rose-300">{error}</p>

          <button
            type="button"
            onClick={loadData}
            className="w-fit rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400/50"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-white">
            آمار نوبت‌ها
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            خلاصه‌ای از وضعیت نوبت‌های ثبت‌شده
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item) => {
            const colors = {
              amber: {
                icon: "bg-amber-500/15 text-amber-300",
                border: "border-amber-400/20",
                number: "text-amber-300",
                accent: "bg-amber-400",
              },
              gold: {
                icon: "bg-[#E2B887]/15 text-[#E2B887]",
                border: "border-[#E2B887]/25",
                number: "text-[#E2B887]",
                accent: "bg-[#E2B887]",
              },
              emerald: {
                icon: "bg-emerald-500/15 text-emerald-300",
                border: "border-emerald-400/20",
                number: "text-emerald-300",
                accent: "bg-emerald-400",
              },
              rose: {
                icon: "bg-rose-500/15 text-rose-300",
                border: "border-rose-400/20",
                number: "text-rose-300",
                accent: "bg-rose-400",
              },
            };

            const style = colors[item.color as keyof typeof colors];

            return (
              <article
                key={item.title}
                className={`relative overflow-hidden rounded-3xl border ${style.border} bg-[#171D28] p-5 shadow-xl shadow-black/25 transition duration-200 hover:-translate-y-1`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-300">
                      {item.title}
                    </p>

                    <p
                      className={`mt-4 text-4xl font-black tabular-nums ${style.number}`}
                    >
                      {item.count}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl font-bold ${style.icon}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                </div>

                <p className="mt-3 text-xs font-medium text-slate-400">
                  {item.description}
                </p>

                <div
                  className={`absolute bottom-0 right-0 h-1 w-full ${style.accent}`}
                />
              </article>
            );
          })}
        </div>
      </section>

      {/* Recent appointments */}
      <section className="overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/25">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-extrabold text-white">
              آخرین نوبت‌ها
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {appointments.length === 0
                ? "هنوز نوبتی ثبت نشده است"
                : `${appointments.length} نوبت در اطلاعات دریافتی`}
            </p>
          </div>

          <span className="w-fit rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3.5 py-1.5 text-xs font-bold text-[#E2B887]">
            نمایش ۵ نوبت اخیر
          </span>
        </div>

        {appointments.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-3xl text-[#E2B887]">
              ▦
            </div>
            <h3 className="mt-4 font-bold text-white">
              نوبتی برای نمایش وجود ندارد
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              با ثبت نوبت جدید، اطلاعات آن در این قسمت نمایش داده می‌شود.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {appointments.slice(0, 5).map((appointment) => {
              const status =
                statusConfig[
                  appointment.status as keyof typeof statusConfig
                ];

              return (
                <article
                  key={appointment.id}
                  className="flex flex-col gap-4 px-5 py-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E2B887]/20 bg-[#E2B887]/12 text-xl">
                      🐾
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-extrabold text-white">
                        {appointment.pet_name || "نامشخص"}
                      </h3>

                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-300">
                        <span>{appointment.appointment_date}</span>
                        <span className="text-slate-600">|</span>
                        <span>{appointment.appointment_time}</span>
                      </p>

                      {appointment.description && (
                        <p className="mt-2 break-words text-sm leading-6 text-slate-400">
                          {appointment.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pr-14 sm:pr-0">
                    {status ? (
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ring-1 ring-inset ${status.className}`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${status.dot}`}
                        />
                        {status.label}
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full bg-white/[0.06] px-3 py-2 text-xs font-bold text-slate-300 ring-1 ring-inset ring-white/10">
                        وضعیت نامشخص
                      </span>
                    )}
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

export default Dashboard;