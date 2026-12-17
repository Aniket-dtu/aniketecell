import styles from "../style";
import { arrowUp } from "../assets";
import Image from "next/image";
import { useRouter } from "next/navigation";

const GetStarted = () => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push('/ca/register')}
      className={`${styles.flexCenter} w-[132px] h-[132px] rounded-full border-2 border-[#F4BD43] bg-[#0B1D35]/75 backdrop-blur-md p-[2px] cursor-pointer hover:scale-105 hover:shadow-[0_0_30px_rgba(244,189,67,0.35)] transition-all`}
    >
      <div className={`${styles.flexCenter} flex-col w-full h-full rounded-full`}>
        <div className={`${styles.flexStart} flex-row items-center gap-1`}>
          <p className="font-space font-semibold text-[18px] leading-[23.4px]">
            <a href='/ca/register' className="text-gradient-gold">Get</a>
          </p>
          <Image src={arrowUp} alt="arrow-up" className="w-[20px] h-[20px] object-contain" />
        </div>

        <p className="font-space font-semibold text-[18px] leading-[23.4px]">
          <a href='/ca/register' className="text-[#F4F8FB]">Started</a>
        </p>
      </div>
    </div>
  );
};

export default GetStarted;
