import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { newsPosts } from "@/lib/data";

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
  const post = newsPosts.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-6">
      <Link href="/tin-tuc" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
        <ArrowLeft className="h-4 w-4" />
        Quay lại tin tức
      </Link>

      <div className="mt-5">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
          {post.category}
        </span>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
          <span>{post.publishedAt}</span>
          <span>{post.readingTime}</span>
        </div>
      </div>

      <div className="relative mt-6 h-[240px] overflow-hidden rounded-[24px] sm:h-[360px]">
        <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="100vw" />
      </div>

      <div className="mt-6 rounded-[24px] border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="space-y-5 text-[15px] leading-8 text-slate-700 sm:text-base">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
