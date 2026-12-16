import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPetById, updatePet } from "../../services/PetService";

interface FormData {
  name: string;
  type: string;
  breed: string;
  age: number;
  weight: number;
  gender: string;
}

function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    name: "",
    type: "",
    breed: "",
    age: 0,
    weight: 0,
    gender: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPet = async () => {
      try {
        if (!id) return;

        const pet = await getPetById(Number(id));

        setFormData({
          name: pet.name,
          type: pet.type,
          breed: pet.breed,
          age: pet.age,
          weight: Number(pet.weight),
          gender: pet.gender,
        });
      } catch (error) {
        console.error(error);
        setError("دریافت اطلاعات حیوان با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    };

    fetchPet();
  }, [id]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: name === "age" || name === "weight" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      if (!id) return;

      setSaving(true);

      await updatePet(Number(id), formData);

      navigate(`/dashboard/pets/${id}`);
    } catch (error) {
      console.error(error);
      setError("ویرایش حیوان با خطا مواجه شد.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700/80 bg-[#0F172A] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-sky-400 focus:bg-[#111B30] focus:ring-4 focus:ring-sky-500/15";

  const labelClass = "mb-2 block text-sm font-bold text-slate-300";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-2xl rounded-3xl border border-slate-800 bg-[#141F35] p-6 text-sm text-slate-400 shadow-lg shadow-slate-950/40"
      >
        در حال دریافت اطلاعات...
      </div>
    );
  }

  if (error) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-2xl rounded-3xl border border-red-500/35 bg-red-500/12 p-6 text-sm text-red-300"
        role="alert"
      >
        {error}
      </div>
    );
  }

  return (
    <div dir="rtl" className="mx-auto max-w-2xl space-y-6 pb-8 text-slate-200">
      <div>
        <p className="text-xs font-bold text-sky-400">به‌روزرسانی پرونده</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-100 sm:text-3xl">
          ویرایش حیوان
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-slate-800 bg-[#141F35] p-6 shadow-xl shadow-slate-950/50 sm:p-8"
      >
        {/* نام */}
        <div>
          <label className={labelClass}>نام حیوان</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* نوع */}
        <div>
          <label className={labelClass}>نوع حیوان</label>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">انتخاب کنید</option>
            <option value="سگ">سگ</option>
            <option value="گربه">گربه</option>
            <option value="پرنده">پرنده</option>
            <option value="خرگوش">خرگوش</option>
            <option value="سایر">سایر</option>
          </select>
        </div>

        {/* نژاد */}
        <div>
          <label className={labelClass}>نژاد</label>

          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* سن و وزن */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>سن</label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>وزن</label>

            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* جنسیت */}
        <div>
          <label className={labelClass}>جنسیت</label>

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">انتخاب کنید</option>
            <option value="نر">نر</option>
            <option value="ماده">ماده</option>
          </select>
        </div>

        {/* دکمه‌ها */}
        <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-gradient-to-l from-blue-600 to-sky-600 px-6 py-3 text-sm font-bold text-slate-50 shadow-lg shadow-slate-950/60 transition hover:from-blue-500 hover:to-sky-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>

          <button
            type="button"
            onClick={() => navigate(`/dashboard/pets/${id}`)}
            className="rounded-xl border border-slate-700/80 bg-[#0F172A] px-5 py-3 text-sm font-bold text-slate-300 transition hover:border-slate-600 hover:bg-[#182540] hover:text-slate-100"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPet;