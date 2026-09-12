import { quotes } from "../assets";
import Image from "next/image";
const IncentiveCard = ({ content, name, title, img }) => (
    <div className="flex justify-around border  flex-col px-10 py-12 rounded-[20px]  max-w-[370px] md:mr-10 sm:mr-5 mr-0 my-5 incentive-card">
        {/* <p className="font-poppins font-normal text-[18px] leading-[32.4px] text-white my-10">
            {content}
        </p> */}

        {<div className="flex flex-row flex-wrap ">
            {/* <Image src={img} alt={name} className="w-[48px] h-[48px] rounded-full" /> */}
            <div className="flex flex-col md:ml-4 text-center">
                <h4 className="font-poppins font-semibold text-[20px]  text-white text-gradient">
                    {name}
                </h4>
                <p className="font-poppins font-normal text-[16px]  text-dimWhite">
                    {content}
                </p>
            </div>
        </div> }
    </div>
);


export default IncentiveCard;
