"use client"

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Game_Study from "../../../components/game_study";
import { handleAPI } from "@/lib/handleAPI";
import { Skeleton } from "@/components/ui/skeleton";
import { ExerciseGroup } from "@/lib/exercise.types";

const Page_Basic: React.FC = () => {
  const [exercisesGroup, setExercisesGroup] = useState<ExerciseGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await handleAPI.get("/exercises/level/basic");
        // console.log("Bài tập tải về:", res.data.data);
        setExercisesGroup(res?.data?.data);
      } catch (error: any) {
        console.error("Lỗi khi tải bài tập:", error);
      } finally {
        setIsLoading(false)
      }
    }
    fetchExercises();
  }, [])

  console.log("exercisesGroup::::", exercisesGroup)

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Back to home */}
      <div className="mb-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          <span>Quay về trang chủ</span>
        </Link>
      </div>
      {/* Hero */}
      <section className="bg-card rounded-2xl p-8 mb-8 shadow-sm bg-linear-to-b from-emerald-50 to-sky-50">
        <div className="md:flex md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Lộ trình Cơ bản</h1>
            <p className="text-muted-foreground">Bắt đầu với những từ vựng và ngữ pháp nền tảng, kèm trò chơi tương tác giúp ghi nhớ nhanh.</p>
          </div>

          <div className="mt-4 md:mt-0 flex gap-3">
            <a href="#study" className="px-4 py-2 rounded-md bg-pink-700 text-primary-foreground font-semibold">Bắt đầu học</a>
            <a href="#games" className="px-4 py-2 rounded-md border border-border text-sm">Thử chơi</a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-card rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold">120+</div>
          <div className="text-sm text-muted-foreground">Từ vựng</div>
        </div>
        <div className="bg-card rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold">30+</div>
          <div className="text-sm text-muted-foreground">Bài học</div>
        </div>
        <div className="bg-card rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold">10+</div>
          <div className="text-sm text-muted-foreground">Trò chơi</div>
        </div>
      </section>

      {/* Exercises list for Basic level */}
      <section id="study" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Bài tập - Level Cơ bản</h2>
        <div className={`grid grid-cols-1 gap-6 ${exercisesGroup.length === 0 ? "" : "sm:grid-cols-2 md:grid-cols-3"}`}>
          {
            isLoading ? (
              [...Array(6)].map((_, ex) => (
                <article key={ex} className="bg-card rounded-lg p-4 flex flex-col">
                  <div className="flex-1">
                    <Skeleton className="h-4 w-[150px]" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                      <Skeleton className="h-4 w-full" />
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <Skeleton className="h-4 w-10" />
                      <Skeleton className="h-4 w-10" />
                    </div>
                  </div>
                </article>
              ))
            ) : (
              exercisesGroup.length === 0 ? (
                <main className="max-w-6xl mx-auto px-4 py-10">
                  <div className="bg-card rounded-lg p-6 text-center">
                    <h2 className="text-lg font-semibold mb-2">Chưa có bài tập nào</h2>
                    <p className="text-muted-foreground">
                      Level basic này hiện tại chưa có mục bài tập nào.
                    </p>
                  </div>
                </main>
              ) : (
                exercisesGroup.map((ex) => (
                  <article key={ex._id} className="bg-card rounded-lg p-4 flex flex-col">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{ex.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2">{ex.desc}</p>
                    </div>
                    <div className="mt-4">
                      <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                        <div className="h-2 bg-yellow-400 " style={{ width: `${Math.round(ex.progress * 100)}%` }} />
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-muted-foreground">{Math.round(ex.progress * 100)}% hoàn thành</span>
                        <a href={`/levels/basic/exercise/${ex.category}`} className="px-3 py-1.5 bg-pink-700 text-primary-foreground rounded-md text-sm font-medium">Làm bài</a>
                      </div>
                    </div>
                  </article>
                ))
              )
            )
          }
        </div>
      </section>

      {/* Game cards */}
      <section id="games" className="mb-8">
        <Game_Study />
      </section>

      {/* CTA */}
      <section className="bg-card shadow-sm rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-2 ">Sẵn sàng nâng trình?</h3>
        <p className="mb-4  text-muted-foreground">Tham gia ngay để luyện tập hàng ngày và theo dõi tiến độ.</p>
        <a href="/signup" className="inline-block bg-pink-700 px-6 py-3 text-primary-foreground rounded-md font-semibold">Đăng ký miễn phí</a>
      </section>
    </main >
  );
};

export default Page_Basic;