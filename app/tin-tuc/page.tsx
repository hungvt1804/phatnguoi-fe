import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { newsPosts } from "@/lib/data";

export default function NewsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-5 lg:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">Tin tức</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Tin tức và hướng dẫn về phạt nguội
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Cập nhật thông tin cần biết khi tra cứu, xử lý vi phạm và theo dõi phạt nguội.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {newsPosts.map((post) => (
          <div key={post.slug} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-soft">
            <div className="relative h-48">
              <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
            <div className="p-4 sm:p-5">
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
                {post.category}
              </span>
              <h2 className="mt-3 font-heading text-xl font-bold tracking-tight text-slate-950">{post.title}</h2>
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
  );
}
