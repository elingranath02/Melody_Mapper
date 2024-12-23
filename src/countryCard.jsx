export function CountryCard({
  customCardHeight,
  country,
  customFlagSize,
  imageSource,
  onClick,
  customMarginTop,
}) {
  return (
    <div
      className={`text-center justify-center rounded-3xl w-64 md:w-[213px] bg-[#86B8C7] ${customCardHeight}`}
    >
      <div className=" md:flex md:flex-col items-center">
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center">
            <div className="text-3xl md:mt-1 font-bold ">{country}</div>
          </div>
          <img className={customFlagSize} src={imageSource}></img>
          <button
            onClick={onClick}
            className={`text-center justify-center px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg  opacity-90 bg-[#053544] 
          font-bold md:mt-9 ${customMarginTop}`}
          >
            Select
          </button>
        </div>
      </div>
    </div>
  );
}
