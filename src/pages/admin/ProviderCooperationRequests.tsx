import { useEffect, useState } from "react";
import { api } from "../../api/client";

type ProviderRequest = {
  id: number;
  provider_type: "trainer" | "walker";
  full_name: string;
  email: string;
  phone: string;
  province: string;
  city: string;
  address: string | null;
  bio: string | null;
  experience_years: number;
  specialties: string[];
  price: number | null;
  price_unit: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

export default function ProviderCooperationRequests() {
  const [requests, setRequests] = useState<ProviderRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("pending");

  async function loadRequests() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<ProviderRequest[]>(
        "/provider-cooperation-requests",
      );

      setRequests(response.data);
    } catch (err) {
      console.error(err);
      setError("دریافت درخواست‌های همکاری ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadRequests();
  }, []);

  async function reviewRequest(
    request: ProviderRequest,
    status: "approved" | "rejected",
  ) {
    const action = status === "approved" ? "تأیید" : "رد";

    if (
      !window.confirm(
        `آیا از ${action} درخواست ${request.full_name} مطمئن هستید؟`,
      )
    ) {
      return;
    }

    try {
      setProcessingId(request.id);
      setError("");

      await api.patch(`/provider-cooperation-requests/${request.id}`, {
        status,
      });

      await loadRequests();
    } catch (err) {
      console.error(err);
      setError(
        "بررسی درخواست انجام نشد. ممکن است درخواست قبلاً بررسی شده باشد.",
      );
    } finally {
      setProcessingId(null);
    }
  }

  const filteredRequests =
    filter === "all"
      ? requests
      : requests.filter((request) => request.status === filter);

  const pendingCount = requests.filter(
    (request) => request.status === "pending",
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "approved",
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "rejected",
  ).length;

  function statusLabel(status: ProviderRequest["status"]) {
    if (status === "pending") return "در انتظار بررسی";
    if (status === "approved") return "تأیید شده";
    return "رد شده";
  }

  function typeLabel(type: ProviderRequest["provider_type"]) {
    return type === "trainer" ? "ترینر" : "واکر";
  }

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      <div>
        <h1 className="text-2xl font-black text-white">
          درخواست‌های همکاری ترینر و واکر
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          درخواست‌ها را بررسی کن و در صورت تأیید، حساب کاربری متقاضی ساخته
          می‌شود.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-amber-400/20 bg-[#171D28] p-5 shadow-xl shadow-black/25">
          <p className="text-sm text-amber-300">در انتظار بررسی</p>
          <p className="mt-2 text-3xl font-black text-amber-300">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2B887]/25 bg-[#171D28] p-5 shadow-xl shadow-black/25">
          <p className="text-sm text-[#E2B887]">تأیید شده</p>
          <p className="mt-2 text-3xl font-black text-[#E2B887]">
            {approvedCount}
          </p>
        </div>

        <div className="rounded-3xl border border-rose-500/25 bg-[#171D28] p-5 shadow-xl shadow-black/25">
          <p className="text-sm text-rose-300">رد شده</p>
          <p className="mt-2 text-3xl font-black text-rose-300">
            {rejectedCount}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { value: "pending", label: "در انتظار بررسی" },
            { value: "approved", label: "تأیید شده" },
            { value: "rejected", label: "رد شده" },
            { value: "all", label: "همه درخواست‌ها" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === item.value
                  ? "bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20"
                  : "border border-white/10 bg-[#171D28] text-slate-300 hover:border-[#E2B887]/35 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => void loadRequests()}
          disabled={loading}
          className="rounded-full border border-[#E2B887]/25 bg-[#171D28] px-4 py-2 text-sm font-bold text-[#E2B887] hover:bg-white/[0.04] disabled:opacity-50"
        >
          به‌روزرسانی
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
        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-8 text-center text-sm text-slate-400">
          در حال دریافت درخواست‌ها...
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#2C3545] bg-[#171D28] p-10 text-center">
          <p className="font-semibold text-white">
            درخواستی برای نمایش وجود ندارد.
          </p>
          <p className="mt-2 text-sm text-slate-400">
            درخواست‌های جدید در این بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <article
              key={request.id}
              className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/25 transition hover:border-[#E2B887]/35"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-white">
                      {request.full_name}
                    </h2>

                    <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3 py-1 text-xs font-bold text-[#E2B887]">
                      {typeLabel(request.provider_type)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    درخواست شماره {request.id}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${
                    request.status === "pending"
                      ? "bg-amber-500/15 text-amber-300 ring-amber-400/25"
                      : request.status === "approved"
                        ? "bg-emerald-500/15 text-emerald-300 ring-emerald-400/25"
                        : "bg-rose-500/15 text-rose-300 ring-rose-400/25"
                  }`}
                >
                  {statusLabel(request.status)}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-slate-400">ایمیل</p>
                  <p className="mt-1 break-all font-medium text-white">
                    {request.email}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">شماره تماس</p>
                  <p className="mt-1 font-medium text-white">{request.phone}</p>
                </div>

                <div>
                  <p className="text-slate-400">شهر و استان</p>
                  <p className="mt-1 font-medium text-white">
                    {request.province}، {request.city}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">سابقه کاری</p>
                  <p className="mt-1 font-medium text-white">
                    {request.experience_years} سال
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">هزینه پیشنهادی</p>
                  <p className="mt-1 font-medium text-white">
                    {request.price != null
                      ? `${Number(request.price).toLocaleString("fa-IR")} ${
                          request.price_unit ?? ""
                        }`
                      : "ثبت نشده"}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">تاریخ درخواست</p>
                  <p className="mt-1 font-medium text-white">
                    {new Date(request.created_at).toLocaleDateString("fa-IR")}
                  </p>
                </div>
              </div>

              {request.address && (
                <div className="mt-4">
                  <p className="text-sm text-slate-400">آدرس</p>
                  <p className="mt-1 text-sm text-slate-300">
                    {request.address}
                  </p>
                </div>
              )}

              {request.bio && (
                <div className="mt-4">
                  <p className="text-sm text-slate-400">معرفی و توضیحات</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {request.bio}
                  </p>
                </div>
              )}

              {request.specialties.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-slate-400">تخصص‌ها</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {request.specialties.map((specialty, index) => (
                      <span
                        key={`${specialty}-${index}`}
                        className="rounded-full border border-white/10 bg-[#12161E] px-3 py-1.5 text-xs text-slate-300"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {request.status === "pending" && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    disabled={processingId === request.id}
                    onClick={() => void reviewRequest(request, "approved")}
                    className="rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition hover:bg-[#ECC99E] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processingId === request.id
                      ? "در حال بررسی..."
                      : "تأیید و ساخت حساب"}
                  </button>

                  <button
                    type="button"
                    disabled={processingId === request.id}
                    onClick={() => void reviewRequest(request, "rejected")}
                    className="rounded-full border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    رد درخواست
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