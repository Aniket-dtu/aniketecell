import { incentive } from "../constants";
import styles from "../style";
import IncentiveCard from "./IncentiveCard";
import { certificate } from "../assets";
import Image from "next/image";
const Incentive = () => (
    <>
    <section id="clients" className={`${styles.paddingY} ${styles.flexCenter} flex-col relative `}>
        <div className="absolute z-[0] w-[60%] h-[60%] -right-[50%] rounded-full blue__gradient bottom-40" />

        <div className="w-full  text-white text-center z-[1]">
            <h2 className="text-5xl font-OpenSans" >
                INCENTIVES
            </h2>
        </div>

        <div className="flex md:ml-[7vw] mt-[5vh] flex-wrap  justify-center  w-full feedback-container relative z-[1]">
            {incentive.map((card) => <IncentiveCard key={card.id} {...card} />)}
        </div>
    </section>
    <Image src={certificate} className="md:h-[80vh] h-[30vh] md:w-[60vw] w-[80vw] md:ml-[15vw] mx-auto" alt=""></Image>
    </>
);

export default Incentive;
