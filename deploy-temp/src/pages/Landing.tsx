import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  BellRing,
  Building2,
  CalendarCheck,
  Cat,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  Dog,
  FileCheck2,
  Footprints,
  GraduationCap,
  HeartPulse,
  MapPin,
  Menu,
  PawPrint,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  UserCheck,
  X,
} from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import AdSlider from "../components/common/AdSlider";

interface PetProfilePreview {
  id: string;
  name: string;
  type: "dog" | "cat";
  breed: string;
  age: string;
  weight: string;
  lastVisit: string;
  nextVaccine: string;
  nextVaccineStatus: string;
  clinicName: string;
  appointmentSlot: string;
  doctorNote: string;
}

const samplePets: PetProfilePreview[] = [
  {
    id: "teddy",
    name: "تدی",
    type: "dog",
    breed: "گلدن رتریور",
    age: "۲ سال و ۴ ماه",
    weight: "۲۴.۵ کیلوگرم",
    lastVisit: "۱۲ آبان ۱۴۰۴",
    nextVaccine: "واکسن چندگانه سالانه (DHPPi)",
    nextVaccineStatus: "۱۸ روز مانده",
    clinicName: "کلینیک دامپزشکی مهر",
    appointmentSlot: "پنج‌شنبه • ساعت ۱۰:۳۰",
    doctorNote:
      "وضعیت عمومی کاملاً پایدار است. ادامه رژیم غذایی فعلی و مکمل مفاصل توصیه می‌شود.",
  },
  {
    id: "milo",
    name: "میلو",
    type: "cat",
    breed: "بریتیش شورت‌هیر",
    age: "۱ سال و ۸ ماه",
    weight: "۴.۶ کیلوگرم",
    lastVisit: "۲۵ مهر ۱۴۰۴",
    nextVaccine: "قرص ضدانگل دوره‌ای",
    nextVaccineStatus: "۵ روز مانده",
    clinicName: "مرکز تخصصی حیوانات خانگی آراد",
    appointmentSlot: "شنبه • ساعت ۱۶:۰۰",
    doctorNote:
      "واکسن سه‌گانه تزریق شده و کنترل وزن ماهانه در پرونده سلامت ثبت گردید.",
  },
  {
    id: "fandogh",
    name: "فندق",
    type: "dog",
    breed: "پودل مینیاتوری",
    age: "۱۱ ماه",
    weight: "۵.۲ کیلوگرم",
    lastVisit: "۳ آذر ۱۴۰۴",
    nextVaccine: "واکسن هاری (تکمیل دوره)",
    nextVaccineStatus: "تزریق شده",
    clinicName: "کلینیک دامپزشکی پارس",
    appointmentSlot: "دوشنبه • ساعت ۱۱:۱۵",
    doctorNote:
      "چکاپ دوره رشد انجام شد و آمادگی شروع جلسات آموزشی مقدماتی را دارد.",
  },
];

const cooperationOptions = [
  {
    to: "/clinic-cooperation",
    icon: Building2,
    category: "مراکز درمانی",
    title: "همکاری کلینیک دامپزشکی",
    description:
      "مدیریت متمرکز نوبت‌های مراجعه، ثبت پرونده بیماران و ارائه مدارک مجوز برای نمایش کلینیک در سامانه.",
    features: ["مدیریت نوبت‌ها و بیماران", "ثبت سوابق ویزیت در پرونده پت"],
  },
  {
    to: "/veterinarian-cooperation",
    icon: Stethoscope,
    category: "کادر درمان",
    title: "همکاری دامپزشک",
    description:
      "ارائه خدمات تخصصی دامپزشکی، دسترسی به سوابق واکسیناسیون بیماران و مدیریت مراجعات درمانی.",
    features: ["پنل اختصاصی دامپزشک", "مشاهده تاریخچه پزشکی حیوان"],
  },
  {
    to: "/provider-cooperation?type=trainer",
    icon: GraduationCap,
    category: "آموزش و تربیت",
    title: "همکاری مربی (ترینر)",
    description:
      "معرفی تخصص‌ها، تعیین برنامه کاری هفتگی و پذیرش درخواست‌های آموزش و اصلاح رفتار حیوانات خانگی.",
    features: ["تنظیم برنامه زمانی هفتگی", "نمایش سوابق و تعرفه خدمات"],
  },
  {
    to: "/provider-cooperation?type=walker",
    icon: Footprints,
    category: "نگهداری و حرکت",
    title: "همکاری واکر",
    description:
      "ارائه خدمات پیاده‌روی روزانه و نگهداری ایمن از حیوانات خانگی بر اساس شهر و ساعات آزاد شما.",
    features: ["مدیریت رزروهای روزانه", "تعیین محدوده فعالیت و تعرفه"],
  },
];

