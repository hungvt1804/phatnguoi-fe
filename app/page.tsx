"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  ChevronRight,
  FileSearch,
  MapPin,
  Search,
  ShieldAlert,
  ShieldCheck,
  TimerReset,
  Wallet
} from "lucide-react";
import { useMemo, useState } from "react";

import { mockSearchResults, newsPosts, vehicleOptions, type VehicleType } from "@/lib/data";
import { cn } from "@/lib/utils";

const quickItems = [
  "Tra cứu biển số ô tô, xe máy, xe đạp điện",
  "Hiển thị kết quả ngay dưới ô tìm kiếm",
  "Sẵn sàng kết nối dữ liệu thật từ backend"
];

const supportItems = [
  {
    icon: FileSearch,
    title: "Tra cứu nhanh",
    description: "Nhập biển số, chọn loại xe và xem kết quả ngay."
  },
  {
    icon: TimerReset,
    title: "Thông tin rõ ràng",
    description: "Thời gian, địa điểm, lỗi vi phạm và trạng thái xử lý."
  },
  {
    icon: CarFront,
    title: "Tối ưu cho mọi thiết bị",
    description: "Dễ thao tác trên điện thoại, tablet và desktop."
  }
];

export default function HomePage() {
  const [vehicleType, setVehicleType] = useState<VehicleType>("oto");
  const [plate, setPlate] = useState("");
  const [searched, setSearched] = useState(false);

  const results = useMemo(() => {
    const normalized = plate.trim().toUpperCase().replace(/\s/g, "");

    if (!searched) {
      return [];
    }

    if (!normalized) {
      return mockSearchResults.filter((item) => item.vehicleType === vehicleType);
    }

    return mockSearchResults.filter(
      (item) =>
        item.vehicleType === vehicleType &&
        item.plate.replace(/\s/g, "").includes(normalized)
    );
  }, [plate, searched, vehicleType]);

  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-5 lg:px-6 lg:pb-14 lg:pt-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-emerald-100 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Tra cứu phạt nguội toàn quốc
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Tra cứu phạt nguội theo biển số
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Kiểm tra nhanh thông tin vi phạm, thời gian, địa điểm và trạng thái xử lý của phương tiện.
            </p>
          </div>

          <div className="mx-auto mt-6 max-w-4xl rounded-[28px] border border-white/80 bg-white/88 p-3 shadow-soft backdrop-blur-xl sm:p-4">
            <div className="grid gap-3">
              <div className="flex flex-wrap gap-2">
                {vehicleOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={cn(
                      "rounded-full px-4 py-2.5 text-sm font-semibold transition",
                      vehicleType === option.id
                        ? "bg-slate-950 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                    onClick={() => setVehicleType(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    className="flex h-12 w-full rounded-full border border-input bg-white pl-11 pr-4 text-[15px] text-slate-950 outline-none transition placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-emerald-500"
                    placeholder="Nhập biển số cần tra cứu"
                    value={plate}
                    onChange={(event) => setPlate(event.target.value.toUpperCase())}
                  />
                </div>
                <button
                  className="h-12 min-w-[156px] rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:opacity-90"
                  onClick={() => setSearched(true)}
                >
                  Tra cứu
                </button>
              </div>

              <div className="flex flex-col gap-2 border-t border-slate-100 pt-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                <span>Ví dụ: 30K-12345, 59H1-45678</span>
                <Link href="/huong-dan" className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                  Xem hướng dẫn
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-4 max-w-4xl">
            {searched ? (
              results.length > 0 ? (
                <div className="space-y-3">
                  {results.map((result) => {
                    const hasViolation = result.status === "co-phat-nguoi";

                    return (
                      <div key={result.id} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                              Biển số
                            </p>
                            <h2 className="mt-1 font-heading text-2xl font-bold text-slate-950">
                              {result.plate}
                            </h2>
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
                                  hasViolation
                                    ? "bg-amber-100 text-amber-900"
                                    : "bg-emerald-100 text-emerald-800"
                                )}
                              >
                                {hasViolation ? "Có vi phạm" : "Chưa ghi nhận vi phạm"}
                              </span>
                              <span className="text-sm text-slate-500">{result.updatedAt}</span>
                            </div>
                          </div>

                          <div
                            className={cn(
                              "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold",
                              hasViolation
                                ? "bg-amber-50 text-amber-900"
                                : "bg-emerald-50 text-emerald-700"
                            )}
                          >
                            {hasViolation ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                            {hasViolation ? "Cần xử lý" : "Không có cảnh báo"}
                          </div>
                        </div>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                          <div className="rounded-2xl bg-slate-50 p-3.5">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <TimerReset className="h-4 w-4" />
                              Thời gian
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-900">{result.violationTime}</p>
                          </div>
                          <div className="rounded-2xl bg-slate-50 p-3.5">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <MapPin className="h-4 w-4" />
                              Địa điểm
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-900">{result.location}</p>
                          </div>
                          <div className="rounded-2xl bg-slate-50 p-3.5">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <ShieldAlert className="h-4 w-4" />
                              Lỗi vi phạm
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-900">{result.violation}</p>
                          </div>
                          <div className="rounded-2xl bg-slate-50 p-3.5">
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <Wallet className="h-4 w-4" />
                              Mức phạt
                            </div>
                            <p className="mt-2 text-sm font-semibold text-slate-900">{result.amount ?? "Chưa có thông tin"}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-[24px] border border-dashed border-slate-200 bg-white p-8 text-center shadow-soft">
                  <p className="font-heading text-xl font-bold text-slate-950">Không tìm thấy kết quả phù hợp</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Vui lòng kiểm tra lại biển số hoặc thử lại sau khi hệ thống cập nhật dữ liệu mới.
                  </p>
                </div>
              )
            ) : (
              <div className="grid gap-2 sm:grid-cols-3">
                {quickItems.map((item) => (
                  <div key={item} className="rounded-[20px] border border-white/80 bg-white/72 px-4 py-3 text-sm text-slate-700 shadow-soft">
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-5 lg:px-6">
        <div className="grid gap-3 md:grid-cols-3">
          {supportItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-5 lg:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Tin tức</p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Thông tin cần biết khi tra cứu và xử lý phạt nguội
            </h2>
          </div>
          <Link href="/tin-tuc" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
            Xem tất cả
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {newsPosts.map((post) => (
            <div key={post.slug} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-soft">
              <div className="relative h-48">
                <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-4 sm:p-5">
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  {post.category}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-slate-950">{post.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                  <span>{post.publishedAt}</span>
                  <span>{post.readingTime}</span>
                </div>
                <Link href={`/tin-tuc/${post.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
                  Xem chi tiết
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-5 lg:px-6">
        <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-5 text-white shadow-soft sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">Thông tin hỗ trợ</p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Bổ sung các trang cần thiết để người dùng tra cứu thuận tiện hơn
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Gồm hướng dẫn tra cứu, câu hỏi thường gặp, giới thiệu và thông tin liên hệ.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { href: "/gioi-thieu", label: "Giới thiệu" },
                { href: "/huong-dan", label: "Hướng dẫn tra cứu" },
                { href: "/cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" },
                { href: "/lien-he", label: "Liên hệ" }
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
