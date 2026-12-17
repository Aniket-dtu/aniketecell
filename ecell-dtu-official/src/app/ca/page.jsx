'use client'
import styles from "./style.js";
import { Business, Navbar, Stats, Testimonials, Hero, Incentive, About } from "./components";
import Footer from "@/components/Footer.jsx";

const App = () => (
  <>
    <div className="w-full overflow-hidden">
      <div className={`${styles.paddingX} ${styles.flexCenter}`}>
        <div className={`${styles.boxWidth}`}>
          <Navbar />
        </div>
      </div>

      <div className={`${styles.flexStart}`}>
        <div className={`${styles.boxWidth}`}>
          <Hero />
        </div>
      </div>
      <div className={`${styles.paddingX} ${styles.flexCenter}`}>
        <div className={`${styles.boxWidth}`}>
          <Stats />
          <About />
          <Business />
          <Incentive />
          <Testimonials />
        </div>
      </div>
    </div>
    <Footer />
  </>
);

export default App;
