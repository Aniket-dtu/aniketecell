import React from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/images/logo.png";
import fb from "../../public/images/fb.png";
import insta from "../../public/images/insta.png";
import ln from "../../public/images/ln.png";

const Footer = () => {
  return (
    <footer className="relative z-10 mt-auto border-t border-[#BFE8F2]/14 bg-[#071426]/95 text-[#F4F8FB]">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-3xl h-px bg-gradient-to-r from-transparent via-[#6DD6E8]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start">
          {/* E-Cell Identity */}
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              aria-label="E-Cell"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6DD6E8]"
            >
              <Image
                src={Logo}
                height={56}
                width={148}
                alt="E-Cell Logo"
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[#C8D5E0] font-inter leading-relaxed max-w-xs">
              E-Cell — fostering innovation, student founders, and entrepreneurial leadership.
            </p>
          </div>

          {/* Quick Access */}
          <div className="flex flex-col gap-4">
            <h2 className="font-space font-bold text-lg tracking-wide text-[#F4F8FB]">
              Quick Access
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-inter text-[#C8D5E0]">
              <Link href="/" className="hover:text-[#F4BD43] transition-colors">
                Home
              </Link>
              <Link href="/Team" className="hover:text-[#F4BD43] transition-colors">
                Team
              </Link>
              <Link href="/About" className="hover:text-[#F4BD43] transition-colors">
                About
              </Link>
              <Link href="/Sponsors" className="hover:text-[#F4BD43] transition-colors">
                Sponsors
              </Link>
              <Link href="/Events" className="hover:text-[#F4BD43] transition-colors">
                Events
              </Link>
              <Link href="/Contact" className="hover:text-[#F4BD43] transition-colors">
                Contact
              </Link>
              <Link href="/#upcoming-events" className="hover:text-[#F4BD43] transition-colors col-span-2 text-[#BFE8F2]">
                Upcoming Events — E-Summit &apos;27
              </Link>
            </div>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col gap-4">
            <h2 className="font-space font-bold text-lg tracking-wide text-[#F4F8FB]">
              Follow Us
            </h2>
            <div className="flex flex-row items-center gap-3">
              <Link
                href="https://www.instagram.com/ecelldtu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="E-Cell Instagram"
                className="p-2.5 rounded-xl bg-[#102D4A]/80 border border-[#BFE8F2]/18 hover:border-[#6DD6E8]/55 hover:bg-[#1C5275]/65 transition-all"
              >
                <Image width={22} height={22} src={insta} alt="insta logo" className="w-5 h-5 object-contain" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/ecelldtu/mycompany/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="E-Cell LinkedIn"
                className="p-2.5 rounded-xl bg-[#102D4A]/80 border border-[#BFE8F2]/18 hover:border-[#6DD6E8]/55 hover:bg-[#1C5275]/65 transition-all"
              >
                <Image width={22} height={22} src={ln} alt="linkedin logo" className="w-5 h-5 object-contain" />
              </Link>
              <Link
                href="https://www.facebook.com/ECellDTU"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="E-Cell Facebook"
                className="p-2.5 rounded-xl bg-[#102D4A]/80 border border-[#BFE8F2]/18 hover:border-[#6DD6E8]/55 hover:bg-[#1C5275]/65 transition-all"
              >
                <Image width={22} height={22} src={fb} alt="facebook logo" className="w-5 h-5 object-contain" />
              </Link>
            </div>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-4">
            <h2 className="font-space font-bold text-lg tracking-wide text-[#F4F8FB]">
              Contact Us
            </h2>
            <div className="text-sm font-inter text-[#C8D5E0] space-y-1.5 leading-relaxed">
              <div>
                <a
                  href="mailto:info@ecelldtu.com"
                  className="text-[#6DD6E8] hover:text-[#F4BD43] font-medium transition-colors"
                >
                  info@ecelldtu.com
                </a>
              </div>
              <div className="text-[#C8D5E0]/75">
                Shahbad Daulatpur, Main Bawana Road, Delhi-110042
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-[#BFE8F2]/12 bg-[#071426]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm font-inter text-[#C8D5E0]/80">
          <div>© Copyright E-Cell.</div>
          <div>
            All <span className="text-[#F4BD43] font-semibold">Rights</span> Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
