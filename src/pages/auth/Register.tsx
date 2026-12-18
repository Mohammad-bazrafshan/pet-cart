import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Mail,
  PawPrint,
  ShieldCheck,
  Heart,
  UserRound,
  Stethoscope,
  LoaderCircle,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../context/useAuth";

function Register() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { user, register } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
      setLoading(true);
      await register({ name, email, password });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error(error);
      setError("ثبت‌نام با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      dir="rtl"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#12161E] px-4 py-8 text-[#F4EFE6] selection:bg-[#E2B887]/30 selection:text-white sm:px-6 lg:px-8"
    >
      {/* Low-glare ambient background decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-[#E2B887]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-[30rem] rounded-full bg-[#8B6F4E]/12 blur-3xl" />

      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/[0.06] bg-[#171D28] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)] lg:min-h-[700px] lg:grid-cols-2">
        {/* Register form */}
        <section className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <Link
            to="/"
            className="mb-7 inline-flex w-fit items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E2B887]/25"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20">
              <PawPrint size={27} strokeWidth={2.3} />
            </span>

            <span>
              <span className="block text-xl font-black tracking-tight text-white">
                پت‌<span className="text-[#E2B887]">کارت</span>
              </span>
              <span className="mt-0.5 block text-xs font-semibold tracking-wide text-[#E2B887]">
                PETCARD
              </span>
            </span>
          </Link>

          <div className="mb-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3 py-1.5 text-xs font-bold text-[#E2B887]">
              <Sparkles size={14} />
              به خانواده پت‌کارت بپیوند
            </span>

            <h1 className="text-2xl font-black leading-relaxed text-white sm:text-3xl">
              حساب کاربری بساز
            </h1>

            <p className="mt-2 text-sm leading-7 text-slate-400">
              شروع یک مسیر ساده‌تر برای مراقبت از دوست کوچکت.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm leading-6 text-rose-300"
            >
              <span className="mt-0.5 font-black">!</span>
              <span>{error}</span>
            </div>
          )}

          <form className="grid gap-4" onSubmit={handleSubmit}>
            {/* Full name */}
            <div>
              <label
                htmlFor="register-name"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                نام و نام خانوادگی
              </label>

              <div className="group relative">
                <UserRound
                  size={19}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-[#E2B887]"
                />

                <input
                  id="register-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="مثلاً محمد رضایی"
                  required
                  minLength={2}
                  maxLength={100}
                  className="min-h-14 w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-12 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="register-email"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                آدرس ایمیل
              </label>

              <div className="group relative">
                <Mail
                  size={19}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-[#E2B887]"
                />

                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  required
                  dir="ltr"
                  className="min-h-14 w-full rounded-2xl border border-[#2C3545] bg-[#12161E] py-3 pl-4 pr-12 text-left text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                گذرواژه
              </label>

              <div className="group relative">
                <ShieldCheck
                  size={19}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-[#E2B887]"
                />

                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="حداقل ۸ کاراکتر"
                  required
                  minLength={8}
                  maxLength={72}
                  className="min-h-14 w-full rounded-2xl border border-[#2C3545] bg-[#12161E] py-3 pl-12 pr-12 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={
                    showPassword ? "مخفی کردن گذرواژه" : "نمایش گذرواژه"
                  }
                  className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 transition hover:bg-[#E2B887]/15 hover:text-[#E2B887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B887]"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs leading-5 text-slate-400">
                گذرواژه باید حداقل ۸ کاراکتر داشته باشد.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group mt-1 flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECC99E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E2B887]/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  در حال ساخت حساب...
                </>
              ) : (
                <>
                  ساخت حساب کاربری
                  <ArrowLeft
                    size={18}
                    className="transition-transform group-hover:-translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-white/[0.06]" />
            <span className="text-xs text-slate-500">عضویت در پت‌کارت</span>
            <span className="h-px flex-1 bg-white/[0.06]" />
          </div>

          <p className="mt-5 text-center text-sm text-slate-400">
            قبلاً ثبت‌نام کرده‌ای؟{" "}
            <Link
              to="/login"
              className="inline-flex rounded-lg px-2 py-1 font-extrabold text-[#E2B887] transition-all duration-200 hover:bg-[#E2B887]/10 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B887]"
            >
              وارد شو
            </Link>
          </p>

          <Link
            to="/"
            className="mt-5 inline-flex items-center justify-center gap-2 self-center rounded-lg px-3 py-2 text-xs font-semibold text-slate-400 transition-all duration-200 hover:bg-white/[0.04] hover:text-[#E2B887] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B887]"
          >
            <ArrowLeft size={14} />
            بازگشت به صفحه اصلی
          </Link>
        </section>

        {/* Visual panel */}
        <aside className="relative hidden flex-col items-center justify-center overflow-hidden border-r border-white/[0.06] bg-[#F7F3EB] px-10 py-12 text-center text-[#1F1C18] lg:flex">
          <div className="absolute -right-20 top-0 size-72 rounded-full bg-[#E2B887]/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 size-80 rounded-full bg-[#D6CEC0]/50 blur-3xl" />
          <div className="absolute right-12 top-12 size-16 rotate-12 rounded-2xl border border-[#D6CEC0] bg-[#EFE9DD]/70" />
          <div className="absolute bottom-20 right-20 size-10 -rotate-12 rounded-xl border border-[#D6CEC0] bg-[#EFE9DD]/70" />

          <div className="relative flex size-64 items-center justify-center rounded-[3rem] border border-[#D6CEC0] bg-white/80 shadow-xl shadow-[#1F1C18]/10 backdrop-blur-sm xl:size-72">
            <div className="absolute inset-4 rounded-[2.4rem] border border-[#D6CEC0]/60" />

            <div className="relative flex size-44 items-center justify-center rounded-full bg-[#1A1612] xl:size-48">
              <PawPrint
                size={100}
                strokeWidth={1.4}
                className="text-[#E2B887]"
              />
            </div>

            <span className="absolute -left-4 top-8 flex size-14 items-center justify-center rounded-2xl border border-[#D6CEC0] bg-[#EFE9DD] text-[#8B6F4E] shadow-md">
              <Heart size={25} />
            </span>

            <span className="absolute -bottom-3 -right-3 flex size-14 items-center justify-center rounded-2xl bg-[#E2B887] text-[#1A1612] shadow-md">
              <Stethoscope size={25} />
            </span>
          </div>

          <div className="relative mt-10 max-w-md">
            <span className="text-xs font-extrabold tracking-widest text-[#8B6F4E]">
              CARE · HEALTH · HAPPINESS
            </span>

            <h2 className="mt-4 text-2xl font-black leading-relaxed text-[#1F1C18] xl:text-3xl">
              هر مراقبت کوچک،
              <span className="block text-[#8B6F4E]">
                یک قدم برای زندگی شادتر
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-8 text-[#6B6359]">
              اطلاعات دوست کوچکت را منظم نگه دار و با خیال آسوده، مراقبت از او
              را در یک فضای ساده و یکپارچه دنبال کن.
            </p>
          </div>

          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-4 py-2.5 text-xs font-bold text-[#1F1C18] shadow-sm">
              <ShieldCheck size={16} className="text-[#8B6F4E]" />
              پرونده سلامت
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-4 py-2.5 text-xs font-bold text-[#1F1C18] shadow-sm">
              <Heart size={16} className="text-[#8B6F4E]" />
              مراقبت هوشمند
            </span>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Register;