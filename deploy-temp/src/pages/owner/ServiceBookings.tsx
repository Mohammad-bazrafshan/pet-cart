import { useCallback, useEffect, useState } from "react";
import { api, getApiErrorMessage } from "../../api/client";

type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

type Booking = {
  id: number;
  booking_date: string;
  start_time: string;
  end_time: string;
  status: BookingStatus;
  provider_name?: string;
  provider_type?: "trainer" | "walker";
};

const statusLabels: Record<BookingStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  cancelled: "لغو شده",
  completed: "انجام شده",
};

const statusStyles: Record<BookingStatus, string> = {
  pending: "border border-amber-400/25 bg-amber-500/12 text-amber-300",
  confirmed: "border border-sky-400/25 bg-sky-500/15 text-sky-300",
  cancelled: "border border-red-500/35 bg-red-500/12 text-red-300",
  completed: "border border-emerald-400/25 bg-emerald-500/12 text-emerald-300",
};

export default function ServiceBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get<Booking[]>("/providers/bookings");
      setBookings(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  async function cancelBooking(id: number) {
    const confirmed = window.confirm("از لغو این نوبت مطمئنی؟");

    if (!confirmed) return;

    setCancellingId(id);
    setError("");

    try {
      await api.patch(`/providers/bookings/${id}/status`, {
        status: "cancelled",
      });

      await loadBookings();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div dir="rtl" className="space-y-6 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100">
            نوبت‌های من
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            نوبت‌های ثبت‌شده برای مربی‌ها و پت‌واکرها را مدیریت کن.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadBookings()}
          disabled={loading}
          className="rounded-xl border border-slate-700/80 bg-[#141F35] px-4 py-2 text-sm font-semibold text-sky-300 transition hover:border-sky-400/45 hover:bg-[#182540] disabled:cursor-not-allowed disabled:opacity-50"
        >
          بروزرسانی
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/35 bg-red-500/12 p-4 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-[#141F35] p-8 text-center text-sm text-slate-400 shadow-lg shadow-slate-950/40">
          در حال دریافت نوبت‌ها...
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-[#141F35] p-10 text-center shadow-lg shadow-slate-950/40">
          <div className="mb-3 text-4xl">📅</div>
          <h2 className="font-bold text-slate-100">
            هنوز نوبتی ثبت نکرده‌ای
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            بعد از ثبت نوبت، اطلاعات آن در اینجا نمایش داده می‌شود.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <article
              key={booking.id}
              className="rounded-2xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:border-sky-400/35 hover:bg-[#17243D]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold text-slate-100">
                    {booking.provider_name || "ارائه‌دهنده خدمات"}
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    نوع خدمات:{" "}
                    {booking.provider_type === "trainer"
                      ? "مربی حیوانات"
                      : booking.provider_type === "walker"
                        ? "پت‌واکر"
                        : "خدمات حیوانات"}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    تاریخ: {booking.booking_date?.split("T")[0]}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    ساعت: {booking.start_time?.slice(0, 5)} تا{" "}
                    {booking.end_time?.slice(0, 5)}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[booking.status]}`}
                >
                  {statusLabels[booking.status]}
                </span>
              </div>

              {(booking.status === "pending" ||
                booking.status === "confirmed") && (
                <div className="mt-5 border-t border-slate-800 pt-4">
                  <button
                    type="button"
                    disabled={cancellingId === booking.id}
                    onClick={() => void cancelBooking(booking.id)}
                    className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:border-red-500/50 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {cancellingId === booking.id
                      ? "در حال لغو..."
                      : "لغو نوبت"}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}