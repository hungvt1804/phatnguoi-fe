import type { Metadata } from "next";
import Link from "next/link";
import { Be_Vietnam_Pro, Space_Grotesk } from "next/font/google";
import { Menu, ShieldCheck } from "lucide-react";

import "./globals.css";
import { cn } from "@/lib/utils";

const fontSans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"]
});

const fontHeading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "700"]
});

export const metadata: Metadata = {
  title: "Phạt Nguội | Tra cứu phạt nguội toàn quốc",
  description:
    "Tra cứu phạt nguội ô tô, xe máy và xe đạp điện. Xem nhanh thông tin vi phạm, địa điểm, thời gian và trạng thái xử lý."
};

const navItems = [
  { href: "/", label: "Tra cứu" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/huong-dan", label: "Hướng dẫn" },
  { href: "/cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" },
  { href: "/lien-he", label: "Liên hệ" }
];

const footerLinks = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/huong-dan", label: "Hướng dẫn tra cứu" },
  { href: "/chinh-sach-bao-mat", label: "Chính sách bảo mật" },
  { href: "/lien-he", label: "Liên hệ" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={cn(
          fontSans.variable,
          fontHeading.variable,
          "font-sans text-foreground"
        )}
      >
        <div className="relative flex min-h-screen flex-col">
          <header className="sticky top-0 z-40 border-b border-white/70 bg-white/92 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5 lg:px-6">
              <Link className="flex items-center gap-3" href="/">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-base font-bold tracking-tight text-slate-950 sm:text-lg">
                    Phạt Nguội
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    Tra cứu nhanh
                  </p>
                </div>
              </Link>

              <nav className="hidden items-center gap-5 md:flex">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <details className="group relative md:hidden">
                <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900">
                  <Menu className="h-5 w-5" />
                </summary>
                <div className="absolute right-0 top-12 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
                  <nav className="grid gap-1">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </details>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-slate-200/80 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-5 lg:px-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-heading text-base font-bold text-slate-950 sm:text-lg">
                  Phạt Nguội
                </p>
                <p className="mt-1 max-w-md text-sm leading-6 text-slate-600">
                  Website tra cứu phạt nguội với giao diện gọn, dễ xem và thuận tiện để kết nối dữ liệu sau.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-slate-600">
                {footerLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="hover:text-slate-950">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
