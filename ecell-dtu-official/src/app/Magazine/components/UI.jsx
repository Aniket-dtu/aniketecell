import { atom, useAtom } from "jotai";
import { useEffect, useState } from "react";

const pictures = [
  "1","2","3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14",
  "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25",
  "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36",
  "37", "38", "39", "40", "41", "42"
];

export const pageAtom = atom(0);
export const pages = [
  { front: "book-cover", back: pictures[0] },
];

for (let i = 1; i < pictures.length - 1; i += 2) {
  pages.push({
    front: pictures[i % pictures.length],
    back: pictures[(i + 1) % pictures.length],
  });
}

pages.push({
  front: pictures[pictures.length - 1],
  back: "book-back",
});

export const UI = () => {
  const [page, setPage] = useAtom(pageAtom);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const audio = new Audio("/audios/page-flip-01a.mp3");
    audio.play().catch(() => {});
  }, [page]);

  const handleDragStart = (e) => {
    setIsDragging(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setStartX(clientX - e.currentTarget.offsetLeft);
    setScrollLeft(e.currentTarget.scrollLeft);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - e.currentTarget.offsetLeft;
    const walk = (x - startX) * 2;
    e.currentTarget.scrollLeft = scrollLeft - walk;
  };

  return (
    <main className="pointer-events-none select-none z-10 fixed inset-0 flex justify-between flex-col">
      <div className="pointer-events-auto mt-10 ml-10" />

      <div className="w-full overflow-hidden pointer-events-auto flex justify-center flex-col">
        <div
          className="flex items-center gap-3 p-6 sm:p-10 overflow-x-auto scrollbar-hide mt-6"
          onMouseDown={handleDragStart}
          onMouseLeave={handleDragEnd}
          onMouseUp={handleDragEnd}
          onMouseMove={handleDragMove}
          onTouchStart={handleDragStart}
          onTouchEnd={handleDragEnd}
          onTouchMove={handleDragMove}
        >
          {[...pages].map((_, index) => (
            <button
              key={index}
              className={`transition-all duration-300 px-4 py-2.5 rounded-full text-sm font-space font-semibold uppercase shrink-0 border ${
                index === page
                  ? "bg-[#F4BD43] text-[#080B10] border-[#F4BD43] shadow-[0_6px_20px_rgba(244,189,67,0.35)]"
                  : "bg-[#0B1D35]/75 text-[#F4F8FB] border-[#BFE8F2]/20 hover:border-[#6DD6E8]"
              }`}
              onClick={() => setPage(index)}
            >
              {index === 0 ? "Cover" : `Page ${index}`}
            </button>
          ))}
          <button
            className={`transition-all duration-300 px-4 py-2.5 rounded-full text-sm font-space font-semibold uppercase shrink-0 border ${
              page === pages.length
                ? "bg-[#F4BD43] text-[#080B10] border-[#F4BD43] shadow-[0_6px_20px_rgba(244,189,67,0.35)]"
                : "bg-[#0B1D35]/75 text-[#F4F8FB] border-[#BFE8F2]/20 hover:border-[#6DD6E8]"
            }`}
            onClick={() => setPage(pages.length)}
          >
            Back Cover
          </button>
        </div>
        <a
          href="/ECELL_WEB_MAG.pdf"
          className="text-[#BFE8F2] hover:text-[#F4BD43] font-space font-semibold block text-center underline underline-offset-4 -mt-2 mb-6 text-base transition-colors"
        >
          Complete View
        </a>
      </div>
    </main>
  );
};
