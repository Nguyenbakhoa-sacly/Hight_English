"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use"; // tiện cho confetti full screen

const exercises = [
  { id: 1, words: ["I", "coffee", "like"], answer: "I like coffee" },
  { id: 2, words: ["He", "is", "a", "teacher"], answer: "He is a teacher" },
  { id: 3, words: ["We", "go", "to", "school"], answer: "We go to school" },
];

const ConjunctionPage = () => {
  const [current, setCurrent] = useState(0);
  const [words, setWords] = useState(exercises[0].words);
  const [assembled, setAssembled] = useState<string[]>([]);
  const [isHover, setHover] = useState(false);
  const [showResultDialog, setShowResultDialog] = useState(false);
  const game = exercises[current];
  const progressPercent = Math.round((current / (exercises.length - 1)) * 100);
  const { width, height } = useWindowSize();

  const resetWords = () => {
    setWords(game.words);
    setAssembled([]);
  };

  const nextExercise = () => {
    if (current + 1 < exercises.length) {
      setCurrent(current + 1);
      setWords(exercises[current + 1].words);
      setAssembled([]);
      return;
    } else {
      // Kết thúc bài tập, có thể hiển thị dialog tổng kết
      setShowResultDialog(true);
    }
  };

  const onDragStart = (e: any, word: string, from: string) => {
    e.dataTransfer.setData("word", word);
    e.dataTransfer.setData("from", from);
  };

  const drop = (e: any, area: "words" | "assembled") => {
    const word = e.dataTransfer.getData("word");
    const from = e.dataTransfer.getData("from");
    setHover(false);

    if (from === area) return;

    if (from === "words") {
      setWords(words.filter((w) => w !== word));
      setAssembled([...assembled, word]);
    } else {
      setAssembled(assembled.filter((w) => w !== word));
      setWords([...words, word]);
    }
  };

  const checkCorrect = assembled.join(" ") === game.answer;

  return (
    <>
      {showResultDialog && current === exercises.length - 1 && (
        <Confetti width={width} height={height} />
      )}
      <main className="min-h-screen flex justify-center p-6 bg-linear-to-b from-blue-50 to-white">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 mt-4">
            <Link href="/compoundwords" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
              <span>Quay về trang trò chơi</span>
            </Link>

            <div className="text-sm text-pink-600">
              Level {current + 1}/{exercises.length}
            </div>
          </div>

          {/* Card Wrapper */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Tạo thành một câu đúng
            </h2>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-3 bg-blue-500 rounded-full transition-all duration-500"
              />
            </div>

            {/* Words pool */}
            <div
              onDrop={(e) => drop(e, "words")}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-wrap gap-3 p-4 rounded-md border bg-gray-100 min-h-20"
            >
              {words.map((word) => (
                <div
                  key={word}
                  draggable
                  onDragStart={(e) => onDragStart(e, word, "words")}
                  className="px-4 py-2 rounded-md bg-white shadow cursor-grab hover:scale-105 transition"
                >
                  {word}
                </div>
              ))}
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setHover(true);
              }}
              onDragLeave={() => setHover(false)}
              onDrop={(e) => drop(e, "assembled")}
              className={`mt-8 p-5 min-h-[90px] border-2 border-dashed rounded-md flex gap-3 items-center transition
              ${isHover ? "border-blue-500 bg-blue-50" : "border-gray-300"}
            `}
            >
              {assembled.length === 0 ? (
                <span className="text-gray-400">
                  Drop words here...
                </span>
              ) : (
                assembled.map((word) => (
                  <div
                    key={word}
                    draggable
                    onDragStart={(e) => onDragStart(e, word, "assembled")}
                    className="px-4 py-2 rounded-md bg-pink-300 cursor-grab shadow hover:scale-105 transition"
                  >
                    {word}
                  </div>
                ))
              )}
            </div>

            {/* Feedback */}
            {assembled.length > 0 && (
              <p
                className={`mt-4 font-bold text-center ${checkCorrect ? "text-green-600" : "text-red-500"
                  }`}
              >
                {checkCorrect ? "Correct! 🎉" : "Try again"}
              </p>
            )}

            {/* Button */}
            <div className="flex justify-between mt-8">
              <button
                className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 transition"
                onClick={resetWords}
              >
                Reset
              </button>

              <button
                disabled={!checkCorrect}
                onClick={nextExercise}
                className="px-4 py-2 rounded-md transition 
                text-white bg-pink-700 hover:bg-pink-600 disabled:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* Result Dialog */}
      {showResultDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center shadow-lg">
            <h3 className="text-xl font-semibold mb-4">🎉 Chúc mừng!</h3>
            <p className="mb-6">Bạn đã hoàn thành bài tập. Số câu đúng: {current + 1}/{exercises.length}</p>
            <Link href="/compoundwords" className="inline-block px-4 py-2 bg-pink-700 text-white rounded-md hover:bg-pink-600">
              Quay về trang trò chơi
            </Link>
          </div>
        </div>
      )}
    </>
  )
}

export default ConjunctionPage