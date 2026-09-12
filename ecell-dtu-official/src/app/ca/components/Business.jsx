import { features } from "../constants";
import styles, { layout } from "../style";
import Button from "./Button";
import Image from "next/image";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FeatureCard = ({ icon, title, content, index }) => (
  <div className={`flex flex-row p-6 rounded-[20px] ${index !== features.length - 1 ? "mb-6" : "mb-0"} feature-card`}>
    <div className={`w-[64px] h-[64px] rounded-full ${styles.flexCenter} bg-dimBlue`}>
      <Image src={icon} alt="star" className="w-[50%] h-[50%] object-contain" />
    </div>
    <div className="flex-1 flex flex-col ml-3">
      <h4 className="font-poppins font-semibold text-white text-[18px] leading-[23.4px] mb-1">
        {title}
      </h4>
      <p className="font-poppins font-normal text-dimWhite text-[16px] leading-[24px]">
        {content}
      </p>
    </div>
  </div>
);

const Business = () => {
  useEffect(() => {
    gsap.to("#campus", {
      x: +10,
      opacity: 1,
      duration: 3,
      opacity:1,
      scrollTrigger: {
        trigger: "#campus",
        start: "top 80%",
        end: "top 20%",
        scrub: 1,
      },
    });

    gsap.to("#feature", {
      x: -30,
      opacity: 1,
      duration: 3,
      opacity: 1,
      scrollTrigger: {
        trigger: "#feature",
        start: "top 80%",
        end:"top 20%",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section id="features" className={layout.section}>
      <div className={`${layout.sectionInfo} opacity-0`} id="campus">
        <h2 className={`${styles.heading2} font-OpenSans`}>WHY CAMPUS AMBASSADOR?</h2>
        <p id="para3" className={`${styles.paragraph} md:w-[50vw] mt-5 font-Poppins`}>
          Our program is tailored for enthusiastic, passionate, and brilliant
          college students who share a common vision. We are looking for individuals
          driven to take the lead and make a substantial difference. Your mission
          involves sparking excitement through activities like networking, internship
          opportunities, webinars, and much more!
        </p>

        <Button styles={`mt-10 mr-[10vw]`} />
      </div>

      <div id="feature" className={`${layout.sectionImg} opacity-0 flex-col md:w-[50vw]`}>
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} {...feature} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Business;
