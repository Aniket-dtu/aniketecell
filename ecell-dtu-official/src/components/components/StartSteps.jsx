import styles from '../styles';

const StartSteps = ({ number, text }) => (
  <div className={`${styles.flexCenter} flex-row items-center gap-6`}>
    <div className="flex items-center justify-center w-[64px] h-[64px] shrink-0 rounded-2xl bg-[#0B1D35]/85 border border-[#6DD6E8]/30 shadow-[0_10px_25px_rgba(4,11,22,0.5)]">
      <p className="font-bold font-space text-lg text-[#F4BD43]">
        {number}
      </p>
    </div>
    <p className="flex-1 font-inter font-normal text-base sm:text-lg text-[#DCE5EC]/85 leading-relaxed">
      {text}
    </p>
  </div>
);

export default StartSteps;
