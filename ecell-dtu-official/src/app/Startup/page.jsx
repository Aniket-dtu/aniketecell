import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-20" />
      <Footer />
    </div>
  );
}
