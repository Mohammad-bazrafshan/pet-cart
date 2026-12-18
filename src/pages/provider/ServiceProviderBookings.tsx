import { useCallback, useEffect, useState } from "react";
import { api, getApiErrorMessage } from "../../api/client";

type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

type Booking = {
  id: number;
  bookingDate: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;

  customerId: number;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerProvince?: string;
  customerCity?: string;
  customerAddress?: string;

  providerName?: string;
  providerType?: "trainer" | "walker";
};
const statusLabels: Record<BookingStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  cancelled: "لغو شده",
  completed: "انجام شده",
};

const statusStyles: Record<BookingStatus, string> = {
  pending: "border border-amber-400/25 bg-amber-500/12 text-amber-300",
  confirmed: "border border-[#E2B887]/30 bg-[#E2B887]/15 text-[#E2B887]",
  cancelled: "border border-rose-500/30 bg-rose-500/10 text-rose-300",
  completed: "border border-emerald-400/25 bg-emerald-500/12 text-emerald-300",
};

function formatDate(date?: string) {
  if (!date) return "تاریخ نامشخص";

  const normalizedDate = date.split("T")[0];
  const parts = normalizedDate.split("-");

  if (parts.length !== 3) return normalizedDate;

  return `${parts[0]}/${parts[1]}/${parts[2]}`;
}

function formatTime(time?: string) {
  if (!time) return "--:--";

  return time.slice(0, 5);
}

export default function ServiceProviderBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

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

  async function changeStatus(bookingId: number, status: BookingStatus) {
    setUpdatingId(bookingId);
    setError("");

    try {
      await api.patch(`/providers/bookings/${bookingId}/status`, {
        status,
      });

      await loadBookings();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
            مدیریت خدمات
          </p>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            مدیریت نوبت‌ها
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            درخواست‌های نوبت را مشاهده و وضعیت آن‌ها را مدیریت کن.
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
            هنوز نوبتی ثبت نشده است
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            درخواست‌های جدید در این بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <article
              key={booking.id}
              className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-lg shadow-black/30 transition hover:border-[#E2B887]/35"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1">
                  <h2 className="text-lg font-extrabold text-white">
                    {booking.customerName || "صاحب حیوان"}
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    تاریخ:{" "}
                    <span className="font-semibold text-[#F4EFE6]">
                      {formatDate(booking.bookingDate)}
                    </span>
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    ساعت:{" "}
                    <span className="font-semibold tabular-nums text-[#E2B887]">
                      {formatTime(booking.startTime)} تا{" "}
                      {formatTime(booking.endTime)}
                    </span>
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/[0.05] bg-[#12161E] p-4 sm:p-5">
                    <h3 className="mb-3.5 text-sm font-extrabold text-[#E2B887]">
                      اطلاعات تماس و آدرس مشتری
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-slate-500">شماره تماس</p>
                        {booking.customerPhone ? (
                          <a
                            href={`tel:${booking.customerPhone}`}
                            className="mt-1 inline-block font-bold text-[#F4EFE6] transition hover:text-[#E2B887] hover:underline"
                            dir="ltr"
                          >
                            {booking.customerPhone}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-slate-500">
                            ثبت نشده است
                          </p>
                        )}
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">ایمیل</p>
                        <p
                          className="mt-1 break-all text-sm text-slate-300"
                          dir="ltr"
                        >
                          {booking.customerEmail || "ثبت نشده است"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">استان</p>
                        <p className="mt-1 text-sm text-[#F4EFE6]">
                          {booking.customerProvince || "ثبت نشده است"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">شهر</p>
                        <p className="mt-1 text-sm text-[#F4EFE6]">
                          {booking.customerCity || "ثبت نشده است"}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="text-xs text-slate-500">آدرس کامل</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                          {booking.customerAddress || "آدرسی ثبت نشده است"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    statusStyles[booking.status] ??
                    "border border-white/10 bg-white/5 text-slate-300"
                  }`}
                >
                  {statusLabels[booking.status] ?? booking.status}
                </span>
              </div>

              {booking.status !== "cancelled" &&
                booking.status !== "completed" && (
                  <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/[0.06] pt-4">
                    {booking.status === "pending" && (
                      <button
                        type="button"
                        disabled={updatingId === booking.id}
                        onClick={() =>
                          void changeStatus(booking.id, "confirmed")
                        }
                        className="rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC99E] disabled:opacity-50"
                      >
                        تأیید نوبت
                      </button>
                    )}

                    {booking.status === "confirmed" && (
                      <button
                        type="button"
                        disabled={updatingId === booking.id}
                        onClick={() =>
                          void changeStatus(booking.id, "completed")
                        }
                        className="rounded-full bg-emerald-500/90 px-5 py-2.5 text-sm font-black text-[#0B1612] transition hover:bg-emerald-400 disabled:opacity-50"
                      >
                        ثبت انجام نوبت
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={updatingId === booking.id}
                      onClick={() => void changeStatus(booking.id, "cancelled")}
                      className="rounded-full border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50"
                    >
                      لغو نوبت
                    </button>
                  </div>
                )}

              {updatingId === booking.id && (
                <p className="mt-3 text-xs text-[#E2B887]">
                  در حال بروزرسانی وضعیت...
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}