import React from "react";
import Image from "next/image";
import Link from "next/link";

type Card = {
  id: string;
  title: string;
  img?: string;
  href?: string;
};

const CARDS: Card[] = [
  { id: "1", title: "Cơ bản - Beginner", img: "/images/cap1.png", href: "/levels/basic" },
  { id: "2", title: "Trung cấp - Intermediate", img: "/images/cap2.png", href: "/levels/intermediate" },
  { id: "3", title: "Nâng cao - Advanced", img: "/images/cap3.png", href: "/levels/advanced" },
];

const Level_Study: React.FC = () => {
  return (
    <section aria-label="Các cấp học" className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4">Chọn cấp học</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {CARDS.map((c) => (
            <article key={c.id} className="bg-card text-card-foreground rounded-lg shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-40 bg-muted/30">
                {/* Image: fallback to a plain rectangle if image not found */}
                <Image
                  src={c.img ?? "/images/placeholder-400x240.png"}
                  alt={c.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-top object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-medium mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">Hệ thống bài học và bài tập phù hợp cho trình độ này.</p>
                <div className="pt-2">
                  <a
                    href={c.href}
                    className="inline-block w-full text-center bg-pink-700 hover:bg-pink-600 text-primary-foreground px-4 py-2 rounded-md font-semibold hover:opacity-95 transition"
                    aria-label={`Học ngay ${c.title}`}
                  >
                    Học ngay
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Level_Study;