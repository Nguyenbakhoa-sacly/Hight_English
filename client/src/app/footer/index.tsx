"use client"

import React from "react";
import Link from "next/link";

import { useRouter } from "next/navigation";
const LINKS_A = [
  { label: "Giới thiệu", href: "/about" },
  { label: "Tính năng", href: "/features" },
  { label: "Bảng giá", href: "/pricing" },
];

const LINKS_B = [
  { label: "Trợ giúp", href: "/help" },
  { label: "Chính sách", href: "/policy" },
  { label: "Điều khoản", href: "/terms" },
];

const Footer: React.FC = () => {
  const router = useRouter();
  return (
    <footer className="w-full bg-transparent py-10">
      <div className=" px-6">
        <div className="bg-card text-card-foreground rounded-2xl shadow-sm p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Column 1: logo + desc */}
          <div>
            <p className="font-bold text-lg text-pink-700 ">Hight English</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Hight English — nền tảng học tiếng Anh trực tuyến với bài học, trò chơi và bài tập tương tác.
            </p>
          </div>

          {/* Column 2: links */}
          <div className="flex gap-8">
            <div>
              <h4 className="font-semibold mb-3">Sản phẩm</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {LINKS_A.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Hỗ trợ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {LINKS_B.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: newsletter / contact */}
          <div>
            <h4 className="font-semibold mb-3">Nhận thông tin</h4>
            <p className="text-sm text-muted-foreground mb-3">Đăng ký để nhận bài học và mẹo miễn phí.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email của bạn" className="flex-1 px-3 py-2 rounded-md border border-border bg-transparent text-sm" />
              <button
                onClick={() => { router.push("/login"); }}
                className="px-4 py-2 rounded-md text-primary-foreground hover:bg-pink-600 bg-pink-700 text-sm font-semibold">Đăng ký</button>
            </form>

            <div className="mt-4 flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">F</a>
              <a href="#" className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">Y</a>
              <a href="#" className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">I</a>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Hight English — All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;