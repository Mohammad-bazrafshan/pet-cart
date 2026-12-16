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

        const response = await api.get<ScheduleDay[]>(
          "/providers/schedule",
        );

        setSchedule(response.data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, []);

  const updateDay = (
    dayOfWeek: number,
    changes: Partial<ScheduleDay>,
  ) => {
    setSchedule((previousSchedule) =>
      previousSchedule.map((day) =>
        day.dayOfWeek === dayOfWeek
          ? { ...day, ...changes }
          : day,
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
    "w-full rounded-xl border border-slate-700/80 bg-[#0F172A] px-3 py-3 text-sm text-slate-100 outline-none transition [color-scheme:dark] hover:border-slate-600 focus:border-sky-400 focus:bg-[#111B30] focus:ring-4 focus:ring-sky-500/15 disabled:cursor-not-allowed disabled:border-slate-800 disabled:bg-[#0B1120] disabled:text-slate-600";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-64 items-center justify-center rounded-3xl border border-slate-800 bg-[#141F35] text-sm text-slate-400 shadow-lg shadow-slate-950/40"
      >
        در حال دریافت برنامه کاری...
      </div>
    );
  }

  return (
    <div dir="rtl" className="mx-auto w-full max-w-5xl space-y-6 text-slate-200">
      {/* عنوان صفحه */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100">
          برنامه کاری من
        </h1>

        <p className="mt-2 text-sm leading-7 text-slate-400">
          روزهای کاری و ساعت‌هایی را که برای ارائه خدمات در دسترس
          هستید مشخص کنید.
        </p>
      </div>

      {/* راهنما */}
      <div className="rounded-2xl border border-sky-400/25 bg-sky-500/10 p-4">
        <p className="text-sm leading-7 text-sky-200">
          روزهایی را که امکان ارائه خدمات دارید فعال کنید و ساعت
          شروع و پایان فعالیت خود را وارد کنید.
        </p>
      </div>

      {/* پیام‌ها */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/35 bg-red-500/12 p-4 text-sm leading-6 text-red-300"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-4 text-sm leading-6 text-emerald-300"
        >
          {success}
        </div>
      )}

      {/* روزهای هفته */}
      <div className="space-y-4">
        {schedule.map((day) => (
          <div
            key={day.dayOfWeek}
            className={`rounded-2xl border p-4 shadow-lg shadow-slate-950/40 transition sm:p-5 ${
              day.isAvailable
                ? "border-sky-400/30 bg-[#141F35]"
                : "border-slate-800 bg-[#141F35]/70"
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* نام روز و وضعیت */}
              <div className="flex items-center justify-between gap-4 sm:min-w-36 sm:justify-start">
                <h2 className="font-bold text-slate-100">
                  {day.dayName}
                </h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    day.isAvailable
                      ? "border border-sky-400/25 bg-sky-500/15 text-sky-300"
                      : "border border-slate-700/80 bg-[#0F172A] text-slate-500"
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
                    className="mb-2 block text-sm font-medium text-slate-300"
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
                    className="mb-2 block text-sm font-medium text-slate-300"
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
                  className="h-5 w-5 cursor-pointer accent-sky-500"
                />

                <span className="text-sm font-medium text-slate-300">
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
          className="w-full rounded-xl bg-gradient-to-l from-blue-600 to-sky-600 px-6 py-3 text-sm font-bold text-slate-50 shadow-lg shadow-slate-950/60 transition hover:from-blue-500 hover:to-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {saving ? "در حال ذخیره..." : "ذخیره برنامه کاری"}
        </button>
      </div>
    </div>
  );
}