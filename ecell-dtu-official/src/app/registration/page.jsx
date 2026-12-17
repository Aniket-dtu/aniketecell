"use client";
import React from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const page = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-12">
        <div className="summit-glass rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <Image
              src="/images/card.png"
              alt="E-Cell DTU Recruitment"
              width={1810}
              height={2715}
              className="w-auto max-h-[520px] rounded-2xl border border-[#BFE8F2]/20 object-contain shadow-[0_20px_50px_rgba(4,11,22,0.75)]"
            />
          </div>
          <div className="lg:col-span-6 text-center lg:text-left space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#BFE8F2]/25 bg-[#071426]/75 text-xs font-space font-semibold tracking-[0.18em] uppercase text-[#6DD6E8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
              Recruitment
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-space text-[#F4F8FB] tracking-tight leading-none">
              WELCOME <span className="text-gradient-gold">FRESHERS</span>
            </h1>
            <p className="text-base sm:text-xl text-[#DCE5EC]/85 font-inter">
              To India&apos;s Largest Entrepreneurship Society
            </p>
          </div>
        </div>

        <div className="summit-glass rounded-3xl p-3 sm:p-5 overflow-hidden">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSez_wgMDcMraYIqweb5yGLhGQUO5_89nD0AR8GtwlenO2NBYA/viewform?embedded=true"
            className="w-full h-[82vh] rounded-2xl bg-[#F4F8FB]"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            title="E-Cell DTU Recruitment Form"
          >
            Loading…
          </iframe>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default page;
