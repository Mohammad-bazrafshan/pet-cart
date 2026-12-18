import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Select, { type StylesConfig } from "react-select";
import { getProvincesList, getCities } from "@code-plate/iran-cities";
import {
  ArrowLeft,
  BriefcaseMedical,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  HeartPulse,
  Hospital,
  LogOut,
  MapPin,
  ShieldCheck,
  Stethoscope,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  LoaderCircle,
  Mail,
  Phone,
  Award,
  FileText,
  Sparkles,
} from "lucide-react";

import { api, getApiErrorMessage } from "../api/client";

type Clinic = {
  id: number;
  name: string;
  province?: string | null;
  city?: string | null;
  address?: string | null;
};

type ApplicationForm = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  licenseNumber: string;
  specialty: string;
  province: string;
  city: string;
  workType: string;
  description: string;
};

type SelectOption = {
  value: string;
  label: string;
};

const initialForm: ApplicationForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  licenseNumber: "",
  specialty: "",
  province: "",
  city: "",
  workType: "full_time",
  description: "",
};

const provinceOptions: SelectOption[] = getProvincesList().map((province) => ({
  value: province.fa,
  label: province.fa,
}));

const selectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    minHeight: "52px",
    borderRadius: "16px",
    borderColor: state.isFocused ? "#E2B887" : "#2C3545",
    backgroundColor: state.isDisabled ? "#12161E80" : "#12161E",
    boxShadow: state.isFocused ? "0 0 0 4px rgba(226,184,135,0.15)" : "none",
    transition: "all 180ms ease",
    "&:hover": {
      borderColor: state.isFocused ? "#E2B887" : "rgba(226,184,135,0.4)",
    },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "4px 14px",
  }),
  input: (base) => ({
    ...base,
    color: "#F4EFE6",
  }),
  menu: (base) => ({
    ...base,
    zIndex: 50,
    borderRadius: "16px",
    overflow: "hidden",
    backgroundColor: "#171D28",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 18px 40px -12px rgba(0,0,0,0.65)",
  }),
  menuList: (base) => ({
    ...base,
    padding: "5px",
    maxHeight: "220px",
  }),
  option: (base, state) => ({
    ...base,
    padding: "11px 13px",
    marginBottom: "2px",
    borderRadius: "10px",
    textAlign: "right",
    backgroundColor: state.isSelected
      ? "#E2B887"
      : state.isFocused
        ? "#1C2331"
        : "#171D28",
    color: state.isSelected ? "#1A1612" : "#F4EFE6",
    fontWeight: state.isSelected ? 700 : 400,
    cursor: "pointer",
    transition: "background-color 150ms ease",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#64748b",
    fontSize: "13px",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#F4EFE6",
    fontSize: "14px",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "#94a3b8",
    "&:hover": {
      color: "#E2B887",
    },
  }),
  clearIndicator: (base) => ({
    ...base,
    color: "#94a3b8",
    "&:hover": {
      color: "#E2B887",
    },
  }),
};

const inputClass =
  "w-full min-w-0 rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3.5 text-sm text-[#F4EFE6] outline-none transition duration-200 placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15";

const labelClass = "mb-2.5 block text-sm font-semibold text-slate-300";

const sectionClass =
  "rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/30 sm:p-7";

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-sm font-black text-[#E2B887] ring-1 ring-[#E2B887]/25">
        {number}
      </div>

      <div>
        <h2 className="text-lg font-extrabold text-white">{title}</h2>
        <p className="mt-1 text-sm leading-7 text-slate-400">{description}</p>
      </div>
    </div>
  );
}

