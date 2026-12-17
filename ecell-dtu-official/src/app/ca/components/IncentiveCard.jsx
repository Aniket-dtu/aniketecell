const IncentiveCard = ({ content, name }) => (
  <div className="summit-glass glass-panel-hover flex flex-col justify-start p-7 rounded-2xl w-full">
    <h4 className="font-space font-bold text-xl text-gradient-gold mb-3">
      {name}
    </h4>
    <p className="font-inter font-normal text-sm sm:text-base text-[#DCE5EC]/85 leading-relaxed">
      {content}
    </p>
  </div>
);

export default IncentiveCard;
