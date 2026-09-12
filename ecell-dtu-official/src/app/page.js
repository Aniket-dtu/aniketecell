"use client";
import React from "react";
import SmoothScroll from "@/components/smoothScroll";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Sponsors from "../components/Sponsors";
import What from "../components/Explore";
import About from "../components/About";
import Count from "../components/Count/Count";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <Hero />
      <About />
      <Count />
      <What />
      <Sponsors />
      <Testimonials />
      <Footer />
    </SmoothScroll>
  );
}