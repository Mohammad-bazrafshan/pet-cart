import { useEffect, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  PawPrint,
  Plus,
  RefreshCw,
  Stethoscope,
  X,
  Ticket,
} from "lucide-react";
import { isAxiosError } from "axios";
import { getCities, getProvincesList } from "@code-plate/iran-cities";
import { useNavigate } from "react-router-dom";
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  type Appointment,
  type CreateAppointmentData,
} from "../../services/AppointmentService";
import { getPets, type Pet } from "../../services/PetService";
import { api } from "../../api/client";
import PersianDatePicker from "../../components/common/PersianDatePicker";

interface Clinic {
  id: number;
  name: string;
  province: string | null;
  city: string | null;
}

interface Veterinarian {
  id: number;
  clinic_id: number;
  name: string;
  specialty: string | null;
}

function getTodayGregorianDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatAppointmentDate(date: string) {
  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString(
    "fa-IR-u-ca-persian",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );
}

function getStatusMeta(status: Appointment["status"]) {
  switch (status) {
    case "pending":
      return {
        label: "در انتظار تأیید",
        badge: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
        strip: "bg-[#F59E0B]",
      };
    case "confirmed":
      return {
        label: "تأیید شده",
        badge: "bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]",
        strip: "bg-[#10B981]",
      };
    case "completed":
      return {
        label: "انجام شده",
        badge: "bg-[#E0E7FF] text-[#3730A3] border-[#C7D2FE]",
        strip: "bg-[#6366F1]",
      };
    default:
      return {
        label: "لغو شده",
        badge: "bg-[#FFE4E6] text-[#9F1239] border-[#FECDD3]",
        strip: "bg-[#F43F5E]",
      };
  }
}

