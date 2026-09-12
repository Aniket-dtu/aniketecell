import styles from '../styles';

const StartSteps = ({ number, text }) => (
  <div className={`${styles.flexCenter} flex-row`}>
    <div
      className={`${styles.flexCenter} w-[70px] mt-[5vw] sm:mt-0 h-[70px] justify-center items-center rounded-[24px] bg-[#323F5D]`}
    >
      <p className="font-bold text-[20px]  text-white">
        {number}
      </p>
    </div>
    <p className="flex-1 ml-[60px]  font-normal text-[18px] text-[#B0B0B0] ">
      {text}
    </p>
  </div>
);

export default StartSteps;
