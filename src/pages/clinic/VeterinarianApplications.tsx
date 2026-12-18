import { useEffect, useState } from "react";
import { api, getApiErrorMessage } from "../../api/client";

type ApplicationStatus = "pending" | "approved" | "rejected";

type VeterinarianApplication = {
  id: number;
  full_name: string;
  phone: string;
  license_number: string;
  specialty: string;
  province: string;
  city: string;
  work_type: string | null;
  description: string | null;
  status: ApplicationStatus;
  clinic_id: number;
  clinic_name: string;
  created_at: string;
};

function VeterinarianApplications() {
  const [applications, setApplications] = useState<
    VeterinarianApplication[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadApplications() {
    try {
      setError("");

      const response = await api.get<VeterinarianApplication[]>(
        "/veterinarian-cooperation/applications/clinic-requests",
      );

      setApplications(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadApplications();
  }, []);

  async function reviewApplication(
    id: number,
    status: "approved" | "rejected",
  ) {
    const confirmed = window.confirm(
      status === "approved"
        ? "آیا از تأیید و اضافه کردن این دامپزشک به کلینیک مطمئن هستید؟"
        : "آیا از رد این درخواست مطمئن هستید؟",
    );

    if (!confirmed) return;

    try {
      setReviewingId(id);
      setError("");
      setSuccess("");

      const response = await api.patch(
        `/veterinarian-cooperation/applications/${id}/review`,
        { status },
      );

      setApplications((current) =>
        current.map((application) =>
          application.id === id
            ? { ...application, status }
            : application,
        ),
      );

      setSuccess(response.data.message);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setReviewingId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 p-6 text-center text-slate-300">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E2B887]/20 border-t-[#E2B887]" />
        <span className="text-sm font-medium">در حال دریافت درخواست‌ها...</span>
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      <div className="rounded-[2rem] bg-[#F7F3EB] px-6 py-7 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:px-8">
        <span className="inline-flex rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-3.5 py-1 text-xs font-extrabold text-[#8B6F4E]">
          درخواست‌های همکاری
        </span>
        <h1 className="mt-3 text-2xl font-black text-[#1F1C18]">
          درخواست‌های همکاری دامپزشکان
        </h1>
        <p className="mt-2 text-sm text-[#6B6359]">
          درخواست‌های همکاری مربوط به کلینیک‌هایی که در آن‌ها عضو هستید.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          {success}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-8 text-center shadow-xl shadow-black/25">
          <p className="font-semibold text-white">
            درخواستی برای بررسی وجود ندارد.
          </p>
          <p className="mt-2 text-sm text-slate-400">
            درخواست‌های جدید در این بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {applications.map((application) => (
            <article
              key={application.id}
              className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/25 transition hover:border-[#E2B887]/35"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {application.full_name}
                  </h2>
                  <p className="mt-1 text-sm text-[#E2B887]">
                    {application.specialty}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${
                    application.status === "pending"
                      ? "bg-amber-500/15 text-amber-300 ring-amber-400/25"
                      : application.status === "approved"
                        ? "bg-emerald-500/15 text-emerald-300 ring-emerald-400/25"
                        : "bg-rose-500/15 text-rose-300 ring-rose-400/25"
                  }`}
                >
                  {application.status === "pending"
                    ? "در انتظار بررسی"
                    : application.status === "approved"
                      ? "تأیید شده"
                      : "رد شده"}
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <p>
                  <span className="font-semibold text-white">کلینیک:</span>{" "}
                  {application.clinic_name}
                </p>

                <p>
                  <span className="font-semibold text-white">شماره تماس:</span>{" "}
                  {application.phone}
                </p>

                <p>
                  <span className="font-semibold text-white">
                    شماره نظام دامپزشکی:
                  </span>{" "}
                  {application.license_number}
                </p>

                <p>
                  <span className="font-semibold text-white">محل سکونت:</span>{" "}
                  {application.province}، {application.city}
                </p>

                {application.work_type && (
                  <p>
                    <span className="font-semibold text-white">
                      نوع همکاری:
                    </span>{" "}
                    {application.work_type}
                  </p>
                )}

                {application.description && (
                  <div className="rounded-2xl border border-white/[0.06] bg-[#12161E] p-3">
                    <p className="font-semibold text-white">
                      توضیحات متقاضی:
                    </p>
                    <p className="mt-1 whitespace-pre-wrap leading-7 text-slate-300">
                      {application.description}
                    </p>
                  </div>
                )}

                <p className="text-xs text-slate-500">
                  تاریخ درخواست:{" "}
                  {new Date(application.created_at).toLocaleDateString(
                    "fa-IR",
                  )}
                </p>
              </div>

              {application.status === "pending" && (
                <div className="mt-5 flex gap-3 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    disabled={reviewingId !== null}
                    onClick={() =>
                      void reviewApplication(application.id, "approved")
                    }
                    className="flex-1 rounded-full bg-[#E2B887] px-4 py-2.5 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {reviewingId === application.id
                      ? "در حال ثبت..."
                      : "تأیید درخواست"}
                  </button>

                  <button
                    type="button"
                    disabled={reviewingId !== null}
                    onClick={() =>
                      void reviewApplication(application.id, "rejected")
                    }
                    className="flex-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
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

export default VeterinarianApplications;