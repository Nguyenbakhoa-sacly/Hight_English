"use client"

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Game_Study from "../../../components/game_study";
import Image from "next/image";
import { handleAPI } from "@/lib/handleAPI";
import { Skeleton } from "@/components/ui/skeleton";
import { ExerciseGroup } from "@/lib/exercise.types";

const Page_Intermediate: React.FC = () => {

  const [exercisesGroup, setExercisesGroup] = useState<ExerciseGroup[]>([]);
  const [isLoading, setIsLoading] = useState(false)
  useEffect(() => {
    const fetchExercises = async () => {
      try {
        setIsLoading(true)
        const res = await handleAPI.get("/exercises/level/intermediate");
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
      {/* Back + title */}
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          <span>Quay về trang chủ</span>
        </Link>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Trình độ</div>
          <div className="inline-block mt-1 px-3 py-1 rounded-full bg-linear-to-r from-amber-200 to-amber-300 text-amber-900 font-medium">Trung cấp</div>
        </div>
      </div>

      {/* Hero: two-column with illustration box */}
      <section className="grid md:grid-cols-2 gap-6 mb-8 items-center bg-card p-6 rounded-2xl shadow-sm bg-linear-to-b from-emerald-50 to-sky-50">
        <div>
          <h1 className="text-3xl font-bold mb-2">Lộ trình Trung cấp</h1>
          <p className="text-muted-foreground mb-4">Mở rộng kiến thức: câu phức, thì quá khứ, nghe – nói nâng cao và bài tập bám sát thực tế.</p>
          <div className="flex gap-3">
            <a href="#study" className="px-5 py-2 rounded-md bg-pink-700 text-white font-semibold">Bắt đầu học</a>
            <a href="#games" className="px-4 py-2 rounded-md border border-border text-sm">Thử chơi</a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-56 h-40 rounded-xl bg-linear-to-tr from-sky-200 to-emerald-200 shadow-sm flex items-center justify-center">
            <Image
              src={"/images/book.png"}
              alt={""}
              width={200}
              height={100}
              className="object-top object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats: pill style */}
      <section className="flex gap-4 mb-8 flex-wrap">
        <div className="px-4 py-3 rounded-full shadow">300+ từ vựng</div>
        <div className="px-4 py-3 rounded-full bg-linear-to-r shadow">60+ bài học</div>
        <div className="px-4 py-3 rounded-full bg-linear-to-r shadow">20+ trò chơi</div>
      </section>

      {/* Exercises list: larger cards with icon */}
      <section id="study" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Bài tập - Level Trung cấp</h2>
        <div className="grid grid-cols-1 gap-4">
          {
            isLoading ? (
              [...Array(4)].map((_, ex) => (
                <article key={ex} className="bg-linear-to-r from-white/80 to-muted/5 border border-border rounded-2xl p-4 flex items-center gap-4">
                  <div className=" flex items-center justify-center">
                    <Skeleton className="h-16 w-16" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-4 w-60" />
                      <Skeleton className="h-4 w-10" />
                    </div>
                    <Skeleton className="h-4 w-10" />
                    <div className="mt-3">
                      <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                        <Skeleton className="h-4 w-10" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Skeleton className="h-4 w-10" />
                  </div>
                </article>
              ))
            )
              : (
                exercisesGroup.length === 0 ? (
                  <main className="max-w-6xl mx-auto px-4 py-10">
                    <div className="bg-card rounded-lg p-6 text-center">
                      <h2 className="text-lg font-semibold mb-2">Chưa có bài tập nào</h2>
                      <p className="text-muted-foreground">
                        Level intermediate này hiện tại chưa có mục bài tập nào.
                      </p>
                    </div>
                  </main>
                ) : (
                  exercisesGroup.map((ex) => (
                    <article key={ex._id} className="bg-linear-to-r from-white/80 to-muted/5 border border-border rounded-2xl p-4 flex items-center gap-4">
                      <div className=" flex items-center justify-center">
                        {/* <Image
                          src={ex.img ?? "/images/placeholder-400x240.png"}
                          alt={ex.title}
                          width={64}
                          height={64}
                          className="object-top object-cover"
                        /> */}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg">{ex.title}</h3>
                          <span className="text-xs text-muted-foreground">{Math.round(ex.progress * 100)}%</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{ex.desc}</p>
                        <div className="mt-3">
                          <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                            <div className="h-2 bg-yellow-400" style={{ width: `${Math.round(ex.progress * 100)}%` }} />
                          </div>
                        </div>
                      </div>
                      <div>
                        <a href={`/levels/intermediate/exercise/${ex.category}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-pink-600 font-medium shadow">Làm bài</a>
                      </div>
                    </article>
                  )))
              )
          }
        </div>
      </section>

      {/* Game cards */}
      <section id="games" className="mb-8">
        <Game_Study />
      </section>

      {/* CTA: emphasized */}
      <section className="bg-card shadow-sm rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-2 ">Muốn tiến lên Chuyên nghiệp?</h3>
        <p className="mb-4 opacity-90">Luyện tập hàng ngày và tham gia các bài kiểm tra để đánh giá trình độ.</p>
        <a href="/signup" className="inline-block bg-pink-700 px-6 py-3 text-primary-foreground rounded-md font-semibold">Đăng ký miễn phí</a>
      </section>
    </main>
  );
};

export default Page_Intermediate;