import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    gsap.fromTo(
      "#para1",
      { y: 18, opacity: 0.3 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      "#para2",
      { y: 18, opacity: 0.3 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: "#para1",
          start: "top 75%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <div id="about" className="summit-glass rounded-3xl p-7 sm:p-12 text-[#F4F8FB] font-inter md:text-center mb-16 sm:mb-24">
      <div className="flex flex-wrap justify-center gap-3 text-center text-3xl sm:text-5xl md:text-6xl font-bold font-space mb-6">
        <h2 id="heading1" className="text-[#F4F8FB]">ABOUT</h2>
        <h2 id="heading2" className="text-gradient-summit">E-SUMMIT</h2>
      </div>
      <p id="para1" className="text-base sm:text-xl pt-3 text-[#DCE5EC]/85 leading-relaxed max-w-4xl mx-auto">
        <span className="text-[#F4F8FB] font-semibold mr-1.5">
          E-Summit is a dynamic event filled with entrepreneurial insight and thought-provoking seminars, hosted by E-CELL DTU.
        </span>
        Picture renowned speakers from various fields coming together to share their expertise. But that is not all—it is not just about serious discussions. We also mix in a lively assortment of
        <span className="text-[#F4BD43] font-semibold mx-1.5">
          stand-up comedy, great performances, YouTuber meet-and-greets, and unforgettable band nights.
        </span>
        It is more than just an event; it is an experience full of inspiration and entertainment, offering a refreshing break from the routine.
      </p>
      <p id="para2" className="text-base sm:text-xl pt-6 text-[#DCE5EC]/85 leading-relaxed max-w-4xl mx-auto">
        E-Cell DTU has been sparking the spirit of entrepreneurship, shaping students into future innovators. We provide access to insights from
        <span className="text-[#6DD6E8] font-semibold mx-1.5">
          venture capitalists, angel investors, and leading industry experts,
        </span>
        empowering our students with invaluable entrepreneurial knowledge.
      </p>
    </div>
  );
};

export default About;
