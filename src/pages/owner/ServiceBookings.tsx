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
  confirmed: "border border-emerald-400/25 bg-emerald-500/12 text-emerald-300",
  cancelled: "border border-rose-500/30 bg-rose-500/10 text-rose-300",
  completed: "border border-[#E2B887]/30 bg-[#E2B887]/15 text-[#E2B887]",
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
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
            رزروهای خدمات
          </p>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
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
          className="rounded-full border border-white/10 bg-[#171D28] px-5 py-2.5 text-sm font-bold text-[#E2B887] transition hover:border-[#E2B887]/40 hover:bg-[#1C2331] disabled:cursor-not-allowed disabled:opacity-50"
        >
          بروزرسانی
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-8 text-center text-sm text-[#E2B887] shadow-xl shadow-black/40">
          در حال دریافت نوبت‌ها...
        </div>
      ) : bookings.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-[#2C3545] bg-[#171D28]/60 p-12 text-center shadow-lg shadow-black/20">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-3xl text-[#E2B887]">
            📅
          </div>
          <h2 className="text-lg font-extrabold text-white">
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
              className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/30 transition hover:border-[#E2B887]/35 hover:bg-[#1C2331]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {booking.provider_name || "ارائه‌دهنده خدمات"}
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    نوع خدمات:{" "}
                    <span className="font-semibold text-[#E2B887]">
                      {booking.provider_type === "trainer"
                        ? "مربی حیوانات"
                        : booking.provider_type === "walker"
                          ? "پت‌واکر"
                          : "خدمات حیوانات"}
                    </span>
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    تاریخ:{" "}
                    <span className="font-semibold text-[#F4EFE6]">
                      {booking.booking_date?.split("T")[0]}
                    </span>
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    ساعت:{" "}
                    <span className="font-semibold tabular-nums text-[#F4EFE6]">
                      {booking.start_time?.slice(0, 5)} تا{" "}
                      {booking.end_time?.slice(0, 5)}
                    </span>
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[booking.status]}`}
                >
                  {statusLabels[booking.status]}
                </span>
              </div>

              {(booking.status === "pending" ||
                booking.status === "confirmed") && (
                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    disabled={cancellingId === booking.id}
                    onClick={() => void cancelBooking(booking.id)}
                    className="rounded-full border border-rose-500/30 bg-rose-500/10 px-5 py-2 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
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