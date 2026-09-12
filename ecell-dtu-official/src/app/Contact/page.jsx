// "use client"
// import React, { useRef, useEffect } from 'react';
// import Image from 'next/image';
// import emailjs from "emailjs-com";
// import { useInView } from 'react-intersection-observer';
// import { motion, useAnimation } from "framer-motion";
// import Navbar from "../../components/Navbar"
// import Footer from "../../components/Footer"
// import image from "../../../public/images/contact.jpg"

// const SignUpComponent = () => {
//   const controls = useAnimation();
//   const [ref1, inView1] = useInView({ threshold: 0.01 });

//   useEffect(() => {
//     if (inView1) {
//       controls.start("visible");
//     }
//   }, [controls, inView1]);

//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();
//     emailjs.sendForm('service_jk8jh3o', 'template_5l6fezz', form.current, 'v0txexV6zNsPVbDmP')
//       .then((result) => {
//         alert("Your Message has been Sent!");
//         console.log(result.text);
//         form.current.reset();
//       }, (error) => {
//         console.log(error.text);
//       });
//   };
//   return (
//     <>
//       <Navbar />
//       <motion.div
//         ref={ref1}
//         animate={controls}
//         initial="hidden"
//         transition={{ duration: 1 }}
//         variants={{
//           visible: { opacity: 1, y: 0 },
//           hidden: { opacity: 0, y: 60 },
//         }} className="relative lg:py-4" id='Contact'>
//         <div className="flex flex-col items-center justify-between pt-0 md:pr-10 pb-0 md:pl-10 mt-0 mr-auto mb-0 ml-auto max-w-7xl xl:px-5 lg:flex-row">
//           <div className="flex flex-col items-center mx-auto w-full pt-5 pr-10 pb-8 pl-10 lg:pt-20 md:flex-row bg-black">
//             <form ref={form} onSubmit={sendEmail} className="w-fit mx-auto mt-20 mr-0 mb-0 ml-0 relative lg:mt-0 lg:w-5/12">
//               <div className="flex flex-col items-start justify-start pt-10 pr-10 pb-10 pl-10 bg-white shadow-2xl rounded-xl md:rounded-l-lg md:rounded-none relative z-10">
//                 <p className="w-full text-4xl font-medium text-center leading-snug font-Poppins">Contact Us</p>
//                 <div className="w-full mt-6 mr-0 mb-0 ml-0 relative space-y-8">
//                   <div className="relative">
//                     <p className="bg-white pt-0 pr-2 pb-0 pl-2 -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 absolute font-OpenSans">Name</p>
//                     <input name="from_name" placeholder="" type="text" className="border placeholder-gray-400 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mt-2 mr-0 mb-0 ml-0 text-base block bg-white border-gray-300 rounded-md" />
//                   </div>
//                   <div className="relative">
//                     <p className="bg-white pt-0 pr-2 pb-0 pl-2 -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 absolute font-OpenSans">Email</p>
//                     <input name="user_email" placeholder="" type="text" className="border placeholder-gray-400 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mt-2 mr-0 mb-0 ml-0 text-base block bg-white border-gray-300 rounded-md" />
//                   </div>
//                   <div className="relative">
//                     <p className="bg-white pt-0 pr-2 pb-0 pl-2 -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 absolute font-OpenSans">Query</p>
//                     <input name="message" placeholder="" type="word" className="border placeholder-gray-400 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mt-2 mr-0 mb-0 ml-0 text-base block bg-white border-gray-300 rounded-md" />
//                   </div>
//                   <div className="relative">
//                     <button type="submit" value="Send" onClick={sendEmail} className="w-full inline-block pt-4 pr-5 pb-4 pl-5 text-xl font-medium text-center text-white bg-indigo-500 rounded-lg transition duration-200 hover:bg-indigo-600 ease font-Oswald">Submit</button>
//                   </div>
//                 </div>
//               </div>
//             </form>
//             <div className='w-7/12 bg-white h-fit rounded-r-xl scale-[98%] md:-ml-[20px] hidden md:block'>
//               <Image alt='' src={image} className='h-[500px] rounded-r-xl' />
//             </div>
//           </div>
//         </div>
//       </motion.div>
//       <Footer />
//     </>


