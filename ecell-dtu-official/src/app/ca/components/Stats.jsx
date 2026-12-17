import { stats } from "../constants";
import styles from "../style";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const counters = useRef([]);
  useEffect(() => {
    counters.current.forEach((counter, index) => {
      if (!counter) return;
      const statValue = parseInt(stats[index].value, 10) || 0;
      gsap.fromTo(
        counter,
        { innerText: 0 },
        {
          innerText: statValue,
          duration: 1.8,
          ease: "power3.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  return (
    <section className={`${styles.flexCenter} flex-row flex-wrap gap-6 sm:mb-20 mb-10 py-6`}>
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          className="flex-1 min-w-[200px] summit-glass rounded-2xl px-6 py-5 flex justify-center items-center flex-row"
        >
          <span className="font-space font-bold xs:text-[40px] text-[30px] text-[#F4BD43]">
            <span ref={(el) => (counters.current[index] = el)}>0</span>+
          </span>
          <p className="font-space font-medium xs:text-[18px] text-[15px] text-gradient-summit uppercase ml-3">
            {stat.title}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Stats;
