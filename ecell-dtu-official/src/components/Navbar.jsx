"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Twirl as Hamburger } from "hamburger-react";
import Logo from "../../public/images/logo.png";

const navLinks = [
  { title: "Home", href: "/" },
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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full font-jakarta transition-all duration-300">
      {/* Sleek Minimal Announcement Bar */}
      {showBanner && (
        <div className="relative w-full bg-[#080A12]/90 border-b border-white/[0.06] text-xs text-zinc-300 py-1.5 px-4 flex items-center justify-between backdrop-blur-md">
          <div className="mx-auto flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="font-medium text-zinc-300">
              Campus Ambassador Program 2026 is Live.
            </span>
            <Link
              href="/Updates"
              className="text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-4 ml-1 transition-colors"
            >
              Apply Now →
            </Link>
          </div>
          <button
            onClick={() => setShowBanner(false)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
            aria-label="Close announcement"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Main Glass Navbar */}
      <nav
        className={`w-full px-4 sm:px-8 lg:px-12 transition-all duration-300 ease-in-out ${
          scrolled
            ? "bg-[#030305]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)] py-3 sm:py-3.5"
            : "bg-[#030305]/40 backdrop-blur-md border-b border-white/[0.03] py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-28 sm:h-11 sm:w-32 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src={Logo}
                alt="E-Cell DTU Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="relative px-3.5 py-2 text-sm font-semibold tracking-wide text-zinc-300 hover:text-white transition-colors duration-200 group"
              >
                <span>{item.title}</span>
                {/* Subtle active / hover micro-indicator */}
                <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}
          </div>

          {/* Desktop Right CTA Action */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://esummit.ecelldtu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide uppercase text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:shadow-[0_0_28px_rgba(99,102,241,0.4)] border border-blue-400/30 active:scale-95"
            >
              <span>E-Summit &apos;26</span>
              <svg
                className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center">
            <Hamburger
              toggled={mobileMenuOpen}
              toggle={setMobileMenuOpen}
              size={22}
              color="#F5F5F7"
              rounded
            />
          </div>
        </div>
      </nav>

      {/* Modern High-End Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-0 top-[60px] w-full h-[calc(100vh-60px)] bg-[#030305]/98 backdrop-blur-2xl border-t border-white/[0.08] flex flex-col justify-between p-6 z-40 overflow-y-auto"
          >
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-4 rounded-xl text-lg font-bold text-zinc-200 hover:text-white hover:bg-white/[0.05] transition-colors"
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}

              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <a
                  href="https://esummit.ecelldtu.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(59,130,246,0.3)]"
                >
                  Visit E-Summit &apos;26
                </a>
              </div>
            </div>

            {/* Bottom Info inside Mobile Drawer */}
            <div className="text-center pt-8 pb-4 text-xs text-zinc-500 font-inter">
              <p>© {new Date().getFullYear()} Entrepreneurship Cell, DTU.</p>
              <p className="mt-1">Empowering collegiate innovators & founders.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}