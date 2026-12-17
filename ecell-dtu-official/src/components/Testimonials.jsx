"use client";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const testimonialData = [
  {
    name: "Mr.Ashneer Grover",
    role: "Shark, Shark Tank India",
    image: "/images/ashneer.jpeg",
    content:
      "Talking about my business journey at E-Cell DTU was really fulfilling. The vibe there, full of innovation and excellence, is something special. E-Cell DTU is doing a great job helping the next generation of entrepreneurs.",
  },
  {
    name: "Mr.Ankur Warikoo",
    role: "Entrepreneur",
    image: "/images/ankur.jpg",
    content:
      "Hanging out with E-Cell DTU was awesome. Their events are not just interesting; they're also pretty inspiring. E-Cell DTU is creating an environment where students are encouraged to think differently and chase their dreams. It's clear they're making a positive impact on young minds.",
  },
  {
    name: "Mr.Vijay Shekhar Sharma",
    role: "Founder & CEO, Paytm",
    image: "/images/vijay.jpg",
    content:
      "I had a great time at E-Cell DTU's event, feeling the excitement from all the young folks. It's cool to see E-Cell DTU bringing in leaders like me for chats. They're creating a space where students can have good talks and learn a lot about starting their own thing.",
  },
  {
    name: "Alakh Pandey",
    role: "Founder & CEO, Physics Wallah",
    image: "/images/alakh.jpeg",
    content:
      "Speaking at E-Cell DTU was an inspiring experience. The enthusiasm and curiosity of the students were truly remarkable. I left feeling energized by their creative ideas and drive.",
  },
  {
    name: "Bipin Kaul",
    role: "CBO, Paytm",
    image: "/images/bipin.jpeg",
    content:
      "E-Cell DTU's platform for young entrepreneurs is great. I was impressed by the smart ideas and active mindset of the participants. The future looks bright with such talented individuals.",
  },
  {
    name: "Manmeet Dhodhy",
    role: "CTO, Paytm",
    image: "/images/manmeet.jpeg",
    content:
      "The energy was infectious! It's a privilege to support these future leaders. Their dedication and passion for making a difference are truly inspiring.",
  },
];

const YourComponent = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 36 },
      }}
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-space font-semibold tracking-[0.22em] uppercase text-[#6DD6E8]">
            Voices of Leadership
          </span>
          <h2 className="mt-3 text-[#F4F8FB] text-3xl sm:text-4xl md:text-5xl font-bold font-space tracking-tight uppercase">
            Our Past Speakers
          </h2>
        </div>

        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={false}
          modules={[Autoplay, Pagination]}
          className="pb-12"
        >
          {testimonialData.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="summit-glass rounded-3xl p-8 sm:p-12 md:p-14 flex flex-col items-center text-center">
                <div className="flex flex-col items-center gap-4 mb-6">
                  <div className="rounded-full w-28 h-28 sm:w-36 sm:h-36 overflow-hidden border-2 border-[#6DD6E8]/40 shadow-[0_0_30px_rgba(109,214,232,0.2)] bg-[#071426]">
                    <Image
                      width={180}
                      height={180}
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <h3 className="font-bold text-xl sm:text-2xl md:text-3xl text-[#F4F8FB] font-space tracking-tight">
                      {testimonial.name}
                    </h3>
                    <span className="text-sm sm:text-base text-[#F4BD43] font-inter font-medium mt-1">
                      {testimonial.role}
                    </span>
                  </div>
                </div>

                <blockquote className="relative max-w-3xl text-base sm:text-lg md:text-xl text-[#DCE5EC]/90 leading-relaxed font-inter">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                    className="w-6 h-6 mb-3 mx-auto text-[#F4BD43]/80"
                    aria-hidden="true"
                  >
                    <path d="M232,246.857V16H16V416H54.4ZM48,48H200V233.143L48,377.905Z" />
                    <path d="M280,416h38.4L496,246.857V16H280ZM312,48H464V233.143L312,377.905Z" />
                  </svg>
                  <p>{testimonial.content}</p>
                </blockquote>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </motion.section>
  );
};

export default YourComponent;
