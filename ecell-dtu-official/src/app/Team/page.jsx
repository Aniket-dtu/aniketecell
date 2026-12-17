"use client";
import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Council from "./Council";
import Tech from "./Tech";
import AnotherComponent from "./Past";
import Image from "next/image";
import Profile from "../../../public/images/team.png";

export default function Index() {
  const [activeButton, setActiveButton] = useState("council");

  const handleButtonClick = (button) => {
    setActiveButton(button);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Team Hero Banner */}
      <div className="w-full h-[64vh] min-h-[420px] md:h-[74vh] overflow-hidden relative flex items-center justify-center pt-20 border-b border-[#BFE8F2]/15">
        <div className="absolute inset-0 z-0">
          <Image
            src={Profile}
            alt="E-Cell DTU Team"
            fill
            priority
            className="object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7, 20, 38, 0.78) 0%, rgba(11, 29, 53, 0.58) 50%, #071426 100%)",
            }}
          />
        </div>

        <div className="relative z-10 text-center px-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#BFE8F2]/25 bg-[#071426]/75 backdrop-blur-md text-xs font-space font-semibold tracking-[0.2em] uppercase text-[#6DD6E8] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
            Leadership &amp; Stewards
          </span>
          <h1 className="text-[#F4F8FB] font-space text-5xl sm:text-7xl md:text-8xl tracking-tight font-bold uppercase drop-shadow-[0_8px_30px_rgba(4,11,22,0.85)]">
            OUR TEAM
          </h1>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="relative z-10 py-10 flex justify-center items-center px-4">
        <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#0B1D35]/85 backdrop-blur-xl border border-[#BFE8F2]/18 shadow-[0_10px_30px_rgba(4,11,22,0.6)]">
          <button
            className={`px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base uppercase font-space font-bold tracking-wider transition-all ${
              activeButton === "council"
                ? "bg-[#F4BD43] text-[#080B10] shadow-[0_6px_20px_rgba(244,189,67,0.35)]"
                : "text-[#DCE5EC] hover:text-[#F4F8FB] hover:bg-[#153B67]/50"
            }`}
            onClick={() => handleButtonClick("council")}
          >
            Council
          </button>
          <button
            className={`px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base uppercase font-space font-bold tracking-wider transition-all ${
              activeButton === "another"
                ? "bg-[#F4BD43] text-[#080B10] shadow-[0_6px_20px_rgba(244,189,67,0.35)]"
                : "text-[#DCE5EC] hover:text-[#F4F8FB] hover:bg-[#153B67]/50"
            }`}
            onClick={() => handleButtonClick("another")}
          >
            Past Members
          </button>
        </div>
      </div>

      {/* Member Grids */}
      <main className="flex-1 pb-24">
        {activeButton === "council" && <Council />}
        {activeButton === "tech" && <Tech />}
        {activeButton === "another" && <AnotherComponent />}
      </main>

      <Footer />
    </div>
  );
}
