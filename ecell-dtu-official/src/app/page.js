"use client";
import React from "react";
import VortexExperience from "../components/VortexExperience";
import Hero from "../components/Hero";
import UpcomingEvents from "../components/UpcomingEvents";
import Navbar from "../components/Navbar";
import Sponsors from "../components/Sponsors";
import What from "../components/Explore";
import About from "../components/About";
import Count from "../components/Count/Count";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <VortexExperience>
        <Hero />
        <UpcomingEvents />
      </VortexExperience>
      <About />
      <Count />
      <What />
      <Sponsors />
      <Testimonials />
      <Footer />
    </>
  );
}
