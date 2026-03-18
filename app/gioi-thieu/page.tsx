export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Giới thiệu</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Website hỗ trợ tra cứu phạt nguội nhanh và dễ theo dõi
        </h1>
      </div>

      <div className="mt-6 rounded-[24px] border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="space-y-4 text-[15px] leading-8 text-slate-700 sm:text-base">
          <p>Website tập trung vào nhu cầu chính là tra cứu biển số và xem thông tin vi phạm một cách rõ ràng.</p>
          <p>Phần giao diện được chuẩn bị sẵn để ghép dữ liệu thật từ backend ở bước tiếp theo.</p>
          <p>Ngoài trang tra cứu, hệ thống còn có thêm tin tức, hướng dẫn và các trang hỗ trợ cơ bản cho người dùng.</p>
        </div>
      </div>
    </section>
  );
}