//   );
// };

// export default SignUpComponent;

"use client"
import React, { useRef, useEffect } from 'react';
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import emailjs from "emailjs-com";
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from "framer-motion";
import image from "../../../public/images/contact.jpg"
const ForgotPasswordForm = () => {
  const controls = useAnimation();
  const [ref1, inView1] = useInView({ threshold: 0.01 });

  useEffect(() => {
    if (inView1) {
      controls.start("visible");
    }
  }, [controls, inView1]);

  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
  emailjs.sendForm('service_jk8jh3o', 'template_mxokc64', form.current, 'v0txexV6zNsPVbDmP')
      .then((result) => {
        alert("Your Message has been Sent!");
        console.log(result.text);
        form.current.reset();
      }, (error) => {
        console.log(error.text);
      });
  };

  return (
    <>
      <Navbar />
      <motion.div
        ref={ref1}
        animate={controls}
        initial="hidden"
        transition={{ duration: 1 }}
        variants={{
          visible: { opacity: 1, y: 0 },
          hidden: { opacity: 0, y: 60 },
        }}
        className="bg-black md:mt-20 rounded-xl">
        {/* Container */}
        <div className="container mx-auto">
          <div className="flex justify-center px-6 my-12">
            {/* Row */}
            <div className="w-full xl:w-3/4 lg:w-11/12 flex">
              {/* Col */}
              <div className="w-full h-auto bg-black hidden lg:block lg:w-1/2 bg-cover bg-center rounded-l-lg"
                style={{ backgroundImage: "url(/images/contact.jpg)" }}
              ></div>
              {/* Col */}
              <div className="w-full lg:w-1/2 bg-white p-5 rounded-lg lg:rounded-l-none">
                <form ref={form} onSubmit={sendEmail} className="mx-auto mt-20 mr-0 mb-0 ml-0 relative lg:mt-0 w-full">
                  <div className="flex flex-col items-start justify-start pt-10 pr-10 pb-10 pl-10 bg-white shadow-2xl rounded-xl md:rounded-l-lg md:rounded-none relative z-10">
                    <p className="w-full text-4xl font-medium text-center leading-snug font-Poppins">Contact Us</p>
                    <div className="w-full mt-6 mr-0 mb-0 ml-0 relative space-y-8">
                      <div className="relative">
                        <p className="bg-white pt-0 pr-2 pb-0 pl-2 -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 absolute font-OpenSans">Name</p>
                        <input name="from_name" placeholder="" type="text" className="border placeholder-gray-400 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mt-2 mr-0 mb-0 ml-0 text-base block bg-white border-gray-300 rounded-md" />
                      </div>
                      <div className="relative">
                        <p className="bg-white pt-0 pr-2 pb-0 pl-2 -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 absolute font-OpenSans">Email</p>
                        <input name="user_email" placeholder="" type="text" className="border placeholder-gray-400 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mt-2 mr-0 mb-0 ml-0 text-base block bg-white border-gray-300 rounded-md" />
                      </div>
                      <div className="relative">
                        <p className="bg-white pt-0 pr-2 pb-0 pl-2 -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 absolute font-OpenSans">Query</p>
                        <input name="message" placeholder="" type="word" className="border placeholder-gray-400 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mt-2 mr-0 mb-0 ml-0 text-base block bg-white border-gray-300 rounded-md" />
                      </div>
                      {/* Ensure recipient is included for EmailJS template (optional - template can also fix recipient) */}
                      <input type="hidden" name="to_email" value="info@ecelldtu.in" />
                      <div className="relative">
                        <button type="submit" value="Send" onClick={sendEmail} className="w-full inline-block pt-4 pr-5 pb-4 pl-5 text-xl font-medium text-center text-white bg-indigo-500 rounded-lg transition duration-200 hover:bg-indigo-600 ease font-Oswald">Submit</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      <Footer />
    </>
  );
};

export default ForgotPasswordForm;
