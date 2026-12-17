import { incentive } from "../constants";
import styles from "../style";
import IncentiveCard from "./IncentiveCard";
import { certificate } from "../assets";
import Image from "next/image";

const Incentive = () => (
  <>
    <section id="clients" className={`${styles.paddingY} ${styles.flexCenter} flex-col relative`}>
      <div className="w-full text-[#F4F8FB] text-center z-[1] mb-8">
        <h2 className="text-3xl sm:text-5xl font-bold font-space">INCENTIVES</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full relative z-[1]">
        {incentive.map((card) => (
          <IncentiveCard key={card.id} {...card} />
        ))}
      </div>
    </section>
    <div className="my-10 flex justify-center">
      <Image
        src={certificate}
        className="w-full max-w-3xl h-auto rounded-2xl border border-[#BFE8F2]/20 shadow-[0_24px_60px_rgba(4,11,22,0.75)]"
        alt="Campus Ambassador Certificate"
      />
    </div>
  </>
);

export default Incentive;
