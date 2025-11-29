
"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
type GameCard = {
  id: string;
  title: string;
  desc: string;
  icon?: string;
  href?: string;
};

const GAMES: GameCard[] = [
  { id: "g1", title: "Ghép từ", desc: "Kéo thả từ đúng với hình", href: "/compoundwords", icon: "/images/puzzle.png" },
  { id: "g2", title: "Điền từ vào chỗ trống", desc: "Có câu thiếu từ vựng", href: "", icon: "/images/fill.png" },
  { id: "g3", title: "Nghe chọn đúng", desc: "Nghe âm thanh chọn từ", href: "", icon: "/images/speaker.png" },
];

const Game_Study: React.FC = () => {
  const router = useRouter();
  return (
    <section aria-label="Vui học cùng trò chơi" className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4">Vui học cùng trò chơi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {GAMES.map((g) => (
            <article
              onClick={() => { router.push(`${g.href}`); }}
              key={g.id}
              className="flex flex-col items-center text-center border-2 border-pink-100 rounded-xl p-6 bg-card cursor-pointer">
              <div className="w-20 h-20 flex items-center justify-center rounded-lg bg-blue-50 mb-4">
                {g.icon ? (
                  <Image src={g.icon} alt={g.title} width={56} height={56} className="object-contain" />
                ) : (
                  <div className="w-12 h-12 bg-blue-100 rounded" />
                )}
              </div>

              <h3 className="font-semibold text-lg mb-1">{g.title}</h3>
              <p className="text-sm text-muted-foreground">{g.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Game_Study;