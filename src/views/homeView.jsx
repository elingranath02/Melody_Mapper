import backgroundImage from "../img/melodyMapperBackgroundBlaNew.png";
import backgroundImage2 from "../img/markerRed.png";
import { CountryCard } from "../countryCard";

export function HomeView({ onStartGame }) {
  return (
    <div className="relative overflow-hidden">
      <div className="md:flex md:flex-row flex flex-col md:items-center md:justify-center md:gap-72 gap-16 md:mr-40 mt-20 md:mt-8">
        <img
          className="w-[800px] md:w-[800px] opacity-100 -ml-[85px] md:ml-0"
          src={backgroundImage}
        />
        <img
          className="w-[200px] md:w-[300px] h-full opacity-100 ml-[220px] md:ml-0"
          src={backgroundImage2}
        ></img>
      </div>

      <div className="absolute z-20 inset-0 mt-14 text-white">
        <div className="flex flex-col items-center justify-center font-bold">
          <h2 className="text-[53px] md:text-[120px] md:h-[160px] baloo-2">
            Melody Mapper
          </h2>
          <div className="typewriter0 whitespace-nowrap">
            <h3 className="text-[18px] md:text-[23px]">Choose game mode</h3>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center mt-3 items-center gap-7 md:gap-10">
      
        <CountryCard
        customCardHeight="h-[200px] md:h-80 p-2 md:p-10"
        country="SWEDEN"
        customFlagSize="h-16 min-w-24 md:h-20 md:w-35 mt-3"
        imageSource="https://cdn.pixabay.com/photo/2013/07/13/14/17/sweden-162433_1280.png"
        onClick={playButtonPressedSweACB}
        customMarginTop="mt-4"
        />

        <CountryCard
        customCardHeight="h-[210px] md:h-[345px] p-3 md:p-8"
        country="WORLD"
        customFlagSize="h-20 w-20 md:h-28 md:w-28 mt-2 md:mt-6"
        imageSource="https://cdn.pixabay.com/photo/2021/02/08/10/46/world-5994330_1280.png"
        onClick={playButtonPressedWorldACB}
        customMarginTop="mt-3"
        />

        <CountryCard
        customCardHeight="h-[200px] md:h-80 p-2 md:p-10"
        country="USA"
        customFlagSize="h-16 w-24 md:h-20 md:min-w-[120px] mt-3"
        imageSource="https://cdn.pixabay.com/photo/2017/01/07/16/55/usa-1960922_1280.jpg"
        onClick={playButtonPressedUsaACB}
        customMarginTop="mt-4"
        />
        </div>
      </div>
    </div>
  );

  function playButtonPressedSweACB() {
    console.log("start game");
    return onStartGame(1);
  }

  function playButtonPressedWorldACB() {
    console.log("start game");
    return onStartGame(2);
  }

  function playButtonPressedUsaACB() {
    console.log("start game");
    return onStartGame(3);
  }
}
