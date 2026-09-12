"use client";
import "./sass/main.scss";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Banner from "./Banner";
import Esummit from "./Esummit";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <Esummit />
      <Footer />
    </>
  );
}

export default App;
