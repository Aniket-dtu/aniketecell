"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Twirl as Hamburger } from "hamburger-react";
import Logo from "../../public/images/logo.png";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Upcoming Events", href: "/#upcoming-events" },
  { title: "About Us", href: "/About" },
  { title: "Updates", href: "/Updates" },
  { title: "Events", href: "/Events" },
  { title: "Team", href: "/Team" },
  { title: "Gallery", href: "/Gallery" },
  { title: "Contact", href: "/Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header id="navbar" className="fixed top-0 left-0 right-0 z-50 w-full font-space transition-all duration-300">
      {/* Announcement Bar */}
      {showBanner && (
        <div className="relative w-full bg-[#071426]/92 border-b border-[#BFE8F2]/12 text-xs text-[#C8D5E0] py-1.5 px-4 flex items-center justify-between backdrop-blur-md">
          <div className="mx-auto flex items-center gap-2 text-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43] animate-pulse shrink-0" />
            <span className="font-inter font-medium text-[#C8D5E0]">
              Campus Ambassador Program 2026 is Live.
            </span>
            <Link
              href="/Updates"
              className="text-[#F4BD43] hover:text-[#BFE8F2] font-semibold underline underline-offset-4 ml-1 transition-colors"
            >
              Apply Now →
            </Link>
          </div>
          <button
            onClick={() => setShowBanner(false)}
            className="text-[#C8D5E0]/65 hover:text-[#F4F8FB] transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6DD6E8]"
            aria-label="Close announcement"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Main Floating Translucent Glass Navbar */}
      <nav
        className={`w-full px-4 sm:px-8 lg:px-10 transition-all duration-300 ease-in-out ${
          scrolled
            ? "bg-[#071426]/92 backdrop-blur-md border-b border-[#BFE8F2]/18 shadow-[0_12px_38px_rgba(4,11,22,0.7)] py-2.5"
            : "bg-[#071426]/55 backdrop-blur-sm border-b border-[#BFE8F2]/10 py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* E-Cell Logo */}
          <Link
            href="/"
            aria-label="E-Cell Home"
            className="flex items-center group rounded-lg shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6DD6E8]"
          >
            <div className="relative h-9 w-24 sm:h-10 sm:w-28 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src={Logo}
                alt="E-Cell Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {navLinks.map((item) => {
              const isHashLink = item.href.includes("#");
              const isActive =
                !isHashLink &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname?.toLowerCase().startsWith(item.href.toLowerCase()));
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`relative px-3 py-2 text-xs xl:text-sm font-medium tracking-wide transition-colors duration-200 group font-inter rounded-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6DD6E8] ${
                    item.title === "Upcoming Events"
                      ? "text-[#F4BD43] hover:text-[#FDE68A]"
                      : isActive
                      ? "text-[#F4F8FB]"
                      : "text-[#C8D5E0] hover:text-[#F4F8FB]"
                  }`}
                >
                  <span>{item.title}</span>
                  <span
                    className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full transition-transform duration-300 origin-left ${
                      isActive
                        ? "bg-[#F4BD43] scale-x-100"
                        : "bg-gradient-to-r from-[#6DD6E8] to-[#F4BD43] scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center">
            <Hamburger
              toggled={mobileMenuOpen}
              toggle={setMobileMenuOpen}
              size={22}
              color="#F4F8FB"
              rounded
              label="Toggle navigation menu"
            />
          </div>
        </div>
      </nav>

      {/* Responsive Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:hidden fixed inset-x-0 bottom-0 ${
              showBanner ? "top-[92px]" : "top-[60px]"
            } w-full bg-[#071426]/[0.98] border-t border-[#BFE8F2]/15 flex flex-col justify-between p-6 z-40 overflow-y-auto`}
          >
            <div className="flex flex-col gap-1.5 pt-3">
              {navLinks.map((link, idx) => {
                const isHashLink = link.href.includes("#");
                const isActive =
                  !isHashLink &&
                  (link.href === "/"
                    ? pathname === "/"
                    : pathname?.toLowerCase().startsWith(link.href.toLowerCase()));
                return (
                  <motion.div
                    key={link.title}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * idx, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold transition-colors ${
                        link.title === "Upcoming Events"
                          ? "bg-[#102D4A]/70 text-[#F4BD43] border border-[#F4BD43]/30"
                          : isActive
                          ? "bg-[#1C5275]/60 text-[#F4BD43] border border-[#6DD6E8]/25"
                          : "text-[#C8D5E0] hover:text-[#F4F8FB] hover:bg-[#102D4A]/75"
                      }`}
                    >
                      <span>{link.title}</span>
                      {(isActive || link.title === "Upcoming Events") && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="text-center pt-8 pb-4 text-xs text-[#C8D5E0]/75 font-inter space-y-1">
              <p>© {new Date().getFullYear()} E-Cell.</p>
              <p className="text-[#BFE8F2]/75">E-Summit &apos;27 • Where the Known Ends • 5–7 February</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
