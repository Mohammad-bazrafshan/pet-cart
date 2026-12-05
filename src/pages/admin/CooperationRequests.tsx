import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "../../api/client";

type RequestStatus = "pending" | "approved" | "rejected";

interface CooperationRequest {
  id: number;
  clinic_name: string;
  manager_name: string;
  vet_license_number: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  description: string | null;
  has_license_document: boolean;
  status: RequestStatus;
  created_at: string;
}

function getStatusLabel(status: RequestStatus) {
  switch (status) {
    case "pending":
      return "در انتظار بررسی";
    case "approved":
      return "تأیید شده";
    case "rejected":
      return "رد شده";
  }
}

function getStatusStyle(status: RequestStatus) {
  switch (status) {
    case "pending":
      return "border border-amber-400/25 bg-amber-500/12 text-amber-300";
    case "approved":
      return "border border-emerald-400/25 bg-emerald-500/12 text-emerald-300";
    case "rejected":
      return "border border-red-500/35 bg-red-500/12 text-red-300";
  }
}

export default function CooperationRequests() {
  const [requests, setRequests] = useState<CooperationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function fetchRequests() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<CooperationRequest[]>(
        "/admin/cooperation-requests",
      );

      setRequests(response.data);
    } catch (err) {
      const errorMessage = axios.isAxiosError(err)
        ? err.response?.data?.message
        : null;

      setError(
        typeof errorMessage === "string"
          ? errorMessage
          : "دریافت درخواست‌های همکاری ناموفق بود.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchRequests();
  }, []);

  async function handleReview(
    requestId: number,
    status: "approved" | "rejected",
  ) {
    const action = status === "approved" ? "تأیید" : "رد";

    if (!window.confirm(`آیا از ${action} این درخواست اطمینان داری؟`)) {
      return;
    }

    try {
      setProcessingId(requestId);
      setError("");
      setMessage("");

      const response = await api.patch(
        `/admin/cooperation-requests/${requestId}`,
        { status },
      );

      setMessage(response.data.message || "وضعیت درخواست تغییر کرد.");
      await fetchRequests();
    } catch (err) {
      const errorMessage = axios.isAxiosError(err)
        ? err.response?.data?.message
        : null;

      setError(
        typeof errorMessage === "string"
          ? errorMessage
          : "تغییر وضعیت درخواست ناموفق بود.",
      );
    } finally {
      setProcessingId(null);
    }
  }

  async function handleDownload(request: CooperationRequest) {
    try {
      setDownloadingId(request.id);
      setError("");

      const response = await api.get<Blob>(
        `/admin/cooperation-requests/${request.id}/license-document`,
        { responseType: "blob" },
      );

      const contentType = String(
        response.headers["content-type"] || "",
      ).toLowerCase();

      const extension = contentType.includes("pdf")
        ? ".pdf"
        : contentType.includes("png")
          ? ".png"
          : ".jpg";

      const blobUrl = URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = blobUrl;
      link.download = `clinic-license-${request.id}${extension}`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(blobUrl);
    } catch {
      setError("دریافت پروانه فعالیت ناموفق بود. دوباره تلاش کن.");
    } finally {
      setDownloadingId(null);
    }
  }

  return (
    <div dir="rtl" className="space-y-6 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100">
            درخواست‌های همکاری کلینیک
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            اطلاعات کلینیک و مدارک دامپزشک را بررسی و درخواست‌ها را مدیریت کن.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchRequests()}
          disabled={loading}
          className="rounded-xl border border-slate-700/80 bg-[#141F35] px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:border-sky-400/45 hover:bg-[#182540] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "در حال دریافت..." : "به‌روزرسانی"}
        </button>
      </div>

      {message && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-4 text-sm text-emerald-300"
        >
          {message}
        </div>
      )}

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
          در حال دریافت درخواست‌ها...
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-[#141F35] p-8 text-center text-sm text-slate-400 shadow-lg shadow-slate-950/40">
          هنوز درخواست همکاری ثبت نشده است.
        </div>
      ) : (
        <div className="grid gap-5">
          {requests.map((request) => (
            <article
              key={request.id}
              className="rounded-2xl border border-slate-800 bg-[#141F35] p-5 shadow-lg shadow-slate-950/40 transition hover:border-sky-400/35 hover:bg-[#17243D]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-100">
                    {request.clinic_name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    درخواست شماره {request.id}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    request.status,
                  )}`}
                >
                  {getStatusLabel(request.status)}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">نام مسئول کلینیک</p>
                  <p className="mt-1 font-semibold text-slate-100">
                    {request.manager_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    شماره نظام دامپزشکی
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 text-right font-semibold text-slate-100"
                  >
                    {request.vet_license_number || "ثبت نشده"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">شماره تماس</p>
                  <p
                    dir="ltr"
                    className="mt-1 text-right font-semibold text-slate-100"
                  >
                    {request.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">استان</p>
                  <p className="mt-1 font-semibold text-slate-100">
                    {request.province || "ثبت نشده"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">شهر</p>
                  <p className="mt-1 font-semibold text-slate-100">
                    {request.city}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">تاریخ ثبت</p>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {new Date(request.created_at).toLocaleDateString("fa-IR")}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-800 bg-[#0F172A] p-4">
                <p className="text-xs text-slate-500">آدرس کلینیک</p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                  {request.address || "آدرسی ثبت نشده است."}
                </p>
              </div>

              {request.description && (
                <div className="mt-4 rounded-xl border border-slate-800 bg-[#0F172A] p-4">
                  <p className="text-xs text-slate-500">توضیحات</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                    {request.description}
                  </p>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0F172A] p-4">
                <div>
                  <p className="font-semibold text-slate-100">
                    پروانه فعالیت کلینیک
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {request.has_license_document
                      ? "مدرک در سامانه ثبت شده است."
                      : "مدرکی برای این درخواست ثبت نشده است."}
                  </p>
                </div>

                {request.has_license_document && (
                  <button
                    type="button"
                    disabled={downloadingId !== null}
                    onClick={() => void handleDownload(request)}
                    className="rounded-xl border border-sky-400/30 bg-sky-500/12 px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:border-sky-400/50 hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {downloadingId === request.id
                      ? "در حال دریافت..."
                      : "دریافت پروانه"}
                  </button>
                )}
              </div>

              {request.status === "pending" && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-800 pt-4">
                  <button
                    type="button"
                    disabled={processingId !== null}
                    onClick={() =>
                      void handleReview(request.id, "approved")
                    }
                    className="rounded-xl border border-emerald-400/30 bg-emerald-600/90 px-5 py-2.5 text-sm font-bold text-slate-50 shadow-lg shadow-slate-950/40 transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processingId === request.id
                      ? "در حال پردازش..."
                      : "تأیید درخواست"}
                  </button>

                  <button
                    type="button"
                    disabled={processingId !== null}
                    onClick={() =>
                      void handleReview(request.id, "rejected")
                    }
                    className="rounded-xl border border-red-500/35 bg-red-500/12 px-5 py-2.5 text-sm font-semibold text-red-300 transition hover:border-red-500/50 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processingId === request.id
                      ? "در حال پردازش..."
                      : "رد درخواست"}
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