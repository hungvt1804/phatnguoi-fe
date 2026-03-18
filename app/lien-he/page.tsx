import { Mail, MapPin, Phone } from "lucide-react";

const contactItems = [
  {
    icon: Phone,
    label: "Hotline",
    value: "1900 1234"
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@phatnguoi.vn"
  },
  {
    icon: MapPin,
    label: "Văn phòng",
    value: "Hà Nội / TP. HCM"
  }
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Liên hệ</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Thông tin liên hệ hỗ trợ tra cứu và phản hồi
        </h1>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {contactItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 font-heading text-xl font-bold text-slate-950">{item.value}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
