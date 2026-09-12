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
      const statValue = stats[index].value; // Assuming your `stats` has a `value` field
      gsap.fromTo(
        counter,
        { innerText: 0 },
        {
          innerText: statValue,
          duration: 2,
          ease: "power3.out",
          snap: { innerText: 1 }, // Rounds to integers
          // onUpdate: function () {
          //   counter.innerText = Math.round(this.targets()[0].innerText);
          // },
          scrollTrigger: {
            trigger: counter,
            start: "top 90%", // Animation starts when the element is 80% into the viewport
            toggleActions: "play none none none", // Play animation only once
          },
        }
      );

    });
  }, []);
  return (
    <section
      className={`${styles.flexCenter} flex-row flex-wrap sm:mb-20 mb-6`}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          className="flex-1 flex justify-start items-center flex-row m-3"
        >
          <h4
            className="font-poppins font-semibold xs:text-[40.89px] text-[30.89px] xs:leading-[53.16px] leading-[43.16px] text-white"
          >
            <h4 ref={(el) => (counters.current[index] = el)}>0</h4>
          </h4>
          <h4 className="font-poppins font-semibold xs:text-[40.89px] text-[30.89px] xs:leading-[53.16px] leading-[43.16px] text-white">+</h4>
          <p className="font-poppins font-normal xs:text-[20.45px] text-[15.45px] xs:leading-[26.58px] leading-[21.58px] text-gradient uppercase ml-3">
            {stat.title}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Stats;
