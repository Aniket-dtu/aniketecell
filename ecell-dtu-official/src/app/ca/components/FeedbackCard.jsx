import { quotes } from "../assets";
import Image from "next/image";

const FeedbackCard = ({ content, name, title }) => (
  <div className="summit-glass glass-panel-hover flex justify-between flex-col px-8 py-10 rounded-3xl max-w-[370px] my-4">
    <Image src={quotes} alt="double_quotes" className="w-[38px] h-[25px] object-contain opacity-80" />
    <p className="font-inter font-normal text-base leading-relaxed text-[#DCE5EC]/90 my-8">
      {content}
    </p>

    <div className="flex flex-col pt-4 border-t border-[#BFE8F2]/12">
      <h4 className="font-space font-bold text-lg text-[#F4F8FB]">{name}</h4>
      <p className="font-inter font-normal text-sm text-[#F4BD43]">{title}</p>
    </div>
  </div>
);

export default FeedbackCard;
