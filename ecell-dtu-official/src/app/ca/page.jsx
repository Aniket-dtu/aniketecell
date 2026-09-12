'use client'
import styles from "./style.js";
import { Business, Navbar, Stats, Testimonials, Hero, Incentive, About } from "./components";
import Footer from "@/components/Footer.jsx";

const App = () => (
    <>
    <div className="bg-primary w-full overflow-hidden">
        <div className={`${styles.paddingX} ${styles.flexCenter}`}>
            <div className={`${styles.boxWidth}`}>
                <Navbar />
            </div>
        </div>

        <div className={`bg-primary ${styles.flexStart}`}>
            <div className={`${styles.boxWidth}`}>
                <Hero />
            </div>
        </div>
        <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
            <div className={`${styles.boxWidth}`}>
                <Stats />
                <About></About>
                <Business />
                <Incentive></Incentive>
                <Testimonials />
                
            </div>
        </div>
    </div>
    <Footer></Footer>
    </>
);

export default App;