const faqList = [
  {
    question: "استفاده از پت‌کارت برای صاحبان حیوانات خانگی چه امکاناتی دارد؟",
    answer:
      "صاحبان حیوانات خانگی می‌توانند به‌صورت رایگان حساب کاربری بسازند، اطلاعات چندین حیوان خانگی را ثبت کنند، سوابق پزشکی و واکسن‌ها را نگهداری کنند، یادآور بسازند و از کلینیک‌ها یا ارائه‌دهندگان خدمات نوبت بگیرند.",
  },
  {
    question: "کلینیک‌ها و متخصصان چگونه در سامانه تأیید می‌شوند؟",
    answer:
      "تمامی درخواست‌های همکاری کلینیک‌ها (همراه با مدارک مجوز فعالیت)، دامپزشکان، مربیان و واکرها پیش از فعال‌سازی پنل توسط مدیر سامانه بررسی و احراز هویت می‌شوند.",
  },
  {
    question: "آیا سوابق پزشکی و واکسن‌ها همیشه در دسترس باقی می‌ماند؟",
    answer:
      "بله؛ تمام سوابق درمانی، داروها و تاریخچه واکسیناسیون هر حیوان در پرونده دیجیتال او ذخیره می‌شود و در مراجعات بعدی به کلینیک همیشه قابل مشاهده است.",
  },
  {
    question: "یادآورهای مراقبتی چگونه کار می‌کنند؟",
    answer:
      "شما می‌توانید برای واکسیناسیون دوره‌ای، مصرف دارو یا چکاپ‌های بعدی عنوان و تاریخ ثبت کنید تا وضعیت انجام آن‌ها را به‌صورت منظم در پنل خود پیگیری نمایید.",
  },
];

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPetId, setSelectedPetId] = useState<string>(samplePets[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [reminders, setReminders] = useState([
    {
      id: 1,
      title: "تزریق واکسن یادآور سالانه",
      subtitle: "کلینیک دامپزشکی مهر • فردا",
      done: true,
    },
    {
      id: 2,
      title: "مصرف قرص ضدانگل دوره‌ای",
      subtitle: "یادآور ماهانه • جمعه",
      done: false,
    },
    {
      id: 3,
      title: "چکاپ وزن و تغذیه",
      subtitle: "ثبت در پرونده سلامت • هفته آینده",
      done: false,
    },
  ]);

  const activePet =
    samplePets.find((item) => item.id === selectedPetId) ?? samplePets[0];

  const toggleReminder = (id: number) => {
    setReminders((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#0D1525] text-slate-200 selection:bg-sky-500/30 selection:text-sky-100"
    >
      {/* Low-Glare Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0D1525]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/25 bg-gradient-to-br from-blue-600/90 to-sky-600/80 text-slate-100 shadow-lg shadow-blue-950/50 transition group-hover:scale-105">
              <PawPrint className="h-6 w-6" aria-hidden="true" />
            </span>

            <div>
              <span className="block text-lg font-black tracking-tight text-slate-100">
                پت‌کارت
              </span>
              <span
                dir="ltr"
                className="block text-[10px] font-bold tracking-[0.2em] text-sky-400"
              >
                PETCARD
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-2xl border border-slate-800 bg-[#131E33]/90 p-1 text-sm font-semibold text-slate-300 md:flex">
            <a
              href="#workspace"
              className="rounded-xl px-4 py-2 transition hover:bg-[#1C2B47] hover:text-sky-300"
            >
              پرونده سلامت
            </a>
            <a
              href="#features"
              className="rounded-xl px-4 py-2 transition hover:bg-[#1C2B47] hover:text-sky-300"
            >
              امکانات
            </a>
            <a
              href="#cooperation"
              className="rounded-xl px-4 py-2 transition hover:bg-[#1C2B47] hover:text-sky-300"
            >
              همکاری متخصصان
            </a>
            <a
              href="#faq"
              className="rounded-xl px-4 py-2 transition hover:bg-[#1C2B47] hover:text-sky-300"
            >
              سوالات متداول
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/login"
              className="rounded-xl border border-slate-700/80 bg-[#141F35] px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:border-sky-500/40 hover:bg-[#1B2A46] hover:text-sky-300"
            >
              ورود
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600/90 px-5 py-2.5 text-sm font-bold text-slate-50 shadow-lg shadow-blue-950/50 transition hover:bg-blue-500"
            >
              ثبت‌نام رایگان
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="باز و بسته کردن منو"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-[#141F35] text-slate-200 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-[#111B2E] px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-1.5 text-sm font-semibold text-slate-300">
              <a
                href="#workspace"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1A2742] hover:text-sky-300"
              >
                پرونده سلامت
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1A2742] hover:text-sky-300"
              >
                امکانات
              </a>
              <a
                href="#cooperation"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1A2742] hover:text-sky-300"
              >
                همکاری متخصصان
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1A2742] hover:text-sky-300"
              >
                سوالات متداول
              </a>
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-800 pt-4">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-slate-700 bg-[#16223A] py-2.5 text-center text-sm font-bold text-slate-200"
              >
                ورود
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-blue-600/90 py-2.5 text-center text-sm font-bold text-slate-50"
              >
                ثبت‌نام
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section: Calm Midnight Slate with Soft Ambient Lighting */}
        <section className="relative overflow-hidden pt-12 pb-16 md:pt-18 md:pb-24">
          {/* Very Soft Muted Glows (Zero Glare) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-40 left-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-[#141F35] px-4 py-1.5 text-xs font-bold text-sky-300 sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
                سامانه یکپارچه پرونده سلامت، دامپزشکی و خدمات حیوانات خانگی
              </div>

              <h1 className="mt-6 text-3xl font-black leading-[1.45] tracking-tight text-slate-100 sm:text-5xl lg:text-[3.3rem]">
                مراقبت منظم و هوشمند از حیوان خانگی،
                <span className="mt-1.5 block min-h-[1.45em] text-sky-400">
                  <Typewriter
                    words={[
                      "همیشه در دسترس و آرامش‌بخش",
                      "از واکسیناسیون تا نوبت کلینیک",
                      "یک شناسنامه سلامت دیجیتال",
                    ]}
                    loop={0}
                    cursor
                    cursorStyle="|"
                    typeSpeed={65}
                    deleteSpeed={38}
                    delaySpeed={1600}
                  />
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                سوابق پزشکی و واکسیناسیون حیوان خانگی خود را در یک پرونده دیجیتال
                ثبت کنید، یادآورهای دوره‌ای بسازید و از کلینیک‌ها، دامپزشکان،
                مربیان و واکرهای معتبر نوبت بگیرید.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-blue-600/90 px-8 py-4 text-sm font-extrabold text-slate-50 shadow-xl shadow-blue-950/60 transition hover:-translate-y-0.5 hover:bg-blue-500 sm:text-base"
                >
                  ساخت پرونده سلامت رایگان
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#cooperation"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-[#141F35] px-7 py-4 text-sm font-bold text-slate-200 transition hover:border-sky-500/40 hover:bg-[#1A2742] hover:text-sky-300 sm:text-base"
                >
                  همکاری کلینیک و متخصصان
                </a>
              </div>
            </div>

            {/* Interactive Dark-Slate Digital Health Workspace */}
            <div
              id="workspace"
              className="mt-12 rounded-3xl border border-slate-800 bg-[#121B2E]/95 p-4 shadow-2xl shadow-slate-950/60 sm:p-6 lg:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span className="text-xs font-extrabold text-slate-200 sm:text-sm">
                    پیش‌نمایش زنده پرونده سلامت پت‌کارت
                  </span>
                </div>
                <span className="rounded-lg border border-slate-700/70 bg-[#18243D] px-3 py-1 text-xs font-semibold text-sky-300">
                  برای مشاهده پرونده، یکی از حیوانات را انتخاب کنید
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Column 1: Pet Switcher (3 cols) */}
                <div className="space-y-2.5 lg:col-span-3">
                  <p className="px-1 text-xs font-bold text-slate-400">
                    حیوانات ثبت‌شده در حساب
                  </p>
                  {samplePets.map((pet) => {
                    const isSelected = pet.id === activePet.id;
                    return (
                      <button
                        key={pet.id}
                        type="button"
                        onClick={() => setSelectedPetId(pet.id)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-right transition ${
                          isSelected
                            ? "border-sky-400/50 bg-[#1C2D4D] text-slate-100 shadow-lg shadow-slate-950/40"
                            : "border-slate-800 bg-[#162138] text-slate-300 hover:border-slate-700 hover:bg-[#192640]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              isSelected
                                ? "bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30"
                                : "bg-[#101829] text-slate-400"
                            }`}
                          >
                            {pet.type === "dog" ? (
                              <Dog className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <Cat className="h-5 w-5" aria-hidden="true" />
                            )}
                          </span>
                          <div>
                            <p className="text-sm font-black">{pet.name}</p>
                            <p className="text-xs text-slate-400">{pet.breed}</p>
                          </div>
                        </div>

                        <ArrowLeft
                          className={`h-4 w-4 ${
                            isSelected ? "text-sky-400" : "text-slate-600"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Column 2: Active Pet Medical Profile (5 cols) */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#162138] p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
                          {activePet.type === "dog" ? (
                            <Dog className="h-6 w-6" aria-hidden="true" />
                          ) : (
                            <Cat className="h-6 w-6" aria-hidden="true" />
                          )}
                        </span>
                        <div>
                          <h2 className="text-lg font-black text-slate-100">
                            {activePet.name}
                          </h2>
                          <p className="text-xs font-medium text-slate-400">
                            {activePet.breed}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
                        پرونده فعال
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl border border-slate-800 bg-[#11192B] p-3">
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                          <Clock className="h-3.5 w-3.5 text-sky-400" />
                          سن
                        </span>
                        <strong className="mt-1 block text-xs font-black text-slate-200 sm:text-sm">
                          {activePet.age}
                        </strong>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-[#11192B] p-3">
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                          <Scale className="h-3.5 w-3.5 text-sky-400" />
                          وزن
                        </span>
                        <strong className="mt-1 block text-xs font-black text-slate-200 sm:text-sm">
                          {activePet.weight}
                        </strong>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-[#11192B] p-3">
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                          <HeartPulse className="h-3.5 w-3.5 text-sky-400" />
                          آخرین ویزیت
                        </span>
                        <strong className="mt-1 block text-xs font-black text-slate-200 sm:text-sm">
                          {activePet.lastVisit}
                        </strong>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-sky-500/20 bg-[#111A2E] p-3.5">
                      <p className="text-xs font-bold text-sky-300">
                        یادداشت پزشکی ثبت‌شده:
                      </p>
                      <p className="mt-1 text-xs leading-6 text-slate-300">
                        {activePet.doctorNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 3: Vaccine & Appointment Cards (4 cols) */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-4">
                  <div className="rounded-2xl border border-slate-800 bg-[#162138] p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300">
                        <Syringe className="h-4 w-4" aria-hidden="true" />
                        وضعیت واکسیناسیون
                      </span>
                      <span className="rounded-md border border-slate-700 bg-[#11192B] px-2.5 py-0.5 text-[11px] font-bold text-slate-300">
                        {activePet.nextVaccineStatus}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-black text-slate-100">
                      {activePet.nextVaccine}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-bl from-[#1A2D50] to-[#15233E] p-4">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                      <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      نوبت بعدی کلینیک
                    </span>
                    <p className="mt-2.5 text-sm font-black text-slate-100">
                      {activePet.clinicName}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {activePet.appointmentSlot}
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#162138] px-4 py-3 text-xs text-slate-300">
                    <span className="flex items-center gap-2 font-semibold">
                      <Activity className="h-4 w-4 text-sky-400" />
                      آماده ارائه در مراجعات حضوری
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid: Low-Glare Features */}
        <section
          id="features"
          className="border-y border-slate-800/80 bg-[#10192B] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-[#162138] px-3.5 py-1 text-xs font-bold text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  امکانات و قابلیت‌های پت‌کارت
                </span>
                <h2 className="mt-3 text-3xl font-black leading-tight text-slate-100 sm:text-4xl">
                  هر آنچه برای مراقبت حرفه‌ای نیاز دارید
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                پت‌کارت پرونده سلامت، نوبت‌دهی دامپزشکی و خدمات نگهداری را در یک
                محیط آرام و یکپارچه به هم متصل می‌کند.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Large Card (7 cols) */}
              <article className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-[#152036] p-7 transition hover:border-sky-500/35 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
                      <ClipboardList className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-slate-700 bg-[#101829] px-3.5 py-1 text-xs font-bold text-slate-300">
                      پرونده سلامت دیجیتال
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-black text-slate-100">
                    سوابق پزشکی و واکسیناسیون، همیشه همراه شما
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
                    تمام تشخیص‌ها، نسخه‌ها، داروها و جدول واکسن‌های هر حیوان
                    خانگی در پرونده اختصاصی او ثبت و دسته‌بندی می‌شود تا در هر
                    مراجعه بدون نیاز به دفترچه کاغذی در دسترس باشد.
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-slate-800 bg-[#101829] p-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-[#162138] p-3.5">
                    <span className="text-[11px] font-extrabold text-sky-300">
                      سوابق درمانی
                    </span>
                    <p className="mt-1 text-xs text-slate-300">
                      ثبت شرح ویزیت و داروها
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#162138] p-3.5">
                    <span className="text-[11px] font-extrabold text-sky-300">
                      جدول واکسن‌ها
                    </span>
                    <p className="mt-1 text-xs text-slate-300">
                      ثبت تاریخ تزریق و دوز بعدی
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#162138] p-3.5">
                    <span className="text-[11px] font-extrabold text-sky-300">
                      دسترسی در کلینیک
                    </span>
                    <p className="mt-1 text-xs text-slate-300">
                      مشاهده سریع توسط دامپزشک
                    </p>
                  </div>
                </div>
              </article>

              {/* Interactive Reminders Card (5 cols) */}
              <article className="flex flex-col justify-between rounded-3xl border border-sky-500/25 bg-gradient-to-b from-[#182744] to-[#131E34] p-7 lg:col-span-5 lg:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/80 text-slate-100">
                      <BellRing className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-[11px] font-bold text-sky-300">
                      تست زنده یادآورها
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-black text-slate-100">
                    یادآوری هوشمند مراقبت‌های دوره‌ای
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-300">
                    برای واکسن‌ها، داروها و چکاپ‌ها یادآور بسازید و وضعیت انجام
                    آن‌ها را پیگیری کنید:
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  {reminders.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleReminder(item.id)}
                      className="flex w-full items-center justify-between rounded-2xl border border-slate-700/70 bg-[#101829]/90 px-4 py-3 text-right transition hover:border-sky-400/40"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-lg border transition ${
                            item.done
                              ? "border-sky-400 bg-sky-500/20 text-sky-300"
                              : "border-slate-600 bg-transparent text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div>
                          <p
                            className={`text-xs font-extrabold ${
                              item.done
                                ? "line-through text-slate-500"
                                : "text-slate-100"
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-md bg-[#18243D] px-2 py-0.5 text-[10px] font-bold text-slate-300">
                        {item.done ? "انجام شد" : "در انتظار"}
                      </span>
                    </button>
                  ))}
                </div>
              </article>

              {/* Bottom 3 Cards */}
              <article className="rounded-3xl border border-slate-800 bg-[#152036] p-7 transition hover:border-sky-500/35 lg:col-span-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                  <Stethoscope className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-slate-100">
                  نوبت‌دهی کلینیک و دامپزشک
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  کلینیک‌های دامپزشکی معتبر را بر اساس استان و شهر بررسی کنید و
                  نوبت معاینه خود را بدون تداخل زمانی ثبت کنید.
                </p>
              </article>

              <article className="rounded-3xl border border-slate-800 bg-[#152036] p-7 transition hover:border-sky-500/35 lg:col-span-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                  <UserCheck className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-slate-100">
                  مربیان و واکرهای تأییدشده
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  پروفایل مربیان آموزشی و واکرها را همراه با سابقه فعالیت، تخصص و
                  برنامه کاری مشاهده و رزرو کنید.
                </p>
              </article>

              <article className="rounded-3xl border border-slate-800 bg-[#152036] p-7 transition hover:border-sky-500/35 lg:col-span-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-slate-100">
                  مدیریت هم‌زمان چند حیوان خانگی
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  برای هر حیوان خانگی یک پروفایل مستقل با سوابق پزشکی، یادآورها
                  و نوبت‌های مجزا در یک حساب کاربری داشته باشید.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Partner Advertisements */}
        <AdSlider />

        {/* Cooperation Section */}
        <section id="cooperation" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-[#152036] px-3.5 py-1 text-xs font-bold text-sky-300">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  همکاری با متخصصان سراسر کشور
                </span>
                <h2 className="mt-4 text-3xl font-black leading-snug text-slate-100">
                  به شبکه متخصصان پت‌کارت بپیوندید
                </h2>
                <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
                  کلینیک‌های دامپزشکی، دامپزشکان، مربیان و واکرها می‌توانند با
                  ارسال درخواست همکاری و احراز مدارک، پنل اختصاصی خود را فعال
                  کنند.
                </p>

                <div className="mt-6 rounded-2xl border border-slate-800 bg-[#141F35] p-4 text-xs leading-6 text-slate-300">
                  تمامی درخواست‌های همکاری پس از بررسی مدارک و تأیید مدیر سامانه
                  فعال خواهند شد.
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {cooperationOptions.map((role) => (
                  <Link
                    key={role.to}
                    to={role.to}
                    className="group flex flex-col justify-between rounded-3xl border border-slate-800 bg-[#141F35] p-6 transition hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#182540]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/15 text-sky-300 transition group-hover:bg-blue-600/80 group-hover:text-slate-100">
                          <role.icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="rounded-lg border border-slate-700/80 bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-slate-300">
                          {role.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-black text-slate-100">
                        {role.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {role.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-3.5">
                        {role.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2 text-xs font-semibold text-slate-300"
                          >
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-sky-400"
                              aria-hidden="true"
                            />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-sky-400 transition group-hover:text-sky-300">
                      تکمیل فرم درخواست
                      <ArrowLeft
                        className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Split FAQ Section */}
        <section
          id="faq"
          className="border-t border-slate-800/80 bg-[#10192B] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="text-xs font-extrabold text-sky-400 sm:text-sm">
                  پرسش‌های رایج
                </span>
                <h2 className="mt-2 text-3xl font-black leading-snug text-slate-100">
                  سوالات متداول درباره پت‌کارت
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  پاسخ مهم‌ترین سوالاتی که صاحبان حیوانات خانگی و متخصصان پیش از
                  شروع کار می‌پرسند.
                </p>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {faqList.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className={`overflow-hidden rounded-2xl border transition ${
                        isOpen
                          ? "border-sky-400/40 bg-[#16223A]"
                          : "border-slate-800 bg-[#131D31]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-right"
                      >
                        <span className="text-sm font-extrabold text-slate-100 sm:text-base">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-sky-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-800 bg-[#101829]/80 px-6 py-4 text-sm leading-8 text-slate-300">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Calm Bottom CTA Banner */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-sky-400/25 bg-gradient-to-l from-[#18294A] via-[#15233E] to-[#121D33] px-7 py-10 md:flex-row md:px-12">
              <div className="max-w-2xl text-center md:text-right">
                <h2 className="text-2xl font-black leading-snug text-slate-100 sm:text-3xl">
                  پرونده سلامت حیوان خانگی خود را همین امروز بسازید
                </h2>
                <p className="mt-2.5 text-sm leading-7 text-slate-300 sm:text-base">
                  مدیریت منظم واکسن‌ها، سوابق دامپزشکی و نوبت‌های مراقبتی در یک
                  محیط آرام و امن.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-blue-600/90 px-7 py-4 text-sm font-extrabold text-slate-50 shadow-lg shadow-blue-950/50 transition hover:bg-blue-500"
                >
                  ثبت‌نام رایگان
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  className="rounded-2xl border border-slate-700 bg-[#101829] px-6 py-4 text-sm font-bold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"
                >
                  ورود به پنل
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/90 bg-[#0A101D] py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-600/80 text-slate-100">
                <PawPrint className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-base font-black text-slate-100">
                  پت‌کارت
                </span>
                <span className="block text-xs text-slate-400">
                  همراه هوشمند سلامت و مراقبت از حیوانات خانگی
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-300">
              <a href="#workspace" className="hover:text-sky-400">
                پرونده سلامت
              </a>
              <a href="#features" className="hover:text-sky-400">
                امکانات
              </a>
              <a href="#cooperation" className="hover:text-sky-400">
                همکاری با ما
              </a>
              <Link to="/login" className="hover:text-sky-400">
                ورود
              </Link>
              <Link to="/register" className="hover:text-sky-400">
                ثبت‌نام
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} پت‌کارت (PetCard). تمامی حقوق محفوظ است.</p>
            <p>پرونده سلامت دیجیتال • نوبت‌دهی دامپزشکی • خدمات مراقبتی</p>
          </div>
        </div>
      </footer>
    </div>
  );
}