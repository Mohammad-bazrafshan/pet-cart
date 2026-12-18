type Props = {
  providerType: "trainer" | "walker";
};

function ServiceProviderDashboard({ providerType }: Props) {
  const isTrainer = providerType === "trainer";

  return (
    <div dir="rtl" className="space-y-6 text-[#F4EFE6]">
      <section className="rounded-[2rem] bg-[#F7F3EB] p-8 text-[#1F1C18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
        <span className="inline-flex items-center rounded-full border border-[#D6CEC0] bg-[#EFE9DD] px-3.5 py-1.5 text-xs font-extrabold text-[#8B6F4E]">
          پنل مدیریت خدمات
        </span>

        <h1 className="mt-4 text-2xl font-black text-[#1F1C18] sm:text-3xl">
          {isTrainer
            ? "به پنل ترینر خوش آمدید"
            : "به پنل واکر خوش آمدید"}
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#6B6359]">
          {isTrainer
            ? "از این بخش می‌توانید فعالیت‌های مربوط به خدمات آموزش و تربیت حیوانات را مدیریت کنید."
            : "از این بخش می‌توانید فعالیت‌های مربوط به خدمات پیاده‌روی حیوانات را مدیریت کنید."}
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-lg shadow-black/30">
          <p className="text-sm font-medium text-slate-400">وضعیت حساب</p>

          <p className="mt-3 text-xl font-black text-emerald-400">تأیید شده</p>
        </div>

        <div className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-lg shadow-black/30">
          <p className="text-sm font-medium text-slate-400">نوع همکاری</p>

          <p className="mt-3 text-xl font-black text-[#E2B887]">
            {isTrainer ? "ترینر" : "واکر"}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-white/[0.06] bg-[#171D28] p-6 shadow-lg shadow-black/30">
        <h2 className="text-lg font-extrabold text-white">امکانات پنل</h2>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          این داشبورد فعلاً ساختار اولیه پنل اختصاصی شماست. در مرحله بعد
          می‌توانیم مدیریت درخواست‌های همکاری، اطلاعات خدمات، قیمت‌گذاری و
          سفارش‌های مشتریان را اضافه کنیم.
        </p>
      </section>
    </div>
  );
}

export default ServiceProviderDashboard;