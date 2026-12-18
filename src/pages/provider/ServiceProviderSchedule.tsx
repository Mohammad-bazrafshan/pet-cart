import { useEffect, useState } from "react";
import { api, getApiErrorMessage } from "../../api/client";

type ScheduleDay = {
  dayOfWeek: number;
  dayName: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
};

export default function ServiceProviderSchedule() {
  const [schedule, setSchedule] = useState<ScheduleDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setError("");

        const response = await api.get<ScheduleDay[]>("/providers/schedule");

        setSchedule(response.data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, []);

  const updateDay = (dayOfWeek: number, changes: Partial<ScheduleDay>) => {
    setSchedule((previousSchedule) =>
      previousSchedule.map((day) =>
        day.dayOfWeek === dayOfWeek ? { ...day, ...changes } : day,
      ),
    );

    setSuccess("");
    setError("");
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await api.put("/providers/schedule", { schedule });

      setSuccess("برنامه کاری شما با موفقیت ذخیره شد.");
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const timeInputClass =
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-3.5 py-3 text-sm text-[#F4EFE6] outline-none transition [color-scheme:dark] hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15 disabled:cursor-not-allowed disabled:opacity-40";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-64 items-center justify-center rounded-[2rem] border border-white/[0.06] bg-[#171D28] text-sm text-[#E2B887] shadow-xl shadow-black/40"
      >
        در حال دریافت برنامه کاری...
      </div>
    );
  }

  return (
    <div dir="rtl" className="mx-auto w-full max-w-5xl space-y-6 text-[#F4EFE6]">
      {/* عنوان صفحه */}
      <div>
        <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
          زمان‌بندی فعالیت
        </p>
        <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          برنامه کاری من
        </h1>

        <p className="mt-2 text-sm leading-7 text-slate-400">
          روزهای کاری و ساعت‌هایی را که برای ارائه خدمات در دسترس هستید مشخص
          کنید.
        </p>
      </div>

      {/* راهنما */}
      <div className="rounded-2xl border border-[#E2B887]/25 bg-[#E2B887]/10 p-4">
        <p className="text-sm leading-7 text-[#F4EFE6]">
          روزهایی را که امکان ارائه خدمات دارید فعال کنید و ساعت شروع و پایان
          فعالیت خود را وارد کنید.
        </p>
      </div>

      {/* پیام‌ها */}
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm leading-6 text-rose-300"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm leading-6 text-emerald-300"
        >
          {success}
        </div>
      )}

      {/* روزهای هفته */}
      <div className="space-y-4">
        {schedule.map((day) => (
          <div
            key={day.dayOfWeek}
            className={`rounded-3xl border p-4 shadow-lg shadow-black/30 transition sm:p-5 ${
              day.isAvailable
                ? "border-[#E2B887]/35 bg-[#171D28]"
                : "border-white/[0.06] bg-[#171D28]/65"
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* نام روز و وضعیت */}
              <div className="flex items-center justify-between gap-4 sm:min-w-40 sm:justify-start">
                <h2 className="font-bold text-white">{day.dayName}</h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    day.isAvailable
                      ? "border border-[#E2B887]/30 bg-[#E2B887]/15 text-[#E2B887]"
                      : "border border-white/10 bg-[#12161E] text-slate-500"
                  }`}
                >
                  {day.isAvailable ? "روز کاری" : "تعطیل"}
                </span>
              </div>

              {/* ساعت شروع و پایان */}
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`start-${day.dayOfWeek}`}
                    className="mb-2 block text-xs font-bold text-slate-300"
                  >
                    ساعت شروع
                  </label>

                  <input
                    id={`start-${day.dayOfWeek}`}
                    type="time"
                    value={day.startTime}
                    disabled={!day.isAvailable}
                    onChange={(event) =>
                      updateDay(day.dayOfWeek, {
                        startTime: event.target.value,
                      })
                    }
                    className={timeInputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`end-${day.dayOfWeek}`}
                    className="mb-2 block text-xs font-bold text-slate-300"
                  >
                    ساعت پایان
                  </label>

                  <input
                    id={`end-${day.dayOfWeek}`}
                    type="time"
                    value={day.endTime}
                    disabled={!day.isAvailable}
                    onChange={(event) =>
                      updateDay(day.dayOfWeek, {
                        endTime: event.target.value,
                      })
                    }
                    className={timeInputClass}
                  />
                </div>
              </div>

              {/* فعال یا غیرفعال کردن روز */}
              <label className="flex cursor-pointer items-center gap-3 sm:min-w-32 sm:justify-end">
                <input
                  type="checkbox"
                  checked={day.isAvailable}
                  onChange={(event) =>
                    updateDay(day.dayOfWeek, {
                      isAvailable: event.target.checked,
                    })
                  }
                  className="h-5 w-5 cursor-pointer accent-[#E2B887]"
                />

                <span className="text-sm font-semibold text-slate-300">
                  در دسترس هستم
                </span>
              </label>
            </div>
          </div>
        ))}
      </div>

      {/* ذخیره برنامه */}
      <div className="flex justify-start pb-6">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || schedule.length !== 7}
          className="w-full rounded-full bg-[#E2B887] px-7 py-3.5 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E2B887]/30 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {saving ? "در حال ذخیره..." : "ذخیره برنامه کاری"}
        </button>
      </div>
    </div>
  );
}