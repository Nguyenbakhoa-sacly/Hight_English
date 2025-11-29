"use client"

import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const GAME_TYPES = [
  {
    id: "click",
    title: "Ghép bằng click",
    desc: "Chọn các phần để ghép lại từ đúng.",
    href: "/compoundwords/words?type=click",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
        <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 22v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 12h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "input",
    title: "Nhập tay",
    desc: "Gõ toàn bộ từ vào ô nhập để nộp câu trả lời.",
    href: "/compoundwords/words?type=input",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
        <path d="M4 7h16M4 12h10M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "drag",
    title: "Kéo & thả",
    desc: "Kéo từng phần vào vị trí đúng để ghép từ.",
    href: "/compoundwords/words?type=drag",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
        <path d="M7 7h.01M17 7h.01M7 12h.01M17 12h.01M7 17h.01M17 17h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "timed",
    title: "Thử thách thời gian",
    desc: "Hoàn thành càng nhanh càng tốt.",
    href: "/compoundwords/words?type=timed",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
        <path d="M12 8v4l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function CompoundWordsIndexPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-linear-to-b from-neutral-50 to-neutral-100">
      <div className="w-full max-w-5xl">
        <Card>
          <div className="p-6">
            <div className="mb-6">
              <div className="mb-4">
                <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5" />
                    <path d="M12 19l-7-7 7-7" />
                  </svg>
                  <span>Quay về trang chủ</span>
                </Link>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-semibold">Trò chơi ghép từ</h1>
                  <p className="text-sm text-muted-foreground mt-1">Chọn kiểu chơi mà bạn muốn.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GAME_TYPES.map((t) => {
                const gradient = t.id === 'click' ? 'bg-linear-to-b from-emerald-50 to-sky-50' : t.id === 'input' ? 'bg-linear-to-b from-sky-50 to-indigo-50' : t.id === 'drag' ? 'bg-linear-to-b from-amber-50 to-yellow-50' : 'bg-linear-to-b from-pink-50 to-rose-50';
                return (
                  <article key={t.id} className={`${gradient} rounded-lg p-4 flex flex-col justify-between border border-border`}>
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/60 text-primary">{t.icon}</div>
                        <div>
                          <h3 className="font-semibold">{t.title}</h3>
                          <p className="text-sm text-muted-foreground">{t.desc}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Link href={t.href} className="block">
                        <Button className="w-full">Chơi</Button>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}