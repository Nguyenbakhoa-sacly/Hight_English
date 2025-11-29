"use client"

import { Skeleton } from "@/components/ui/skeleton";
import { handleAPI } from "@/lib/handleAPI";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ExerciseGroup } from "@/lib/exercise.types";

export default function ExerciseIntermediate() {
  const params = useParams();
  const category = params?.category as string | undefined;
  const router = useRouter();

  const [groupIndex, setGroupIndex] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selections, setSelections] = useState<Record<string, number | null>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [isFinishing, setIsFinishing] = useState(false);
  const [exercises, setExercises] = useState<ExerciseGroup[]>([]);
  useEffect(() => {
    const fetchExercises = async () => {
      try {
        setIsLoading(true);
        const res = await handleAPI.get("/exercises/level/intermediate");
        // console.log("Bài tập tải về:", res.data.data);
        setExercises(res?.data?.data);
      } catch (error: any) {
        console.error("Lỗi khi tải bài tập:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchExercises();
  }, [])

  useEffect(() => {
    setGroupIndex(0);
    setQIndex(0);
    setSelections({});
    setSubmittedMap({});
    setTextAnswers({});
  }, [category]);

  // filter groups by level 'intermediate' and the category param
  const groups = useMemo(() => exercises.filter((g) => g.level === 'intermediate' && g.category === (category as any)), [exercises, category]);

  const group = groups[groupIndex];

  if (!group?.questions || group.questions.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-card rounded-lg p-6 shadow-lg text-center">
          {
            isLoading ? (
              <article className="bg-card rounded-2xl p-6 shadow-sm">
                <header className="mb-4">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-10" />
                    <Skeleton className="h-4 w-10" />
                  </div>
                  <div className="mt-3">
                    <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                      <Skeleton className="h-6 w-full" />
                    </div>
                  </div>
                </header>

                <section>
                  <Skeleton className="h-4 w-10" />
                  <div className="grid gap-2">
                    {
                      [...Array(4)].map((_, i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))
                    }
                  </div>
                  <Skeleton className="h-4 w-10" />
                </section>
                <footer className="mt-6 flex gap-3 justify-between">
                  <div className="flex gap-2">
                    <Skeleton className="h-4 w-10" />
                  </div>
                  <div className="flex gap-2">
                    <Skeleton className="h-4 w-10 " />
                    <Skeleton className="h-4 w-10" />
                  </div>
                </footer>
                <Skeleton className="h-4 w-10" />
              </article>
            ) : (
              <>
                <h2 className="text-lg font-semibold mb-2">Chưa có bài tập nào</h2>
                <p className="text-muted-foreground">
                  Mục bài tập này hiện tại chưa có câu hỏi nào.
                </p>

                <Link
                  href="/levels/intermediate"
                  className="mt-4 inline-block text-sm text-primary hover:underline"
                >
                  Quay về Level trung cấp
                </Link>
              </>
            )
          }
        </div>
      </main>
    );
  }

  const question = group.questions[qIndex];
  const selected = selections[question.id_q] ?? null;
  const submitted = submittedMap[question.id_q] ?? false;

  const total = group.questions.length;
  const progressPercent = Math.round(((qIndex + 1) / total) * 100);

  const onSelect = (i: number) => {
    if (submitted) return;
    setSelections((s) => ({ ...s, [question.id_q]: i }));
  };

  const onSubmit = () => {
    if (selected === null && !question.prompt) return;
    setSubmittedMap((s) => ({ ...s, [question.id_q]: true }));
  };

  const goPrev = () => setQIndex((i) => Math.max(0, i - 1));
  const goNext = () => setQIndex((i) => Math.min(total - 1, i + 1));

  const allSubmitted = group.questions.every((q) => submittedMap[q.id_q]);
  const correctCount = group.questions.reduce((acc, q) => acc + ((selections[q.id_q] === q.answerIndex) ? 1 : 0), 0);

  const handleFinish = () => {
    if (!allSubmitted) {
      toast.warning("Bạn chưa hoàn thành tất cả câu hỏi.");
      return;
    }
    if (isFinishing) return;
    setIsFinishing(true);
    toast.success("Bạn chưa hoàn thành tất cả câu hỏi.");
    setTimeout(() => {
      router.push('/levels/intermediate');
    }, 2000);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-4">
        <Link href="/levels/intermediate" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          <span>Quay về Level Trung cấp</span>
        </Link>
      </div>

      <article className="bg-card rounded-2xl p-6 shadow-sm">
        <header className="mb-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">{group.title}</h1>
            <div className="text-sm text-muted-foreground">Câu {qIndex + 1} / {total}</div>
          </div>

          <div className="mt-3">
            <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
              <div className="h-2 bg-yellow-400" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </header>

        <section>
          {/* question-level passage (reading) */}
          {question.passage && (
            <div className="mb-4 p-4 bg-muted/5 rounded text-sm leading-relaxed">{question.passage}</div>
          )}

          {/* question-level prompt (writing) */}
          {question.prompt && (
            <div className="mb-4">
              <div className="font-medium mb-2">Hướng dẫn viết:</div>
              <div className="p-4 bg-muted/5 rounded text-sm">{question.prompt}</div>
            </div>
          )}

          <p className="text-lg font-medium mb-4">{question.text}</p>

          <div className="grid gap-3">
            {question.choices.map((c, i) => {
              const selClass = selected === i ? "ring-2 ring-primary/50" : "hover:bg-muted/10";
              const correctClass = submitted && i === question.answerIndex ? "bg-green-50 border-green-300" : "";
              const wrongClass = submitted && selected === i && i !== question.answerIndex ? "bg-red-50 border-red-300" : "";

              return (
                <button
                  key={i}
                  onClick={() => onSelect(i)}
                  className={`text-left w-full rounded-lg p-3 border border-border flex items-center gap-3 ${selClass} ${correctClass} ${wrongClass}`}
                  aria-pressed={selected === i}
                  disabled={submitted}
                >
                  <span className="w-5 h-5 flex items-center justify-center rounded-full bg-muted text-xs">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1">{c}</span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="mt-4">
              {selected === question.answerIndex ? (
                <div className="text-sm text-green-700">Chính xác! {question.hint && <span className="ml-2">{question.hint}</span>}</div>
              ) : (
                <div className="text-sm text-red-700">Sai rồi. Đáp án đúng là "{question.choices[question.answerIndex]}". {question.hint && <span className="ml-2">{question.hint}</span>}</div>
              )}
            </div>
          )}

          {/* If this is a writing task, show a textarea for user input */}
          {question.prompt && (
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Bài làm của bạn</label>
              <textarea
                value={textAnswers[question.id_q] ?? ""}
                onChange={(e) => setTextAnswers((s) => ({ ...s, [question.id_q]: e.target.value }))}
                className="w-full min-h-[120px] p-3 border border-border rounded-md bg-transparent text-sm"
                placeholder="Viết câu trả lời của bạn tại đây..."
                disabled={submitted}
              />
            </div>
          )}
        </section>
        <footer className="mt-6 flex gap-3 justify-between">
          <div className="flex gap-2">
            <button onClick={goPrev} disabled={qIndex === 0} className="px-3 py-2 rounded-md border border-border text-sm disabled:opacity-50">Câu trước</button>
          </div>

          <div className="flex gap-2">
            {!submitted ? (
              <button onClick={onSubmit} className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-semibold">Nộp</button>
            ) : (
              <button onClick={() => setSubmittedMap((s) => ({ ...s, [question.id_q]: false }))} className="px-4 py-2 rounded-md border border-border text-sm">Làm lại</button>
            )}

            {qIndex < total - 1 ? (
              <button
                onClick={() => { if (submitted) goNext(); }}
                disabled={!submitted}
                className="px-4 py-2 rounded-md bg-card text-card-foreground border border-border text-sm disabled:opacity-60"
              >
                Tiếp theo
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={isFinishing}
                className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-semibold disabled:opacity-60"
              >
                {isFinishing ? 'Đang chuyển...' : 'Hoàn thành'}
              </button>
            )}
          </div>
        </footer>

        {allSubmitted && (
          <div className="mt-6 bg-muted/10 p-4 rounded">
            <h4 className="font-semibold">Tóm tắt kết quả</h4>
            <p className="text-sm text-muted-foreground mt-2">Bạn đã hoàn thành {total} câu.</p>
            <div className="mt-2 text-sm">Đúng: {correctCount} / {total}</div>
          </div>
        )}
      </article>
    </main>
  );
}