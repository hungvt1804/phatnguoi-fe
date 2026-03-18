const steps = [
  "Chọn đúng loại phương tiện: ô tô, xe máy hoặc xe đạp điện.",
  "Nhập biển số cần tra cứu vào ô tìm kiếm.",
  "Nhấn Tra cứu để xem kết quả hiển thị ngay bên dưới.",
  "Nếu có vi phạm, kiểm tra thời gian, địa điểm và nội dung lỗi để đối chiếu."
];

export default function GuidePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Hướng dẫn</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Cách tra cứu phạt nguội theo biển số
        </h1>
      </div>

      <div className="mt-6 grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                {index + 1}
              </div>
              <p className="text-[15px] leading-8 text-slate-700 sm:text-base">{step}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
