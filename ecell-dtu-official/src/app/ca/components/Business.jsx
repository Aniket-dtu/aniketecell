import { features } from "../constants";
import styles, { layout } from "../style";
import Button from "./Button";
import Image from "next/image";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FeatureCard = ({ icon, title, content, index }) => (
  <div className={`flex flex-row items-start p-6 rounded-2xl ${index !== features.length - 1 ? "mb-5" : "mb-0"} feature-card w-full`}>
    <div className={`w-[56px] h-[56px] shrink-0 rounded-2xl ${styles.flexCenter} bg-[#153B67]/70 border border-[#6DD6E8]/30`}>
      <Image src={icon} alt="star" className="w-[45%] h-[45%] object-contain" />
    </div>
    <div className="flex-1 flex flex-col ml-4">
      <h4 className="font-space font-bold text-[#F4F8FB] text-[18px] leading-[24px] mb-1.5">
        {title}
      </h4>
      <p className="font-inter font-normal text-[#DCE5EC]/80 text-[15px] leading-[23px]">
        {content}
      </p>
    </div>
  </div>
);

const Business = () => {
  useEffect(() => {
    gsap.fromTo(
      "#campus",
      { x: -16, opacity: 0.4 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: "#campus",
          start: "top 85%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      "#feature",
      { x: 16, opacity: 0.4 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: "#feature",
          start: "top 85%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section id="features" className={`${layout.section} items-center py-8 sm:py-12`}>
      <div className={`${layout.sectionInfo}`} id="campus">
        <h2 className={styles.heading2}>WHY CAMPUS AMBASSADOR?</h2>
        <p id="para3" className={`${styles.paragraph} max-w-xl mt-5`}>
          Our program is tailored for enthusiastic, passionate, and brilliant
          college students who share a common vision. We are looking for individuals
          driven to take the lead and make a substantial difference. Your mission
          involves sparking excitement through activities like networking, internship
          opportunities, webinars, and much more!
        </p>

        <Button styles="mt-8" />
      </div>

      <div id="feature" className={`${layout.sectionImg} flex-col w-full`}>
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} {...feature} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Business;
