"use client"

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Game_Study from "../../../components/game_study";
import Image from "next/image";
import { ExerciseGroup } from "@/lib/exercise.types";
import { handleAPI } from "@/lib/handleAPI";
import { Skeleton } from "@/components/ui/skeleton";

const Page_Advanced: React.FC = () => {
  const [exercisesGroup, setExercisesGroup] = useState<ExerciseGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await handleAPI.get("/exercises/level/advanced");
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
      {/* Back + badge */}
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
          <div className="inline-block mt-1 px-3 py-1 rounded-full bg-linear-to-r from-rose-200 to-rose-300 text-rose-900 font-medium">Nâng cao</div>
        </div>
      </div>

      {/* Hero: pastel, tươi tắn nhưng nhẹ nhàng */}
      <section className="grid md:grid-cols-2 gap-6 mb-8 items-center bg-linear-to-b from-emerald-50 to-sky-50 text-neutral-900 p-8 rounded-2xl shadow-sm">
        <div>
          <h1 className="text-3xl font-bold mb-2">Lộ trình Nâng cao</h1>
          <p className="text-muted-foreground/90 mb-4">Thử thách với bài đọc dài, cấu trúc phức tạp và bài tập mô phỏng môi trường thực tế.</p>
          <div className="flex gap-3">
            <a href="#study" className="px-5 py-2 rounded-md bg-pink-600 text-white font-semibold">Bắt đầu học</a>
            <a href="#games" className="px-4 py-2 rounded-md border border-border text-sm text-muted-foreground">Thử chơi</a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-56 h-40 rounded-xl bg-linear-to-tr from-sky-200 to-emerald-200 shadow-sm flex items-center justify-center ">
            <Image
              src={"/images/advanced_img1.png"}
              alt={"Minh họa nâng cao"}
              width={220}
              height={120}
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Stats: cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-card/60 rounded-xl p-4 text-center backdrop-blur-sm">
          <div className="text-2xl font-semibold">600+</div>
          <div className="text-sm text-muted-foreground">Từ vựng</div>
        </div>
        <div className="bg-card/60 rounded-xl p-4 text-center backdrop-blur-sm">
          <div className="text-2xl font-semibold">120+</div>
          <div className="text-sm text-muted-foreground">Bài học</div>
        </div>
        <div className="bg-card/60 rounded-xl p-4 text-center backdrop-blur-sm">
          <div className="text-2xl font-semibold">30+</div>
          <div className="text-sm text-muted-foreground">Thử thách</div>
        </div>
      </section>

      {/* Exercises list for Advanced level */}
      <section id="study" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Bài tập - Level Nâng cao</h2>
        <div className={`grid grid-cols-1 gap-6 ${exercisesGroup?.length === 0 ? "" : "md:grid-cols-2"} `}>
          {
            isLoading ? (
              [...Array(4)].map((_, ex) => (
                <article key={ex} className="bg-card rounded-2xl p-5 flex flex-col justify-between shadow-md">
                  <div className="flex items-start gap-4">
                    <div className=" flex items-center justify-center">
                      <Skeleton className="h-14 w-14" />
                    </div>
                    <div className="flex-1">
                      <Skeleton className="h-4 w-[150px]" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="w-full bg-muted/10 rounded-full h-2 overflow-hidden">
                        <Skeleton className="h-4 w-full" />
                      </div>
                      <Skeleton className="h-4 w-10" />
                    </div>
                    <div>
                      <Skeleton className="h-4 w-10" />
                    </div>
                  </div>
                </article>
              ))) : (
              exercisesGroup.length === 0 ? (
                <main className="max-w-6xl mx-auto px-4 py-10">
                  <div className="bg-card rounded-lg p-6 text-center">
                    <h2 className="text-lg font-semibold mb-2">Chưa có bài tập nào</h2>
                    <p className="text-muted-foreground">
                      Level Advanced này hiện tại chưa có mục bài tập nào.
                    </p>
                  </div>
                </main>
              ) : (
                exercisesGroup.map((ex) => (
                  <article key={ex._id} className="bg-card rounded-2xl p-5 flex flex-col justify-between shadow-md">
                    <div className="flex items-start gap-4">
                      <div className=" flex items-center justify-center">
                        {/* <Image
                          src={ex.img ?? ""}
                          alt={ex.title}
                          width={58}
                          height={58}
                          className="object-top object-cover"
                        /> */}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{ex.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{ex.desc}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="w-full bg-muted/10 rounded-full h-2 overflow-hidden">
                          <div className="h-2 bg-yellow-400" style={{ width: `${Math.round(ex.progress * 100)}%` }} />
                        </div>
                        <div className="text-xs text-muted-foreground mt-2">{Math.round(ex.progress * 100)}% hoàn thành</div>
                      </div>
                      <div>
                        <a href={`/levels/advanced/exercise/${ex.category}`} className="px-4 py-2 rounded-md bg-linear-to-r from-white to-white/90 text-neutral-900 font-medium">Làm bài</a>
                      </div>
                    </div >
                  </article >
                ))
              )
            )
          }
        </div >
      </section >
      {/* Game cards */}
      < section id="games" className="mb-8" >
        <Game_Study />
      </ section>

      {/* CTA */}
      < section className="bg-card rounded-2xl p-8 text-center shadow-lg" >
        <h3 className="text-2xl font-bold mb-2">Sẵn sàng chinh phục mức Advanced?</h3>
        <p className="mb-4 text-muted-foreground">Đăng ký khóa chuyên sâu hoặc thử thách hàng tuần để đánh giá tiến bộ.</p>
        <a href="/signup" className="inline-block bg-linear-to-r from-pink-600 to-pink-500 px-6 py-3 text-white rounded-md font-semibold">Tham gia ngay</a>
      </ section>
    </main >
  );
};

export default Page_Advanced;