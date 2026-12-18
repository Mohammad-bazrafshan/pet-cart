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
      className="min-h-screen overflow-x-hidden bg-[#12161E] text-[#F4EFE6] selection:bg-[#E2B887]/30 selection:text-white"
    >
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#12161E]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20 transition group-hover:scale-105">
              <PawPrint className="h-6 w-6" aria-hidden="true" />
            </span>

            <div>
              <span className="block text-lg font-black tracking-tight text-white">
                پت‌کارت
              </span>
              <span
                dir="ltr"
                className="block text-[10px] font-bold tracking-[0.2em] text-[#E2B887]"
              >
                PETCARD
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-[#171D28] p-1 text-sm font-semibold text-slate-300 md:flex">
            <a
              href="#workspace"
              className="rounded-full px-4 py-2 transition hover:bg-[#1C2331] hover:text-[#E2B887]"
            >
              پرونده سلامت
            </a>
            <a
              href="#features"
              className="rounded-full px-4 py-2 transition hover:bg-[#1C2331] hover:text-[#E2B887]"
            >
              امکانات
            </a>
            <a
              href="#cooperation"
              className="rounded-full px-4 py-2 transition hover:bg-[#1C2331] hover:text-[#E2B887]"
            >
              همکاری متخصصان
            </a>
            <a
              href="#faq"
              className="rounded-full px-4 py-2 transition hover:bg-[#1C2331] hover:text-[#E2B887]"
            >
              سوالات متداول
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/login"
              className="rounded-full border border-white/10 bg-[#171D28] px-5 py-2.5 text-sm font-bold text-[#F4EFE6] transition hover:border-[#E2B887]/40 hover:text-[#E2B887]"
            >
              ورود
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-[#E2B887] px-5 py-2.5 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
            >
              ثبت‌نام رایگان
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="باز و بسته کردن منو"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#171D28] text-[#F4EFE6] md:hidden"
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
          <div className="border-t border-white/[0.06] bg-[#171D28] px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-1.5 text-sm font-semibold text-slate-300">
              <a
                href="#workspace"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1C2331] hover:text-[#E2B887]"
              >
                پرونده سلامت
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1C2331] hover:text-[#E2B887]"
              >
                امکانات
              </a>
              <a
                href="#cooperation"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1C2331] hover:text-[#E2B887]"
              >
                همکاری متخصصان
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 hover:bg-[#1C2331] hover:text-[#E2B887]"
              >
                سوالات متداول
              </a>
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/[0.06] pt-4">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full border border-white/10 bg-[#12161E] py-2.5 text-center text-sm font-bold text-[#F4EFE6]"
              >
                ورود
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full bg-[#E2B887] py-2.5 text-center text-sm font-black text-[#1A1612]"
              >
                ثبت‌نام
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-16 md:pt-18 md:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#E2B887]/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2B887]/25 bg-[#171D28] px-4 py-1.5 text-xs font-bold text-[#E2B887] sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-[#E2B887]" aria-hidden="true" />
                سامانه یکپارچه پرونده سلامت، دامپزشکی و خدمات حیوانات خانگی
              </div>

              <h1 className="mt-6 text-3xl font-black leading-[1.45] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                مراقبت منظم و هوشمند از حیوان خانگی،
                <span className="mt-1.5 block min-h-[1.45em] text-[#E2B887]">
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
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E2B887] px-8 py-4 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E] sm:text-base"
                >
                  ساخت پرونده سلامت رایگان
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#cooperation"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171D28] px-7 py-4 text-sm font-bold text-[#F4EFE6] transition hover:border-[#E2B887]/40 hover:bg-[#1C2331] hover:text-[#E2B887] sm:text-base"
                >
                  همکاری کلینیک و متخصصان
                </a>
              </div>
            </div>

            {/* Interactive Digital Health Workspace */}
            <div
              id="workspace"
              className="mt-12 rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-4 shadow-2xl shadow-black/50 sm:p-6 lg:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E2B887]" />
                  <span className="text-xs font-extrabold text-white sm:text-sm">
                    پیش‌نمایش زنده پرونده سلامت پت‌کارت
                  </span>
                </div>
                <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/10 px-3.5 py-1 text-xs font-bold text-[#E2B887]">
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
                            ? "border-[#E2B887]/60 bg-[#1C2331] text-white shadow-lg shadow-black/30"
                            : "border-white/[0.05] bg-[#12161E] text-slate-300 hover:border-[#E2B887]/30 hover:bg-[#1C2331]/70"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                              isSelected
                                ? "bg-[#E2B887] text-[#1A1612]"
                                : "bg-[#171D28] text-slate-400"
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
                            isSelected ? "text-[#E2B887]" : "text-slate-600"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Column 2: Active Pet Medical Profile — Cream Passport Style (5 cols) */}
                <div className="flex flex-col justify-between rounded-3xl bg-[#F7F3EB] p-5 text-[#1F1C18] shadow-xl lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1A1612] text-[#E2B887]">
                          {activePet.type === "dog" ? (
                            <Dog className="h-6 w-6" aria-hidden="true" />
                          ) : (
                            <Cat className="h-6 w-6" aria-hidden="true" />
                          )}
                        </span>
                        <div>
                          <h2 className="text-lg font-black text-[#1F1C18]">
                            {activePet.name}
                          </h2>
                          <p className="text-xs font-bold text-[#8B6F4E]">
                            {activePet.breed}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700">
                        پرونده فعال
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      <div className="rounded-2xl border border-[#E5DDD0] bg-[#EFE9DD] p-3">
                        <span className="flex items-center gap-1 text-[11px] font-bold text-[#6B6359]">
                          <Clock className="h-3.5 w-3.5 text-[#8B6F4E]" />
                          سن
                        </span>
                        <strong className="mt-1 block text-xs font-black text-[#1F1C18] sm:text-sm">
                          {activePet.age}
                        </strong>
                      </div>
                      <div className="rounded-2xl border border-[#E5DDD0] bg-[#EFE9DD] p-3">
                        <span className="flex items-center gap-1 text-[11px] font-bold text-[#6B6359]">
                          <Scale className="h-3.5 w-3.5 text-[#8B6F4E]" />
                          وزن
                        </span>
                        <strong className="mt-1 block text-xs font-black text-[#1F1C18] sm:text-sm">
                          {activePet.weight}
                        </strong>
                      </div>
                      <div className="rounded-2xl border border-[#E5DDD0] bg-[#EFE9DD] p-3">
                        <span className="flex items-center gap-1 text-[11px] font-bold text-[#6B6359]">
                          <HeartPulse className="h-3.5 w-3.5 text-[#8B6F4E]" />
                          آخرین ویزیت
                        </span>
                        <strong className="mt-1 block text-xs font-black text-[#1F1C18] sm:text-sm">
                          {activePet.lastVisit}
                        </strong>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#E5DDD0] bg-white/70 p-3.5">
                      <p className="text-xs font-extrabold text-[#8B6F4E]">
                        یادداشت پزشکی ثبت‌شده:
                      </p>
                      <p className="mt-1 text-xs leading-6 text-[#4A433B]">
                        {activePet.doctorNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 3: Vaccine & Appointment Cards (4 cols) */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-4">
                  <div className="rounded-2xl border border-white/[0.05] bg-[#12161E] p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E2B887]">
                        <Syringe className="h-4 w-4" aria-hidden="true" />
                        وضعیت واکسیناسیون
                      </span>
                      <span className="rounded-full border border-white/10 bg-[#171D28] px-2.5 py-0.5 text-[11px] font-bold text-slate-300">
                        {activePet.nextVaccineStatus}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-black text-white">
                      {activePet.nextVaccine}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E2B887]/25 bg-[#E2B887]/10 p-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2B887]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#E2B887]">
                      <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      نوبت بعدی کلینیک
                    </span>
                    <p className="mt-2.5 text-sm font-black text-white">
                      {activePet.clinicName}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {activePet.appointmentSlot}
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/[0.05] bg-[#12161E] px-4 py-3 text-xs text-slate-300">
                    <span className="flex items-center gap-2 font-semibold">
                      <Activity className="h-4 w-4 text-[#E2B887]" />
                      آماده ارائه در مراجعات حضوری
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid: Features */}
        <section
          id="features"
          className="border-y border-white/[0.06] bg-[#141923] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2B887]/25 bg-[#171D28] px-3.5 py-1 text-xs font-bold text-[#E2B887]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  امکانات و قابلیت‌های پت‌کارت
                </span>
                <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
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
              <article className="flex flex-col justify-between rounded-3xl border border-white/[0.06] bg-[#171D28] p-7 transition hover:border-[#E2B887]/35 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
                      <ClipboardList className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#12161E] px-3.5 py-1 text-xs font-bold text-slate-300">
                      پرونده سلامت دیجیتال
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-black text-white">
                    سوابق پزشکی و واکسیناسیون، همیشه همراه شما
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
                    تمام تشخیص‌ها، نسخه‌ها، داروها و جدول واکسن‌های هر حیوان
                    خانگی در پرونده اختصاصی او ثبت و دسته‌بندی می‌شود تا در هر
                    مراجعه بدون نیاز به دفترچه کاغذی در دسترس باشد.
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.05] bg-[#12161E] p-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-[#171D28] p-3.5">
                    <span className="text-[11px] font-extrabold text-[#E2B887]">
                      سوابق درمانی
                    </span>
                    <p className="mt-1 text-xs text-slate-300">
                      ثبت شرح ویزیت و داروها
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#171D28] p-3.5">
                    <span className="text-[11px] font-extrabold text-[#E2B887]">
                      جدول واکسن‌ها
                    </span>
                    <p className="mt-1 text-xs text-slate-300">
                      ثبت تاریخ تزریق و دوز بعدی
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#171D28] p-3.5">
                    <span className="text-[11px] font-extrabold text-[#E2B887]">
                      دسترسی در کلینیک
                    </span>
                    <p className="mt-1 text-xs text-slate-300">
                      مشاهده سریع توسط دامپزشک
                    </p>
                  </div>
                </div>
              </article>

              {/* Interactive Reminders Card (5 cols) */}
              <article className="flex flex-col justify-between rounded-3xl border border-[#E2B887]/25 bg-[#171D28] p-7 lg:col-span-5 lg:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887] text-[#1A1612]">
                      <BellRing className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/10 px-3 py-1 text-[11px] font-bold text-[#E2B887]">
                      تست زنده یادآورها
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-black text-white">
                    یادآوری هوشمند مراقبت‌های دوره‌ای
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-400">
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
                      className="flex w-full items-center justify-between rounded-2xl border border-white/[0.06] bg-[#12161E] px-4 py-3 text-right transition hover:border-[#E2B887]/40"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-lg border transition ${
                            item.done
                              ? "border-[#E2B887] bg-[#E2B887]/20 text-[#E2B887]"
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
                                : "text-white"
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-md bg-[#171D28] px-2 py-0.5 text-[10px] font-bold text-slate-300">
                        {item.done ? "انجام شد" : "در انتظار"}
                      </span>
                    </button>
                  ))}
                </div>
              </article>

              {/* Bottom 3 Cards */}
              <article className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-7 transition hover:border-[#E2B887]/35 lg:col-span-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
                  <Stethoscope className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  نوبت‌دهی کلینیک و دامپزشک
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  کلینیک‌های دامپزشکی معتبر را بر اساس استان و شهر بررسی کنید و
                  نوبت معاینه خود را بدون تداخل زمانی ثبت کنید.
                </p>
              </article>

              <article className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-7 transition hover:border-[#E2B887]/35 lg:col-span-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
                  <UserCheck className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  مربیان و واکرهای تأییدشده
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  پروفایل مربیان آموزشی و واکرها را همراه با سابقه فعالیت، تخصص و
                  برنامه کاری مشاهده و رزرو کنید.
                </p>
              </article>

              <article className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-7 transition hover:border-[#E2B887]/35 lg:col-span-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-white">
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
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2B887]/25 bg-[#171D28] px-3.5 py-1 text-xs font-bold text-[#E2B887]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  همکاری با متخصصان سراسر کشور
                </span>
                <h2 className="mt-4 text-3xl font-black leading-snug text-white">
                  به شبکه متخصصان پت‌کارت بپیوندید
                </h2>
                <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
                  کلینیک‌های دامپزشکی، دامپزشکان، مربیان و واکرها می‌توانند با
                  ارسال درخواست همکاری و احراز مدارک، پنل اختصاصی خود را فعال
                  کنند.
                </p>

                <div className="mt-6 rounded-2xl border border-[#E2B887]/20 bg-[#171D28] p-4 text-xs leading-6 text-slate-300">
                  تمامی درخواست‌های همکاری پس از بررسی مدارک و تأیید مدیر سامانه
                  فعال خواهند شد.
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {cooperationOptions.map((role) => (
                  <Link
                    key={role.to}
                    to={role.to}
                    className="group flex flex-col justify-between rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 transition hover:-translate-y-1 hover:border-[#E2B887]/40 hover:bg-[#1C2331]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887] transition group-hover:bg-[#E2B887] group-hover:text-[#1A1612]">
                          <role.icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-white/10 bg-[#12161E] px-2.5 py-1 text-[11px] font-bold text-slate-300">
                          {role.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-black text-white">
                        {role.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {role.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3.5">
                        {role.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2 text-xs font-semibold text-slate-300"
                          >
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-[#E2B887]"
                              aria-hidden="true"
                            />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#E2B887] transition group-hover:text-[#ECC99E]">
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
          className="border-t border-white/[0.06] bg-[#141923] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="text-xs font-extrabold text-[#E2B887] sm:text-sm">
                  پرسش‌های رایج
                </span>
                <h2 className="mt-2 text-3xl font-black leading-snug text-white">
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
                          ? "border-[#E2B887]/40 bg-[#171D28]"
                          : "border-white/[0.06] bg-[#171D28]/60"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-right"
                      >
                        <span className="text-sm font-extrabold text-white sm:text-base">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#E2B887] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/[0.06] bg-[#12161E]/80 px-6 py-4 text-sm leading-8 text-slate-300">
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

        {/* Bottom CTA Banner — Editorial Cream Card */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-8 rounded-[2rem] bg-[#F7F3EB] px-7 py-10 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] md:flex-row md:px-12">
              <div className="max-w-2xl text-center md:text-right">
                <h2 className="text-2xl font-black leading-snug text-[#1F1C18] sm:text-3xl">
                  پرونده سلامت حیوان خانگی خود را همین امروز بسازید
                </h2>
                <p className="mt-2.5 text-sm leading-7 text-[#6B6359] sm:text-base">
                  مدیریت منظم واکسن‌ها، سوابق دامپزشکی و نوبت‌های مراقبتی در یک
                  محیط آرام و امن.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A1612] px-7 py-4 text-sm font-black text-[#E2B887] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#2A241E]"
                >
                  ثبت‌نام رایگان
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  className="rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-6 py-4 text-sm font-bold text-[#1F1C18] transition hover:bg-[#E5DDD0]"
                >
                  ورود به پنل
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#0D1017] py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2B887] text-[#1A1612]">
                <PawPrint className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-base font-black text-white">
                  پت‌کارت
                </span>
                <span className="block text-xs text-slate-400">
                  همراه هوشمند سلامت و مراقبت از حیوانات خانگی
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-300">
              <a href="#workspace" className="hover:text-[#E2B887]">
                پرونده سلامت
              </a>
              <a href="#features" className="hover:text-[#E2B887]">
                امکانات
              </a>
              <a href="#cooperation" className="hover:text-[#E2B887]">
                همکاری با ما
              </a>
              <Link to="/login" className="hover:text-[#E2B887]">
                ورود
              </Link>
              <Link to="/register" className="hover:text-[#E2B887]">
                ثبت‌نام
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} پت‌کارت (PetCard). تمامی حقوق محفوظ است.</p>
            <p>پرونده سلامت دیجیتال • نوبت‌دهی دامپزشکی • خدمات مراقبتی</p>
          </div>
        </div>
      </footer>
    </div>
  );
}