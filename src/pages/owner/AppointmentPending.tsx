import { useLocation, useNavigate, Navigate } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  Hourglass,
  MapPin,
  PawPrint,
  Stethoscope,
  ArrowRight,
  LayoutDashboard,
} from "lucide-react";

interface PendingState {
  appointmentId?: number;
  petName: string;
  clinicName: string;
  veterinarianName: string;
  date: string;
  time: string;
}

function formatAppointmentDate(date?: string | null) {
  if (!date) return "—";
  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString(
    "fa-IR-u-ca-persian",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
}

function AppointmentPending() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as PendingState | null;

  // اگر کاربر مستقیم و بدون ثبت نوبت وارد این آدرس شد، برگردد به صفحه نوبت‌ها
  if (!state) {
    return <Navigate to="/dashboard/appointments" replace />;
  }

  return (
    <div
      dir="rtl"
      className="flex min-h-[82vh] items-center justify-center rounded-[2rem] bg-[#12161E] p-5 text-[#F4EFE6] sm:p-8"
    >
      <div className="w-full max-w-2xl">
        {/* وضعیت انتظار */}
        <div className="mb-8 text-center">
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E2B887]/15 text-[#E2B887] ring-1 ring-[#E2B887]/30">
            <Hourglass size={36} className="animate-pulse" />
          </div>

          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/12 px-4 py-1.5 text-xs font-bold text-amber-300">
            <span className="h-2 w-2 animate-ping rounded-full bg-amber-400" />
            در انتظار تأیید کلینیک
          </span>

          <h1 className="mt-4 text-2xl font-black text-white sm:text-3xl">
            درخواست نوبت با موفقیت ارسال شد!
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
            درخواست شما برای کلینیک دامپزشکی ارسال شده است. به‌محض بررسی و
            تأیید توسط دامپزشک، وضعیت نوبت در پاسپورت نوبت‌های شما به‌روزرسانی
            می‌شود.
          </p>
        </div>

        {/* کارت خلاصه بلیت در حال بررسی */}
        <section className="overflow-hidden rounded-[2rem] bg-[#F7F3EB] text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          <div className="border-b-2 border-dashed border-[#D6CEC0] bg-[#EFE9DD] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#8B6F4E]">
              <CheckCircle2 size={16} />
              ثبت اولیه در سامانه
            </div>
            {state.appointmentId && (
              <span className="font-mono text-sm font-black tracking-widest text-[#1F1C18]">
                PT-{String(state.appointmentId).padStart(4, "0")}
              </span>
            )}
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1F1C18] text-[#E2B887]">
                <PawPrint size={20} />
              </span>
              <div>
                <p className="text-xs text-[#8C847A]">بیمار</p>
                <p className="font-bold">{state.petName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFE9DD] text-[#8B6F4E]">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-xs text-[#8C847A]">کلینیک</p>
                <p className="font-bold">{state.clinicName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFE9DD] text-[#8B6F4E]">
                <Stethoscope size={20} />
              </span>
              <div>
                <p className="text-xs text-[#8C847A]">دامپزشک</p>
                <p className="font-bold">دکتر {state.veterinarianName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFE9DD] text-[#8B6F4E]">
                <CalendarDays size={20} />
              </span>
              <div>
                <p className="text-xs text-[#8C847A]">تاریخ و ساعت درخواستی</p>
                <p className="font-bold">
                  {formatAppointmentDate(state.date)} —{" "}
                  <span className="tabular-nums">
                    {state.time?.slice(0, 5)}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#EFE9DD]/70 px-6 py-3.5 text-center text-xs font-medium text-[#6B6359]">
            <Clock3 size={14} className="ml-1.5 inline-block text-[#8B6F4E]" />
            زمان تقریبی بررسی و تأیید نوبت معمولاً در ساعات کاری کلینیک انجام
            می‌شود.
          </div>
        </section>

        {/* دکمه‌های اقدام */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/appointments")}
            className="inline-flex items-center gap-2 rounded-full bg-[#E2B887] px-6 py-3.5 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
          >
            <ArrowRight size={18} />
            مشاهده وضعیت در نوبت‌های من
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-2 rounded-full border border-[#2C3545] bg-[#171D28] px-6 py-3.5 text-sm font-bold text-slate-300 transition hover:border-[#E2B887]/40 hover:text-white"
          >
            <LayoutDashboard size={18} />
            بازگشت به داشبورد
          </button>
        </div>
      </div>
    </div>
  );
}

export default AppointmentPending;