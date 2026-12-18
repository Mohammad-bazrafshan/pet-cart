import { useEffect, useState } from "react";
import { getAdminUsers, type AdminUser } from "../../services/AdminService";

function AdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await getAdminUsers();
        setUsers(data);
      } catch (error) {
        console.error(error);
        setError("دریافت لیست کاربران با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(searchValue) ||
      user.email.toLowerCase().includes(searchValue);

    const matchesRole = selectedRole === "all" || user.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6">
        <p className="text-sm text-slate-400">در حال دریافت کاربران...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-6">
        <p className="text-sm text-rose-300">{error}</p>
      </div>
    );
  }

  function getRoleLabel(role: string) {
    const roles: Record<string, string> = {
      owner: "مالک حیوان",
      veterinarian: "دامپزشک",
      trainer: "ترینر",
      walker: "واکر",
      admin: "مدیر",
    };

    return roles[role] ?? role;
  }

  return (
    <div dir="rtl" className="text-[#F4EFE6]">
      <div className="mb-6">
        <h2 className="text-2xl font-black text-white">مدیریت کاربران</h2>

        <p className="mt-1 text-sm text-slate-400">
          لیست کاربران ثبت‌نام‌شده در پت‌کارت
        </p>
      </div>

      <div className="mb-6 rounded-3xl border border-white/[0.06] bg-[#171D28] p-5 shadow-xl shadow-black/25">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="user-search"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              جست‌وجوی کاربر
            </label>

            <input
              id="user-search"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="نام یا ایمیل کاربر را وارد کنید..."
              className="w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition placeholder:text-slate-500 hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
            />
          </div>

          <div>
            <label
              htmlFor="role-filter"
              className="mb-2 block text-sm font-semibold text-slate-300"
            >
              فیلتر بر اساس نقش
            </label>

            <select
              id="role-filter"
              value={selectedRole}
              onChange={(event) => setSelectedRole(event.target.value)}
              className="w-full rounded-2xl border border-[#2C3545] bg-[#12161E] px-4 py-3 text-sm text-[#F4EFE6] outline-none transition hover:border-[#E2B887]/40 focus:border-[#E2B887] focus:ring-4 focus:ring-[#E2B887]/15"
            >
              <option value="all">همه کاربران</option>
              <option value="owner">مالک حیوان</option>
              <option value="veterinarian">دامپزشک</option>
              <option value="trainer">ترینر</option>
              <option value="walker">واکر</option>
              <option value="admin">مدیر</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <p className="text-sm text-slate-400">
            نمایش{" "}
            <span className="font-bold text-white">{filteredUsers.length}</span>{" "}
            از <span className="font-bold text-white">{users.length}</span>{" "}
            کاربر
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedRole("all");
            }}
            disabled={search === "" && selectedRole === "all"}
            className="rounded-xl px-3 py-2 text-sm font-semibold text-[#E2B887] transition hover:bg-[#E2B887]/10 disabled:cursor-not-allowed disabled:text-slate-600 disabled:hover:bg-transparent"
          >
            پاک کردن فیلترها
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/[0.06] bg-[#171D28] shadow-xl shadow-black/25">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="border-b border-white/[0.06] bg-[#12161E]">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  نام
                </th>

                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  ایمیل
                </th>

                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  نقش
                </th>

                <th className="px-6 py-4 text-xs font-bold text-slate-400">
                  تاریخ ثبت‌نام
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-white/[0.06] last:border-0 transition hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-white">
                      {user.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-300">
                      {user.email}
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full border border-[#E2B887]/25 bg-[#E2B887]/12 px-3 py-1 text-xs font-bold text-[#E2B887]">
                        {getRoleLabel(user.role)}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-400">
                      {new Date(user.created_at).toLocaleDateString("fa-IR")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    کاربری با این مشخصات پیدا نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;