export default function VeterinarianCooperation() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [clinicId, setClinicId] = useState("");
  const [form, setForm] = useState<ApplicationForm>(initialForm);

  const [loadingClinics, setLoadingClinics] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    async function loadClinics() {
      try {
        const response = await api.get<Clinic[]>(
          "/veterinarian-cooperation/clinics",
        );

        setClinics(response.data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoadingClinics(false);
      }
    }

    void loadClinics();
  }, []);

  const cityOptions: SelectOption[] = form.province
    ? getCities(form.province).map((city) => ({
        value: city.fa,
        label: city.fa,
      }))
    : [];

  const selectedProvince =
    provinceOptions.find((option) => option.value === form.province) ?? null;

  const selectedCity =
    cityOptions.find((option) => option.value === form.city) ?? null;

  const filteredClinics = clinics.filter(
    (clinic) =>
      clinic.province?.trim() === form.province &&
      clinic.city?.trim() === form.city,
  );

  const selectedClinic = clinics.find(
    (clinic) => String(clinic.id) === clinicId,
  );

  function updateField(field: keyof ApplicationForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "province" ? { city: "" } : {}),
    }));

    if (field === "province" || field === "city") {
      setClinicId("");
    }

    setError("");
    setSuccess("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.province || !form.city) {
      setError("لطفاً استان و شهر را انتخاب کن.");
      return;
    }

    if (!clinicId) {
      setError("لطفاً یکی از کلینیک‌های پیشنهادی را انتخاب کن.");
      return;
    }

    const normalizedEmail = form.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("لطفاً یک ایمیل معتبر وارد کن.");
      return;
    }

    if (form.password.length < 8 || form.password.length > 72) {
      setError("رمز عبور باید بین ۸ تا ۷۲ کاراکتر باشد.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    try {
      setSubmitting(true);

      const { confirmPassword: _confirmPassword, ...applicationData } = form;

      const response = await api.post(
        "/veterinarian-cooperation/applications",
        {
          ...applicationData,
          email: normalizedEmail,
          clinicId: Number(clinicId),
        },
      );

      setSuccess(
        response.data.message ||
          "درخواست همکاری با موفقیت ثبت شد. پس از تأیید کلینیک، حساب کاربری ساخته می‌شود.",
      );

      setForm(initialForm);
      setClinicId("");
      setShowPassword(false);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#12161E] text-[#F4EFE6]"
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#171D28]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E2B887] text-[#1A1612] shadow-lg shadow-[#E2B887]/20">
              <HeartPulse size={25} />
            </div>

            <div>
              <p className="text-lg font-black tracking-tight text-white">
                Pet<span className="text-[#E2B887]">Card</span>
              </p>
              <p className="text-[11px] font-medium text-slate-400">
                مراقبت هوشمند حیوانات خانگی
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#12161E] px-4 py-2.5 text-xs font-bold text-[#F4EFE6] transition hover:border-[#E2B887]/40 hover:text-[#E2B887] sm:text-sm"
          >
            <LogOut size={17} />
            <span>خروج از صفحه</span>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#F7F3EB] px-6 py-10 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] sm:px-10 sm:py-12 lg:grid lg:grid-cols-[1fr_280px] lg:items-center lg:gap-10">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-4 py-2 text-xs font-extrabold text-[#8B6F4E] sm:text-sm">
              <Sparkles size={15} />
              همکاری حرفه‌ای با پت‌کارت
            </div>

            <h1 className="max-w-3xl text-3xl font-black leading-[1.55] tracking-tight text-[#1F1C18] sm:text-4xl lg:text-[42px]">
              تخصصت را به
              <span className="text-[#8B6F4E]"> مراقبت بهتر </span>
              تبدیل کن
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#6B6359] sm:text-base">
              اطلاعات حرفه‌ای خودت را ثبت کن، کلینیک موردنظرت را انتخاب کن و
              مسیر همکاری با مجموعه‌های دامپزشکی را شروع کن.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-4 py-2.5 text-xs font-bold text-[#1F1C18] sm:text-sm">
                <CheckCircle2 size={17} className="text-[#8B6F4E]" />
                ثبت درخواست آنلاین
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-4 py-2.5 text-xs font-bold text-[#1F1C18] sm:text-sm">
                <Hospital size={17} className="text-[#8B6F4E]" />
                انتخاب کلینیک
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-4 py-2.5 text-xs font-bold text-[#1F1C18] sm:text-sm">
                <ShieldCheck size={17} className="text-[#8B6F4E]" />
                بررسی درخواست
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-[2rem] bg-[#171D28] shadow-2xl">
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-[#E2B887] text-[#1A1612] shadow-lg">
                <Stethoscope size={58} strokeWidth={1.6} />
              </div>

              <div className="absolute -bottom-4 -right-5 flex items-center gap-3 rounded-2xl border border-[#E5DDD0] bg-[#F7F3EB] p-3.5 shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1612] text-[#E2B887]">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#1F1C18]">
                    تخصص تو ارزشمند است
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6B6359]">
                    شروع مسیر همکاری
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Form column */}
          <div className="min-w-0">
            <div className="mb-6">
              <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
                APPLICATION FORM
              </p>
              <h2 className="mt-2 text-2xl font-black text-white">
                فرم درخواست همکاری
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                بخش‌های زیر را تکمیل کن تا درخواستت برای کلینیک انتخابی ارسال
                شود.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Section 1: Location and clinic */}
              <section className={sectionClass}>
                <SectionHeading
                  number="۰۱"
                  title="انتخاب شهر و کلینیک"
                  description="ابتدا موقعیت موردنظرت را مشخص کن و سپس یک کلینیک انتخاب کن."
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>استان</label>
                    <Select<SelectOption, false>
                      isRtl
                      isSearchable
                      isClearable
                      options={provinceOptions}
                      value={selectedProvince}
                      styles={selectStyles}
                      placeholder="استان را انتخاب کن..."
                      noOptionsMessage={() => "استانی پیدا نشد"}
                      onChange={(option) =>
                        updateField("province", option?.value ?? "")
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>شهر</label>
                    <Select<SelectOption, false>
                      isRtl
                      isSearchable
                      isClearable
                      options={cityOptions}
                      value={selectedCity}
                      styles={selectStyles}
                      isDisabled={!form.province}
                      placeholder={
                        form.province
                          ? "شهر را انتخاب کن..."
                          : "ابتدا استان را انتخاب کن"
                      }
                      noOptionsMessage={() => "شهری پیدا نشد"}
                      onChange={(option) =>
                        updateField("city", option?.value ?? "")
                      }
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-extrabold text-white">
                        کلینیک‌های پیشنهادی
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-slate-400">
                        کلینیکی را که قصد همکاری با آن را داری انتخاب کن.
                      </p>
                    </div>

                    {form.city && (
                      <span className="rounded-full border border-[#E2B887]/30 bg-[#E2B887]/12 px-3 py-1.5 text-xs font-bold text-[#E2B887]">
                        {filteredClinics.length} کلینیک
                      </span>
                    )}
                  </div>

                  {!form.city ? (
                    <div className="rounded-2xl border border-dashed border-[#2C3545] bg-[#12161E] px-4 py-10 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
                        <MapPin size={25} />
                      </div>
                      <p className="mt-3 text-sm font-bold text-white">
                        ابتدا شهر را انتخاب کن
                      </p>
                      <p className="mt-1 text-xs leading-6 text-slate-400">
                        فهرست کلینیک‌های موجود در شهر انتخابی نمایش داده می‌شود.
                      </p>
                    </div>
                  ) : loadingClinics ? (
                    <div className="flex flex-col items-center rounded-2xl border border-white/[0.06] bg-[#12161E] p-8 text-sm text-[#E2B887]">
                      <LoaderCircle
                        size={28}
                        className="mb-3 animate-spin text-[#E2B887]"
                      />
                      در حال دریافت فهرست کلینیک‌ها...
                    </div>
                  ) : filteredClinics.length === 0 ? (
                    <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-6 text-center">
                      <Hospital size={30} className="mx-auto text-amber-300" />
                      <p className="mt-3 font-bold text-amber-200">
                        کلینیکی در این شهر پیدا نشد.
                      </p>
                      <p className="mt-2 text-sm leading-6 text-amber-100/80">
                        شهر دیگری انتخاب کن یا بعداً دوباره بررسی کن.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {filteredClinics.map((clinic) => {
                        const isSelected = clinicId === String(clinic.id);

                        return (
                          <button
                            key={clinic.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => {
                              setClinicId(String(clinic.id));
                              setError("");
                              setSuccess("");
                            }}
                            className={`group relative rounded-2xl border p-4 text-right transition duration-200 ${
                              isSelected
                                ? "border-[#E2B887]/60 bg-[#E2B887]/10 ring-2 ring-[#E2B887]/20"
                                : "border-white/[0.06] bg-[#12161E] hover:-translate-y-0.5 hover:border-[#E2B887]/35"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${
                                  isSelected
                                    ? "bg-[#E2B887] text-[#1A1612]"
                                    : "bg-[#171D28] text-slate-400 group-hover:text-[#E2B887]"
                                }`}
                              >
                                <Hospital size={23} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <span className="font-bold leading-6 text-white">
                                    {clinic.name}
                                  </span>

                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                                      isSelected
                                        ? "border-[#E2B887] bg-[#E2B887] text-[#1A1612]"
                                        : "border-slate-600 text-transparent"
                                    }`}
                                  >
                                    <Check size={13} />
                                  </span>
                                </div>

                                <p className="mt-2 text-sm text-slate-400">
                                  {clinic.province}، {clinic.city}
                                </p>

                                {clinic.address && (
                                  <p className="mt-2 text-xs leading-6 text-slate-500">
                                    {clinic.address}
                                  </p>
                                )}

                                {isSelected && (
                                  <p className="mt-3 text-xs font-bold text-[#E2B887]">
                                    این کلینیک انتخاب شده است
                                  </p>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>

              {/* Section 2: Professional details */}
              <section className={sectionClass}>
                <SectionHeading
                  number="۰۲"
                  title="اطلاعات حرفه‌ای"
                  description="اطلاعات شخصی و تخصصی خودت را دقیق وارد کن."
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>نام و نام خانوادگی</label>
                    <div className="relative">
                      <UserRound
                        size={18}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        required
                        minLength={3}
                        maxLength={150}
                        autoComplete="name"
                        className={`${inputClass} pr-11`}
                        value={form.fullName}
                        onChange={(event) =>
                          updateField("fullName", event.target.value)
                        }
                        placeholder="مثلاً علی رضایی"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>شماره تماس</label>
                    <div className="relative">
                      <Phone
                        size={18}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        required
                        type="tel"
                        maxLength={30}
                        autoComplete="tel"
                        className={`${inputClass} pr-11`}
                        value={form.phone}
                        onChange={(event) =>
                          updateField("phone", event.target.value)
                        }
                        placeholder="09xxxxxxxxx"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>شماره نظام دامپزشکی</label>
                    <div className="relative">
                      <Award
                        size={18}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        required
                        maxLength={50}
                        className={`${inputClass} pr-11`}
                        value={form.licenseNumber}
                        onChange={(event) =>
                          updateField("licenseNumber", event.target.value)
                        }
                        placeholder="شماره نظام دامپزشکی"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>تخصص</label>
                    <div className="relative">
                      <BriefcaseMedical
                        size={18}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        required
                        maxLength={150}
                        className={`${inputClass} pr-11`}
                        value={form.specialty}
                        onChange={(event) =>
                          updateField("specialty", event.target.value)
                        }
                        placeholder="مثلاً حیوانات خانگی"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>نوع همکاری</label>
                    <select
                      className={inputClass}
                      value={form.workType}
                      onChange={(event) =>
                        updateField("workType", event.target.value)
                      }
                    >
                      <option value="full_time">تمام‌وقت</option>
                      <option value="part_time">پاره‌وقت</option>
                      <option value="shift">شیفتی</option>
                      <option value="consultant">مشاور</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      توضیحات تکمیلی
                      <span className="mr-2 font-normal text-slate-500">
                        (اختیاری)
                      </span>
                    </label>
                    <textarea
                      rows={4}
                      maxLength={2000}
                      className={`${inputClass} resize-y leading-7`}
                      value={form.description}
                      onChange={(event) =>
                        updateField("description", event.target.value)
                      }
                      placeholder="سابقه کاری، مهارت‌ها و توضیحات بیشتر..."
                    />
                    <p className="mt-2 text-left text-xs text-slate-500">
                      {form.description.length}/2000
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 3: Account */}
              <section className={sectionClass}>
                <SectionHeading
                  number="۰۳"
                  title="ساخت حساب کاربری"
                  description="اطلاعات ورود خود را وارد کن. ایجاد حساب طبق فرایند تأیید درخواست انجام می‌شود."
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>آدرس ایمیل</label>
                    <div className="relative">
                      <Mail
                        size={18}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        required
                        type="email"
                        maxLength={254}
                        autoComplete="email"
                        dir="ltr"
                        className={`${inputClass} pl-4 pr-11`}
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>رمز عبور</label>
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      minLength={8}
                      maxLength={72}
                      autoComplete="new-password"
                      dir="ltr"
                      className={inputClass}
                      value={form.password}
                      onChange={(event) =>
                        updateField("password", event.target.value)
                      }
                      placeholder="حداقل ۸ کاراکتر"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>تکرار رمز عبور</label>
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      minLength={8}
                      maxLength={72}
                      autoComplete="new-password"
                      dir="ltr"
                      className={inputClass}
                      value={form.confirmPassword}
                      onChange={(event) =>
                        updateField("confirmPassword", event.target.value)
                      }
                      placeholder="رمز عبور را دوباره وارد کن"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E2B887] transition hover:text-[#ECC99E]"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      {showPassword ? "مخفی کردن رمزها" : "نمایش رمزهای عبور"}
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E2B887]/25 bg-[#E2B887]/10 p-4">
                  <LockKeyhole
                    size={19}
                    className="mt-1 shrink-0 text-[#E2B887]"
                  />
                  <p className="text-xs leading-7 text-[#F4EFE6]">
                    رمز عبور خود را با دیگران به اشتراک نگذار. بک‌اند باید رمز
                    عبور را به‌صورت امن هش کند و هرگز آن را به شکل متن ساده
                    ذخیره نکند.
                  </p>
                </div>
              </section>

              {/* Alerts */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm leading-7 text-rose-300"
                >
                  <span className="mt-0.5 text-lg">⚠️</span>
                  <p>{error}</p>
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm leading-7 text-emerald-300"
                >
                  <CheckCircle2 size={21} className="mt-1 shrink-0" />
                  <p>{success}</p>
                </div>
              )}

              {/* Submit */}
              <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/30 sm:p-7">
                <button
                  type="submit"
                  disabled={submitting || loadingClinics}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#E2B887] px-5 py-4 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECC99E] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle size={20} className="animate-spin" />
                      در حال ثبت درخواست...
                    </>
                  ) : (
                    <>
                      ثبت درخواست همکاری
                      <ArrowLeft size={19} />
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-xs leading-7 text-slate-500">
                  ثبت درخواست به‌معنای استخدام قطعی نیست؛ نتیجه پس از بررسی
                  کلینیک مشخص می‌شود.
                </p>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/30">
              <div className="bg-[#F7F3EB] px-5 py-5 text-[#1F1C18]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A1612] text-[#E2B887]">
                    <FileText size={23} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#1F1C18]">
                      خلاصه درخواست
                    </h3>
                    <p className="mt-1 text-xs text-[#6B6359]">
                      اطلاعاتی که وارد می‌کنی
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-start gap-3">
                  <UserRound
                    size={18}
                    className="mt-0.5 shrink-0 text-[#E2B887]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">نام دامپزشک</p>
                    <p className="mt-1 break-words text-sm font-bold text-white">
                      {form.fullName.trim() || "هنوز وارد نشده"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#E2B887]" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">موقعیت فعالیت</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      {form.province && form.city
                        ? `${form.province}، ${form.city}`
                        : "هنوز انتخاب نشده"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Hospital
                    size={18}
                    className="mt-0.5 shrink-0 text-[#E2B887]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">کلینیک انتخابی</p>
                    <p className="mt-1 break-words text-sm font-bold text-white">
                      {selectedClinic?.name || "هنوز انتخاب نشده"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseMedical
                    size={18}
                    className="mt-0.5 shrink-0 text-[#E2B887]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">تخصص</p>
                    <p className="mt-1 break-words text-sm font-bold text-white">
                      {form.specialty.trim() || "هنوز وارد نشده"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 size={18} className="mt-0.5 shrink-0 text-[#E2B887]" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">نوع همکاری</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      {form.workType === "full_time"
                        ? "تمام‌وقت"
                        : form.workType === "part_time"
                          ? "پاره‌وقت"
                          : form.workType === "shift"
                            ? "شیفتی"
                            : "مشاور"}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">تکمیل اطلاعات</span>
                    <span className="font-bold text-[#E2B887]">
                      {
                        [
                          form.fullName,
                          form.phone,
                          form.licenseNumber,
                          form.specialty,
                          form.province,
                          form.city,
                          clinicId,
                          form.email,
                          form.password,
                          form.confirmPassword,
                        ].filter((value) => value.trim()).length
                      }{" "}
                      از ۱۰
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#12161E]">
                    <div
                      className="h-full rounded-full bg-[#E2B887] transition-all duration-300"
                      style={{
                        width: `${
                          ([
                            form.fullName,
                            form.phone,
                            form.licenseNumber,
                            form.specialty,
                            form.province,
                            form.city,
                            clinicId,
                            form.email,
                            form.password,
                            form.confirmPassword,
                          ].filter((value) => value.trim()).length /
                            10) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E2B887]/20 bg-[#171D28] p-5 shadow-xl shadow-black/30">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E2B887]/15 text-[#E2B887]">
                <ShieldCheck size={23} />
              </div>

              <h3 className="mt-4 font-extrabold text-white">
                بعد از ثبت درخواست چه اتفاقی می‌افتد؟
              </h3>

              <div className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E2B887] text-xs font-black text-[#1A1612]">
                    ۱
                  </div>
                  <p className="text-xs leading-6 text-slate-300">
                    درخواست و اطلاعات حرفه‌ای تو ثبت می‌شود.
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E2B887] text-xs font-black text-[#1A1612]">
                    ۲
                  </div>
                  <p className="text-xs leading-6 text-slate-300">
                    کلینیک انتخابی درخواست را بررسی می‌کند.
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E2B887] text-xs font-black text-[#1A1612]">
                    ۳
                  </div>
                  <p className="text-xs leading-6 text-slate-300">
                    در صورت تأیید، فرایند ایجاد حساب طبق سامانه انجام می‌شود.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-lg shadow-black/25">
              <div className="flex items-center gap-2">
                <HeartPulse size={20} className="text-[#E2B887]" />
                <h3 className="font-extrabold text-white">قبل از ارسال</h3>
              </div>

              <ul className="mt-4 space-y-3 text-xs leading-6 text-slate-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#E2B887]"
                  />
                  شماره نظام دامپزشکی را با دقت وارد کن.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#E2B887]"
                  />
                  ایمیلی وارد کن که به آن دسترسی داری.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#E2B887]"
                  />
                  پیش از ثبت نهایی، کلینیک انتخابی را بررسی کن.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-6 border-t border-white/[0.06] bg-[#0D1017]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-right lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-black text-white transition hover:text-[#E2B887]"
          >
            <HeartPulse size={19} className="text-[#E2B887]" />
            PetCard
          </Link>

          <p className="text-xs leading-6 text-slate-500">
            مراقبت بهتر، زندگی سالم‌تر برای حیوانات خانگی
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#E2B887] transition hover:text-[#ECC99E]"
          >
            صفحه اصلی
            <ChevronLeft size={15} />
          </Link>
        </div>
      </footer>
    </div>
  );
}