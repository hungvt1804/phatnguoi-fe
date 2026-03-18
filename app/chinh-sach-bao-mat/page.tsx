export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Chính sách bảo mật</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Thông tin về lưu trữ và sử dụng dữ liệu
        </h1>
      </div>

      <div className="mt-6 rounded-[24px] border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="space-y-4 text-[15px] leading-8 text-slate-700 sm:text-base">
          <p>Phiên bản frontend hiện tại chưa thu thập dữ liệu người dùng thực tế.</p>
          <p>Khi ghép backend, phần này sẽ bổ sung chi tiết về dữ liệu lưu trữ, mục đích sử dụng và quyền kiểm soát thông tin của người dùng.</p>
        </div>
      </div>
    </section>
  );
}
