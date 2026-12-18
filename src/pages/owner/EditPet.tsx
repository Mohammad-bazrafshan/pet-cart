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
    "w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3.5 text-sm text-[#F4EFE6] outline-none transition hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15";

  if (loading) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-2xl rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-8 text-sm text-[#E2B887]"
      >
        در حال دریافت اطلاعات...
      </div>
    );
  }

  if (error) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-2xl rounded-[2rem] border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-300"
      >
        {error}
      </div>
    );
  }

  return (
    <div dir="rtl" className="mx-auto max-w-2xl space-y-6 pb-8 text-[#F4EFE6]">
      <div>
        <p className="text-xs font-extrabold tracking-widest text-[#E2B887]">
          ویرایش پرونده
        </p>
        <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          ویرایش حیوان
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-[2rem] border border-white/[0.06] bg-[#171D28] p-6 shadow-2xl shadow-black/40 sm:p-8"
      >
        {/* نام */}
        <div>
          <label className="mb-2 block text-xs font-bold text-slate-300">
            نام حیوان
          </label>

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
          <label className="mb-2 block text-xs font-bold text-slate-300">
            نوع حیوان
          </label>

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
          <label className="mb-2 block text-xs font-bold text-slate-300">
            نژاد
          </label>

          <input
            type="text"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* سن */}
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-300">
              سن
            </label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {/* وزن */}
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-300">
              وزن
            </label>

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
          <label className="mb-2 block text-xs font-bold text-slate-300">
            جنسیت
          </label>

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
        <div className="flex flex-wrap gap-3 border-t border-white/[0.06] pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#E2B887] px-7 py-3 text-sm font-black text-[#1A1612] shadow-[0_12px_30px_-8px_rgba(226,184,135,0.45)] transition hover:-translate-y-0.5 hover:bg-[#ECC99E] disabled:opacity-50"
          >
            {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>

          <button
            type="button"
            onClick={() => navigate(`/dashboard/pets/${id}`)}
            className="rounded-full border border-white/10 bg-[#12161E] px-6 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPet;