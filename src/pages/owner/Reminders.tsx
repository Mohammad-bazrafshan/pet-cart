import { useEffect, useState } from "react";
import {
  createReminder,
  deleteReminder,
  getReminders,
  updateReminderStatus,
  type Reminder,
} from "../../services/ReminderService";
import { getPets, type Pet } from "../../services/PetService";

function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    pet_id: "",
    title: "",
    description: "",
    reminder_date: "",
    type: "general" as Reminder["type"],
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [remindersData, petsData] = await Promise.all([
        getReminders(),
        getPets(),
      ]);

      setReminders(remindersData);
      setPets(petsData);
    } catch (error) {
      console.error(error);
      setError("دریافت اطلاعات با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");
      setSuccess("");

      if (!formData.pet_id) {
        setError("لطفاً حیوان را انتخاب کنید.");
        return;
      }

      if (!formData.title.trim()) {
        setError("عنوان یادآور را وارد کنید.");
        return;
      }

      if (!formData.reminder_date) {
        setError("تاریخ یادآور را انتخاب کنید.");
        return;
      }

      await createReminder({
        pet_id: Number(formData.pet_id),
        title: formData.title,
        description: formData.description,
        reminder_date: formData.reminder_date,
        type: formData.type,
      });

      setSuccess("یادآور با موفقیت ایجاد شد.");

      setFormData({
        pet_id: "",
        title: "",
        description: "",
        reminder_date: "",
        type: "general",
      });

      setShowForm(false);

      await loadData();
    } catch (error) {
      console.error(error);
      setError("ایجاد یادآور با خطا مواجه شد.");
    }
  };

  const handleToggleStatus = async (reminder: Reminder) => {
    try {
      setError("");
      setSuccess("");

      const updatedReminder = await updateReminderStatus(
        reminder.id,
        !reminder.is_completed,
      );

      setReminders((prev) =>
        prev.map((item) =>
          item.id === reminder.id ? updatedReminder : item,
        ),
      );

      setSuccess(
        updatedReminder.is_completed
          ? "یادآور انجام‌شده علامت خورد."
          : "یادآور دوباره فعال شد.",
      );
    } catch (error) {
      console.error(error);
      setError("تغییر وضعیت یادآور با خطا مواجه شد.");
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("آیا از حذف این یادآور مطمئن هستید؟");

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await deleteReminder(id);

      setReminders((prev) => prev.filter((item) => item.id !== id));

      setSuccess("یادآور با موفقیت حذف شد.");
    } catch (error) {
      console.error(error);
      setError("حذف یادآور با خطا مواجه شد.");
    }
  };

  const getTypeLabel = (type: Reminder["type"]) => {
    switch (type) {
      case "vaccination":
        return "واکسیناسیون";

      case "medication":
        return "دارو";

      case "appointment":
        return "نوبت";

      case "general":
        return "عمومی";

      default:
        return type;
    }
  };

  const formatDate = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("fa-IR");
  };

  const inputClass =
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[300px] items-center justify-center rounded-[2rem] border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/40"
      >
        <p className="text-sm text-[#E2B887]">در حال دریافت یادآورها...</p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
            برنامه مراقبت
          </p>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            یادآورها
          </h1>

          <p className="mt-1.5 text-sm text-slate-400">
            یادآور واکسن، دارو، نوبت و سایر کارهای مربوط به حیوانات
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="rounded-full bg-[#E2B887] px-6 py-3 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E2B887]/30"
        >
          {showForm ? "بستن فرم" : "افزودن یادآور"}
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
        >
          {success}
        </div>
      )}

      {/* Create Form */}
      {showForm && (
        <div className="rounded-[2rem] border border-[#E2B887]/25 bg-[#171D28] p-6 shadow-xl shadow-black/40 sm:p-8">
          <h2 className="mb-5 text-lg font-extrabold text-white">
            ایجاد یادآور جدید
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            {/* Pet */}
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-300">
                حیوان
              </label>

              <select
                name="pet_id"
                value={formData.pet_id}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">انتخاب حیوان</option>

                {pets.map((pet) => (
                  <option key={pet.id} value={pet.id}>
                    {pet.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-300">
                نوع یادآور
              </label>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="general">عمومی</option>
                <option value="vaccination">واکسیناسیون</option>
                <option value="medication">دارو</option>
                <option value="appointment">نوبت</option>
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-300">
                عنوان
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="مثلاً واکسن سالانه"
                className={inputClass}
              />
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-300">
                تاریخ یادآور
              </label>

              <input
                type="date"
                name="reminder_date"
                value={formData.reminder_date}
                onChange={handleChange}
                className={`${inputClass} [color-scheme:dark]`}
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-bold text-slate-300">
                توضیحات
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="توضیحات مربوط به یادآور..."
                className={`${inputClass} resize-none leading-7`}
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end md:col-span-2">
              <button
                type="submit"
                className="rounded-full bg-[#E2B887] px-7 py-3 text-sm font-black text-[#1A1612] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC99E]"
              >
                ایجاد یادآور
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Empty */}
      {reminders.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-[#2C3545] bg-[#171D28]/60 px-6 py-12 text-center shadow-lg shadow-black/20">
          <h2 className="text-lg font-extrabold text-white">
            هنوز یادآوری ثبت نشده است
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            برای شروع، یک یادآور جدید ایجاد کنید.
          </p>
        </div>
      ) : (
        /* Reminder List */
        <div className="grid gap-4">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`rounded-3xl border p-5 shadow-lg shadow-black/30 transition ${
                reminder.is_completed
                  ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                  : "border-white/[0.06] bg-[#171D28] hover:border-[#E2B887]/35 hover:bg-[#1C2331]"
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      className={`text-lg font-bold ${
                        reminder.is_completed
                          ? "text-slate-500 line-through"
                          : "text-white"
                      }`}
                    >
                      {reminder.title}
                    </h3>

                    <span className="rounded-full border border-[#E2B887]/30 bg-[#E2B887]/15 px-3 py-1 text-xs font-bold text-[#E2B887]">
                      {getTypeLabel(reminder.type)}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-400">
                    حیوان:{" "}
                    <span className="font-semibold text-[#F4EFE6]">
                      {reminder.pet_name}
                    </span>
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    تاریخ:{" "}
                    <span className="font-semibold text-[#F4EFE6]">
                      {formatDate(reminder.reminder_date)}
                    </span>
                  </p>

                  {reminder.description && (
                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {reminder.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(reminder)}
                    className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                      reminder.is_completed
                        ? "border border-white/10 bg-[#12161E] text-slate-300 hover:bg-white/5 hover:text-white"
                        : "bg-emerald-500/90 text-[#0B1612] hover:bg-emerald-400"
                    }`}
                  >
                    {reminder.is_completed ? "انجام نشده" : "انجام شد"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(reminder.id)}
                    className="rounded-full border border-rose-500/30 bg-rose-500/10 px-5 py-2 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20"
                  >
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reminders;