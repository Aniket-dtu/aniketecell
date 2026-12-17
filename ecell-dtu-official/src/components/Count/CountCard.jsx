import React from "react";
import CountUp from "react-countup";
import Image from "next/image";

const CountCard = (props) => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 px-5 py-8 rounded-2xl bg-[#0B1D35]/60 backdrop-blur-md border border-[#BFE8F2]/12 hover:border-[#6DD6E8]/35 transition-all duration-300 group">
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#153B67]/60 border border-[#BFE8F2]/20 flex items-center justify-center p-4 group-hover:scale-105 group-hover:border-[#F4BD43]/50 transition-all duration-300 shadow-[0_10px_30px_rgba(7,20,38,0.5)]">
        <Image
          width={96}
          height={96}
          src={props.countCard.image}
          alt={props.countCard.title}
          className="w-full h-full object-contain"
        />
      </div>
      <CountUp
        end={props.countCard.count}
        suffix="+"
        className="text-3xl sm:text-4xl font-bold font-space text-[#F4BD43] tracking-tight"
        duration={2}
        enableScrollSpy={true}
        scrollSpyDelay={10}
      />
      <h3 className="text-base sm:text-lg font-semibold text-[#F4F8FB] font-space tracking-wide uppercase">
        {props.countCard.title}
      </h3>
    </div>
  );
};

export default CountCard;
