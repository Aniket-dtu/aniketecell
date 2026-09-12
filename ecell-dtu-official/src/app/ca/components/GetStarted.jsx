import styles from "../style";
import { arrowUp } from "../assets";
import Image from "next/image";
import { useRouter } from "next/navigation";

const GetStarted = () => {
  const router = useRouter();

  return (
    <div className={`${styles.flexCenter} w-[140px] h-[140px] rounded-full border-2 border-blue-gradient p-[2px] cursor-pointer`}>
      <div
        className={`${styles.flexCenter} flex-col w-[100%] h-[100%] rounded-full`}
        onClick={() => router.push('/ca/register')}
      >
        <div className={`${styles.flexStart} flex-row`}>
          <p className="font-poppins font-medium text-[18px] leading-[23.4px]">
            <span className="text-gradient"><a href='/ca/register'>Get</a></span>
          </p>
          <Image src={arrowUp} alt="arrow-up" className="w-[23px] h-[23px] object-contain" />
        </div>

        <p className="font-poppins font-medium text-[18px] leading-[23.4px]">
          <span className="text-gradient"><a href='/ca/register'>Started</a></span>
        </p>
      </div>
    </div>
  );
};

export default GetStarted;

