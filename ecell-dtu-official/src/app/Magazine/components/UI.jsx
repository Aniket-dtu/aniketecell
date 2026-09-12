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
    audio.play();
  }, [page]);

  // Common drag start function for mouse and touch
  const handleDragStart = (e) => {
    setIsDragging(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX; // Use clientX for touch and mouse
    setStartX(clientX - e.currentTarget.offsetLeft);
    setScrollLeft(e.currentTarget.scrollLeft);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;

    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX; // Use clientX for touch and mouse
    const x = clientX - e.currentTarget.offsetLeft;
    const walk = (x - startX) * 2; // Adjust scroll speed here
    e.currentTarget.scrollLeft = scrollLeft - walk;
  };

  return (
    <>
      <main className="pointer-events-none select-none z-10 fixed inset-0 flex justify-between flex-col">
        <div className="pointer-events-auto mt-10 ml-10">
          {/* <img className="w-20" src="/images/wawasensei-white.png" /> */}
        </div>

        <div className="w-full overflow-hidden pointer-events-auto flex justify-center flex-col">
          <div
            className="flex items-center gap-4 p-10 overflow-hidden mt-6"
            onMouseDown={handleDragStart}
            onMouseLeave={handleDragEnd}
            onMouseUp={handleDragEnd}
            onMouseMove={handleDragMove}
            onTouchStart={handleDragStart} // Touch start event
            onTouchEnd={handleDragEnd} // Touch end event
            onTouchMove={handleDragMove} // Touch move event
          >
            {[...pages].map((_, index) => (
              <button
                key={index}
                className={`border-transparent hover:border-white transition-all duration-300 px-4 py-3 rounded-full text-lg uppercase shrink-0 border ${
                  index === page ? "bg-white/90 text-black" : "bg-black/30 text-white"
                }`}
                onClick={() => setPage(index)}
              >
                {index === 0 ? "Cover" : `Page ${index}`}
              </button>
            ))}
            <button
              className={`border-transparent hover:border-white transition-all duration-300 px-4 py-3 rounded-full text-lg uppercase shrink-0 border ${
                page === pages.length ? "bg-white/90 text-black" : "bg-black/30 text-white"
              }`}
              onClick={() => setPage(pages.length)}
            >
              Back Cover
            </button>
          </div>
          <a href="/ECELL_WEB_MAG.pdf" className="text-white block text-center underline -mt-4 mb-6 text-xl">Complete View</a>
        </div>
      </main>
    </>
  );
};
