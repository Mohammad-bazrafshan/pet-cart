import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/auth/forgot-password`, {
        email: email.trim(),
      });

      setMessage(
        response.data.message ||
          "اگر حسابی با این ایمیل وجود داشته باشد، لینک بازیابی ارسال خواهد شد.",
      );
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "ارسال درخواست با خطا مواجه شد. دوباره تلاش کن.",
        );
      } else {
        setError("ارسال درخواست با خطا مواجه شد. دوباره تلاش کن.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#0D1525] px-4 py-12 text-slate-200 selection:bg-sky-500/30 selection:text-sky-100"
    >
      {/* Low-glare ambient background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-600/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        {/* Brand */}
        <div className="mb-7 flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/25 bg-gradient-to-br from-blue-600 to-sky-600 text-slate-50 shadow-lg shadow-slate-950/50">
            <LockKeyhole size={30} strokeWidth={1.8} />
          </div>

          <p className="text-sm font-bold tracking-wide text-sky-400">
            PetCard
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl">
            بازیابی رمز عبور
          </h1>

          <p className="mt-3 max-w-sm text-center text-sm leading-7 text-slate-400">
            نگران نباش! ایمیل حسابت رو وارد کن تا مراحل بازیابی رمز عبور رو
            برات ارسال کنیم.
          </p>
        </div>

        {/* Form card */}
        <section className="rounded-3xl border border-slate-800 bg-[#141F35]/95 p-6 shadow-[0_24px_80px_-24px_rgba(2,6,23,0.85)] backdrop-blur-sm sm:p-8">
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-sky-400/20 bg-sky-500/10 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-[#0F172A] text-sky-400 shadow-sm">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-100">
                حساب کاربری تو امنه
              </h2>
              <p className="mt-1 text-xs leading-6 text-slate-300">
                لینک بازیابی فقط برای تغییر رمز عبور حسابت استفاده می‌شه.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                آدرس ایمیل
              </label>

              <div className="group relative">
                <Mail
                  size={19}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-sky-400"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="example@gmail.com"
                  autoComplete="email"
                  required
                  dir="ltr"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#0F172A] py-3.5 pl-4 pr-11 text-left text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-slate-600 focus:border-sky-400 focus:bg-[#111B30] focus:ring-4 focus:ring-sky-500/15"
                />
              </div>
            </div>

            {message && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-4 text-sm leading-7 text-emerald-300"
              >
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-emerald-400"
                />
                <p>{message}</p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/35 bg-red-500/12 p-4 text-sm leading-7 text-red-300"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-blue-600 to-sky-600 px-4 py-3.5 font-bold text-slate-50 shadow-lg shadow-slate-950/60 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-500 hover:to-sky-500 hover:shadow-xl hover:shadow-slate-950/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200/30 border-t-slate-100" />
                  <span>در حال ارسال درخواست...</span>
                </>
              ) : (
                <>
                  <span>ارسال لینک بازیابی</span>
                  <ArrowLeft
                    size={19}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-800" />
            <span className="text-xs text-slate-500">یا</span>
            <div className="h-px flex-1 bg-slate-800" />
          </div>

          <Link
            to="/login"
            className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#0F172A] px-4 py-3.5 text-sm font-extrabold text-sky-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/45 hover:bg-[#182540] hover:text-sky-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141F35] active:translate-y-0"
          >
            <ArrowRight
              size={19}
              strokeWidth={2.5}
              className="text-sky-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-sky-300"
            />
            <span>بازگشت به صفحه ورود</span>
          </Link>
        </section>

        <p className="mt-6 text-center text-xs leading-6 text-slate-500">
          PetCard — همراه مطمئن مراقبت از حیوانات خانگی
        </p>
      </div>
    </main>
  );
}

export default ForgotPassword;