const faqs = [
  {
    question: "Không tìm thấy biển số có nghĩa là không vi phạm?",
    answer:
      "Không hẳn. Có thể hệ thống chưa có dữ liệu hoặc dữ liệu chưa được cập nhật đầy đủ tại thời điểm tra cứu."
  },
  {
    question: "Kết quả có phải dữ liệu thời gian thực không?",
    answer:
      "Phiên bản hiện tại đang dùng dữ liệu mô phỏng. Khi ghép backend, website sẽ hiển thị dữ liệu thật từ hệ thống."
  },
  {
    question: "Có dùng tốt trên điện thoại không?",
    answer:
      "Có. Form tra cứu, kết quả và menu điều hướng đều đã tối ưu cho giao diện mobile."
  }
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Câu hỏi thường gặp</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Giải đáp nhanh khi tra cứu phạt nguội
        </h1>
      </div>

      <div className="mt-6 grid gap-3">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
            <h2 className="font-heading text-xl font-bold text-slate-950">{faq.question}</h2>
            <p className="mt-2 text-[15px] leading-8 text-slate-700 sm:text-base">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