function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [veterinarians, setVeterinarians] = useState<Veterinarian[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // حالت ویزارد رزرو در دراور
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [form, setForm] = useState<CreateAppointmentData>({
    pet_id: 0,
    clinic_id: 0,
    veterinarian_id: 0,
    appointment_date: "",
    appointment_time: "",
    description: "",
  });

  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const [occupiedTimes, setOccupiedTimes] = useState<string[]>([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");

  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const provinces = getProvincesList();
  const today = getTodayGregorianDate();

  const selectedProvinceData = provinces.find(
    (province) => province.en === selectedProvince,
  );
  const cities = selectedProvince ? getCities(selectedProvince) : [];
  const selectedCityData = cities.find((city) => city.en === selectedCity);

  const filteredClinics = clinics.filter(
    (clinic) =>
      clinic.province === selectedProvinceData?.fa &&
      clinic.city === selectedCityData?.fa,
  );

  const filteredVeterinarians = veterinarians.filter(
    (vet) => vet.clinic_id === form.clinic_id,
  );

  const availableTimeSlots = Array.from({ length: 17 }, (_, index) => {
    const totalMinutes = 9 * 60 + index * 30;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0",
    )}`;
  });

  useEffect(() => {
    let cancelled = false;
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");
        const [appointmentsData, petsData, clinicsResponse, vetsResponse] =
          await Promise.all([
            getAppointments(),
            getPets(),
            api.get<Clinic[]>("/clinics"),
            api.get<Veterinarian[]>("/veterinarians"),
          ]);

        if (cancelled) return;
        setAppointments(appointmentsData);
        setPets(petsData);
        setClinics(clinicsResponse.data);
        setVeterinarians(vetsResponse.data);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError("دریافت اطلاعات با خطا مواجه شد.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void loadData();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!form.veterinarian_id || !form.appointment_date) {
      setOccupiedTimes([]);
      setAvailabilityError("");
      setAvailabilityLoading(false);
      return;
    }

    let cancelled = false;
    const loadAvailability = async () => {
      try {
        setAvailabilityLoading(true);
        setAvailabilityError("");
        const response = await api.get<{ occupied_times: string[] }>(
          "/appointments/availability",
          {
            params: {
              veterinarian_id: form.veterinarian_id,
              date: form.appointment_date,
            },
          },
        );
        if (!cancelled) setOccupiedTimes(response.data.occupied_times);
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setOccupiedTimes([]);
          setAvailabilityError("دریافت ساعت‌های رزرو با خطا مواجه شد.");
        }
      } finally {
        if (!cancelled) setAvailabilityLoading(false);
      }
    };

    void loadAvailability();
    return () => {
      cancelled = true;
    };
  }, [form.veterinarian_id, form.appointment_date]);

  const handleProvinceChange = (value: string) => {
    setSelectedProvince(value);
    setSelectedCity("");
    setForm((current) => ({
      ...current,
      clinic_id: 0,
      veterinarian_id: 0,
      appointment_time: "",
    }));
    setOccupiedTimes([]);
    setAvailabilityError("");
    setSubmitError("");
  };

  const handleCityChange = (value: string) => {
    setSelectedCity(value);
    setForm((current) => ({
      ...current,
      clinic_id: 0,
      veterinarian_id: 0,
      appointment_time: "",
    }));
    setOccupiedTimes([]);
    setAvailabilityError("");
    setSubmitError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    if (
      !form.pet_id ||
      !selectedProvince ||
      !selectedCity ||
      !form.clinic_id ||
      !form.veterinarian_id ||
      !form.appointment_date ||
      !form.appointment_time
    ) {
      setSubmitError("لطفاً تمام مراحل رزرو را کامل کن.");
      return;
    }

    if (form.appointment_date < today) {
      setSubmitError("تاریخ انتخابی باید امروز یا روزهای آینده باشد.");
      return;
    }

    if (occupiedTimes.includes(form.appointment_time)) {
      setSubmitError("این ساعت قبلاً رزرو شده است.");
      setForm((current) => ({ ...current, appointment_time: "" }));
      return;
    }
    try {
      setSubmitLoading(true);
      const created = await createAppointment(form);

      const selectedPet = pets.find((p) => p.id === form.pet_id);
      const selectedClinic = clinics.find((c) => c.id === form.clinic_id);
      const selectedVet = veterinarians.find(
        (v) => v.id === form.veterinarian_id,
      );

      navigate("/dashboard/appointments/pending", {
        replace: true,
        state: {
          appointmentId: created?.id,
          petName: selectedPet?.name ?? "حیوان خانگی",
          clinicName: selectedClinic?.name ?? "کلینیک دامپزشکی",
          veterinarianName: selectedVet?.name ?? "دامپزشک",
          date: form.appointment_date,
          time: form.appointment_time,
        },
      });
    } catch (err) {
      console.error(err);
      if (
        isAxiosError<{ message?: string }>(err) &&
        err.response?.data?.message
      ) {
        setSubmitError(err.response.data.message);
      } else {
        setSubmitError("ثبت نوبت با خطا مواجه شد.");
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleCancelAppointment = async (id: number) => {
    try {
      setSubmitError("");
      setSubmitSuccess("");
      const updatedAppointment = await updateAppointmentStatus(id, "cancelled");
      setAppointments((current) =>
        current.map((appointment) =>
          appointment.id === id
            ? { ...appointment, status: updatedAppointment.status }
            : appointment,
        ),
      );
      setSubmitSuccess("نوبت با موفقیت لغو شد.");
    } catch (err) {
      console.error(err);
      if (
        isAxiosError<{ message?: string }>(err) &&
        err.response?.data?.message
      ) {
        setSubmitError(err.response.data.message);
      } else {
        setSubmitError("لغو نوبت با خطا مواجه شد.");
      }
    }
  };

  const upcomingAppointment = appointments.find(
    (a) => a.status === "confirmed" || a.status === "pending",
  );

  const otherAppointments = upcomingAppointment
    ? appointments.filter((a) => a.id !== upcomingAppointment.id)
    : appointments;

  const inputClass =
    "w-full rounded-2xl border border-[#2C3545] bg-[#171D28] px-4 py-3.5 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15 disabled:opacity-40";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[55vh] items-center justify-center rounded-[2rem] bg-[#12161E] p-8"
      >
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-[#E2B887]">
          <RefreshCw className="h-4 w-4 animate-spin" />
          در حال باز کردن پاسپورت نوبت‌ها...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        dir="rtl"
        className="rounded-[2rem] bg-[#12161E] p-8 text-center text-[#F4EFE6]"
      >
        <p className="text-rose-400">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-full bg-[#E2B887] px-6 py-2.5 text-sm font-bold text-[#1A1612]"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="relative min-h-[82vh] rounded-[2rem] bg-[#12161E] p-5 text-[#F4EFE6] sm:p-8 lg:p-10"
    >
      {/* Top Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#E2B887]">
            PETCARE BOARDING PASS
          </p>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            پاسپورت نوبت‌های دامپزشکی
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitError("");
            setStep(1);
            setIsDrawerOpen(true);
          }}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#E2B887] px-6 py-3.5 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
        >
          <Plus size={18} strokeWidth={2.8} />
          صدور نوبت جدید
        </button>
      </div>

      {/* Feedback Toast */}
      {(submitSuccess || submitError) && !isDrawerOpen && (
        <div
          className={`mb-6 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold ${submitError
            ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
            }`}
        >
          <span>{submitError || submitSuccess}</span>
          <button
            type="button"
            onClick={() => {
              setSubmitError("");
              setSubmitSuccess("");
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Featured Boarding Pass Ticket (Next Upcoming Appointment) */}
      {upcomingAppointment ? (
        <section className="mb-10 overflow-hidden rounded-[2rem] bg-[#F7F3EB] text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          <div className="grid md:grid-cols-12">
            {/* Main Ticket Body */}
            <div className="p-6 sm:p-8 md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8B6F4E]">
                  <Ticket size={16} />
                  بلیت نوبت بعدی
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-bold ${getStatusMeta(upcomingAppointment.status).badge}`}
                >
                  {getStatusMeta(upcomingAppointment.status).label}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-[#8C847A]">بیمار</p>
                  <h2 className="mt-1 text-3xl font-black tracking-tight text-[#1F1C18] sm:text-4xl">
                    {upcomingAppointment.pet_name}
                  </h2>
                </div>

                <div className="text-left">
                  <p className="text-xs font-bold text-[#8C847A]">ساعت پذیرش</p>
                  <p className="mt-1 text-3xl font-black tabular-nums text-[#1F1C18]">
                    {upcomingAppointment.appointment_time.slice(0, 5)}
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#E5DDD0] pt-5 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#8C847A]">تاریخ</p>
                  <p className="mt-1 font-bold">
                    {formatAppointmentDate(
                      upcomingAppointment.appointment_date,
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8C847A]">کلینیک</p>
                  <p className="mt-1 font-bold">
                    {upcomingAppointment.clinic_name}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8C847A]">دامپزشک</p>
                  <p className="mt-1 font-bold">
                    دکتر {upcomingAppointment.veterinarian_name}
                  </p>
                </div>
              </div>
            </div>

            {/* Perforated Tear-Off Stub */}
            <div className="relative flex flex-col items-center justify-between border-t-2 border-dashed border-[#D6CEC0] bg-[#EFE9DD] p-6 md:col-span-4 md:border-r-2 md:border-t-0">
              <div className="text-center">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#8B6F4E]">
                  کد پیگیری نوبت
                </p>
                <p className="mt-1 font-mono text-xl font-black tracking-widest text-[#1F1C18]">
                  PT-{String(upcomingAppointment.id).padStart(4, "0")}
                </p>
              </div>

              {/* Stylized Barcode */}
              <div className="my-5 flex h-12 w-full max-w-[180px] items-stretch justify-center gap-1 opacity-75">
                {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2].map(
                  (w, i) => (
                    <span
                      key={i}
                      className="rounded-sm bg-[#1F1C18]"
                      style={{ width: `${w * 2}px` }}
                    />
                  ),
                )}
              </div>

              <button
                type="button"
                onClick={() => handleCancelAppointment(upcomingAppointment.id)}
                className="w-full rounded-xl border border-rose-300 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
              >
                لغو این بلیت
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="mb-10 flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-[#2C3545] bg-[#171D28]/60 p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E2B887]/15 text-[#E2B887]">
            <Ticket size={30} />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-white">
            فعلاً هیچ نوبت فعالی نداری
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-7 text-slate-400">
            برای معاینه یا واکسیناسیون، اولین بلیت ویزیت پتت رو همین الان صادر کن.
          </p>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setIsDrawerOpen(true);
            }}
            className="mt-6 rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E]"
          >
            صدور اولین نوبت
          </button>
        </section>
      )}

      {/* Archive / Other Tickets */}
      {otherAppointments.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-sm font-bold text-slate-400">
            سایر نوبت‌ها ({otherAppointments.length})
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherAppointments.map((appointment) => {
              const meta = getStatusMeta(appointment.status);
              return (
                <article
                  key={appointment.id}
                  className="relative overflow-hidden rounded-3xl bg-[#1A202C] p-5 transition hover:-translate-y-0.5 hover:bg-[#202736]"
                >
                  <span
                    className={`absolute inset-y-0 right-0 w-1.5 ${meta.strip}`}
                  />
                  <div className="flex items-start justify-between gap-2 pr-2">
                    <div>
                      <h3 className="font-bold text-white">
                        {appointment.pet_name}
                      </h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={12} />
                        {appointment.clinic_name}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badge}`}
                    >
                      {meta.label}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 pr-2 text-xs text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={13} className="text-[#E2B887]" />
                      {formatAppointmentDate(appointment.appointment_date)}
                    </span>
                    <span className="flex items-center gap-1 font-bold tabular-nums text-[#E2B887]">
                      <Clock3 size={13} />
                      {appointment.appointment_time.slice(0, 5)}
                    </span>
                  </div>

                  <p className="mt-2 flex items-center gap-1.5 pr-2 text-xs text-slate-400">
                    <Stethoscope size={13} />
                    دکتر {appointment.veterinarian_name}
                  </p>

                  {(appointment.status === "pending" ||
                    appointment.status === "confirmed") && (
                      <button
                        type="button"
                        onClick={() => handleCancelAppointment(appointment.id)}
                        className="mt-4 w-full rounded-xl border border-rose-500/25 bg-rose-500/10 py-2 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20"
                      >
                        لغو نوبت
                      </button>
                    )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Slide-Over Booking Wizard Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto bg-[#12161E] p-6 shadow-2xl sm:p-8">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold text-[#E2B887]">
                    مرحله {step} از ۳
                  </p>
                  <h2 className="mt-1 text-xl font-black text-white">
                    {step === 1
                      ? "برای کدام پت؟"
                      : step === 2
                        ? "کجا برید؟"
                        : "چه زمانی؟"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 hover:bg-white/5 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Step Progress Bar */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-1.5 rounded-full transition-all ${s <= step ? "bg-[#E2B887]" : "bg-white/10"
                      }`}
                  />
                ))}
              </div>

              <form id="wizard-form" onSubmit={handleSubmit} className="mt-7">
                {/* Step 1: Visual Pet Cards */}
                {step === 1 && (
                  <div className="space-y-3">
                    {pets.length === 0 ? (
                      <p className="text-sm text-amber-300">
                        ابتدا باید یک حیوان خانگی در بخش حیوانات من ثبت کنی.
                      </p>
                    ) : (
                      pets.map((pet) => {
                        const active = form.pet_id === pet.id;
                        return (
                          <button
                            key={pet.id}
                            type="button"
                            onClick={() =>
                              setForm((current) => ({
                                ...current,
                                pet_id: pet.id,
                              }))
                            }
                            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-right transition ${active
                              ? "border-[#E2B887] bg-[#E2B887]/15 text-white"
                              : "border-[#2C3545] bg-[#171D28] text-slate-300 hover:border-[#E2B887]/40"
                              }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${active
                                  ? "bg-[#E2B887] text-[#1A1612]"
                                  : "bg-white/5 text-[#E2B887]"
                                  }`}
                              >
                                <PawPrint size={22} />
                              </div>
                              <div>
                                <p className="font-bold">{pet.name}</p>
                                <p className="text-xs text-slate-400">
                                  انتخاب برای ویزیت
                                </p>
                              </div>
                            </div>
                            {active && (
                              <Check className="text-[#E2B887]" size={20} />
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                )}

                {/* Step 2: Location & Vet */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-400">
                        استان *
                      </label>
                      <select
                        value={selectedProvince}
                        onChange={(e) => handleProvinceChange(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">استان را انتخاب کن</option>
                        {provinces.map((p) => (
                          <option key={p.en} value={p.en}>
                            {p.fa}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-400">
                        شهر *
                      </label>
                      <select
                        value={selectedCity}
                        onChange={(e) => handleCityChange(e.target.value)}
                        disabled={!selectedProvince}
                        className={inputClass}
                      >
                        <option value="">شهر را انتخاب کن</option>
                        {cities.map((c) => (
                          <option key={c.en} value={c.en}>
                            {c.fa}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-400">
                        کلینیک *
                      </label>
                      <select
                        value={form.clinic_id}
                        onChange={(e) =>
                          setForm((curr) => ({
                            ...curr,
                            clinic_id: Number(e.target.value),
                            veterinarian_id: 0,
                            appointment_time: "",
                          }))
                        }
                        disabled={!selectedCity}
                        className={inputClass}
                      >
                        <option value={0}>کلینیک را انتخاب کن</option>
                        {filteredClinics.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-400">
                        دامپزشک *
                      </label>
                      <select
                        value={form.veterinarian_id}
                        onChange={(e) =>
                          setForm((curr) => ({
                            ...curr,
                            veterinarian_id: Number(e.target.value),
                            appointment_time: "",
                          }))
                        }
                        disabled={!form.clinic_id}
                        className={inputClass}
                      >
                        <option value={0}>دامپزشک را انتخاب کن</option>
                        {filteredVeterinarians.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name} {v.specialty ? `— ${v.specialty}` : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 3: Date, Time & Note */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-400">
                        تاریخ مراجعه *
                      </label>
                      <PersianDatePicker
                        inputId="appointment_date"
                        value={form.appointment_date}
                        minDate={today}
                        required
                        placeholder="تاریخ را انتخاب کن"
                        onChange={(date) =>
                          setForm((curr) => ({
                            ...curr,
                            appointment_date: date,
                            appointment_time: "",
                          }))
                        }
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-400">
                          ساعت مراجعه *
                        </label>
                        {availabilityLoading && (
                          <span className="text-xs text-[#E2B887]">
                            در حال بررسی...
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {availableTimeSlots.map((time) => {
                          const occupied = occupiedTimes.includes(time);
                          const selected = form.appointment_time === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              disabled={occupied || !form.appointment_date}
                              onClick={() =>
                                setForm((curr) => ({
                                  ...curr,
                                  appointment_time: time,
                                }))
                              }
                              className={`rounded-xl border py-2.5 text-xs font-bold tabular-nums transition ${occupied
                                ? "cursor-not-allowed border-rose-500/20 bg-rose-500/10 text-rose-400/50 line-through"
                                : selected
                                  ? "border-[#E2B887] bg-[#E2B887] text-[#1A1612]"
                                  : "border-[#2C3545] bg-[#171D28] text-slate-300 hover:border-[#E2B887]/50"
                                }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                      {availabilityError && (
                        <p className="mt-2 text-xs text-rose-400">
                          {availabilityError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-400">
                        توضیحات (اختیاری)
                      </label>
                      <textarea
                        rows={3}
                        value={form.description}
                        onChange={(e) =>
                          setForm((curr) => ({
                            ...curr,
                            description: e.target.value,
                          }))
                        }
                        placeholder="علت مراجعه..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {submitError && (
                  <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                    {submitError}
                  </p>
                )}
              </form>
            </div>

            {/* Drawer Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-white/5"
                >
                  <ChevronRight size={16} />
                  قبلی
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  disabled={
                    (step === 1 && !form.pet_id) ||
                    (step === 2 && (!form.clinic_id || !form.veterinarian_id))
                  }
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E] disabled:opacity-40"
                >
                  مرحله بعد
                  <ChevronLeft size={16} />
                </button>
              ) : (
                <button
                  type="submit"
                  form="wizard-form"
                  disabled={submitLoading || !form.appointment_time}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E2B887] px-7 py-3 text-sm font-black text-[#1A1612] transition hover:bg-[#ECC99E] disabled:opacity-40"
                >
                  {submitLoading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <Check size={16} />
                  )}
                  صدور بلیت نوبت
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointments;