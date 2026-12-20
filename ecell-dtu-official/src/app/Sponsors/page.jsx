"use client";
import React, { useRef, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import emailjs from "emailjs-com";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";

const ForgotPasswordForm = () => {
  const controls = useAnimation();
  const [ref1, inView1] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    if (inView1) {
      controls.start("visible");
    }
  }, [controls, inView1]);

  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm("service_jk8jh3o", "template_mxokc64", form.current, "v0txexV6zNsPVbDmP")
      .then(
        (result) => {
          alert("Your Message has been Sent!");
          console.log(result.text);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          ref={ref1}
          animate={controls}
          initial="hidden"
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          variants={{
            visible: { opacity: 1, y: 0 },
            hidden: { opacity: 0, y: 28 },
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <div className="summit-glass-deep rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[0_30px_80px_-20px_rgba(4,11,22,0.85)]">
            {/* Visual Left Panel */}
            <div
              className="relative hidden lg:block min-h-[540px] bg-cover bg-center"
              style={{ backgroundImage: "url(/images/spon.jpg)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#071426]/90 via-[#153B67]/50 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-10">
                <span className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-[#071426]/75 border border-[#6DD6E8]/30 text-xs font-space uppercase tracking-widest text-[#BFE8F2] mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
                  Partnerships
                </span>
                <h2 className="text-3xl font-bold font-space text-[#F4F8FB]">
                  Partner with E-Cell DTU
                </h2>
                <p className="mt-2 text-sm text-[#DCE5EC]/80 font-inter">
                  Collaborate across E-Summit &apos;27, competitions, and campus initiatives.
                </p>
              </div>
            </div>

            {/* Form Right Panel */}
            <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="mb-8 text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl font-bold font-space text-[#F4F8FB] leading-tight">
                  Looking forward to a collaboration?
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#DCE5EC]/80 font-inter">
                  Fill Out the Form, and We&apos;ll Get in Touch
                </p>
              </div>

              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#BFE8F2] mb-2 font-inter">
                    Name
                  </label>
                  <input
                    name="from_name"
                    placeholder="Your name or organization"
                    type="text"
                    className="summit-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#BFE8F2] mb-2 font-inter">
                    Email
                  </label>
                  <input
                    name="user_email"
                    placeholder="you@company.com"
                    type="text"
                    className="summit-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#BFE8F2] mb-2 font-inter">
                    Details
                  </label>
                  <input
                    name="message"
                    placeholder="Tell us about your sponsorship interest"
                    type="word"
                    className="summit-input"
                  />
                </div>
                {/* Ensure recipient is included for EmailJS template */}
                <input type="hidden" name="to_email" value="info@ecelldtu.com" />
                <div className="pt-2">
                  <button
                    type="submit"
                    value="Send"
                    onClick={sendEmail}
                    className="summit-btn-primary w-full py-3.5 text-base tracking-wide"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default ForgotPasswordForm;
