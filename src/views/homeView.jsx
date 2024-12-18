import backgroundImage from "../img/melodyMapperBackgroundBlaNew.png";
import backgroundImage2 from "../img/marker.png";
import markerGreen from "../img/markergreen.png"

export function HomeView({ onStartGame }) {
  return (
    <div className="relative w-full h-screen bg-[#226A81] overflow-hidden">
      <div className="flex flex-row items-center justify-center gap-72 mr-40 mt-5">
        <img className="w-[800px] opacity-100" src={backgroundImage} />
        <img
          className="w-[300px] h-full opacity-100 "
          src={backgroundImage2}
        ></img>
      </div>

      <div className="absolute z-20 inset-0 flex flex-col mt-14 text-white">
        <h2 className="text-center text-[65px] font-bold md:text-[120px] baloo-2">
          Melody Mapper
        </h2>
        <div className="flex justify-center mt-3 items-center gap-10">
          <div className=" text-center justify-center rounded-3xl  w-[213px] h-80 p-5 opacity-100 bg-[#86B8C7]">
            <div className="flex flex-col items-center">
              <div className="text-2xl">Game mode: </div>
              <div className="text-3xl mt-1 font-bold ">SWEDEN</div>
              <img
                className="h-14 w-[90px] mt-3"
                src="https://cdn.pixabay.com/photo/2013/07/13/14/17/sweden-162433_1280.png"
              ></img>
            </div>

            <button
              onClick={playButtonPressedSweACB}
              className=" text-center justify-center mt-10 px-7 py-3 hover:scale-125 transition-transform  rounded-3xl text-lg  opacity-90 bg-[#053544] 
                 font-bold"
            >
              Select
            </button>
          </div>

          <div className=" text-center justify-center rounded-3xl  w-[213px] h-[345px] p-5 opacity-100 bg-[#86B8C7]">
            <div className="flex flex-col items-center">
              <div className="text-2xl">Game mode: </div>
              <div className="text-3xl font-bold mt-1">WORLD</div>
              <img
                className="h-28 w-28 mt-5"
                src="https://cdn.pixabay.com/photo/2021/02/08/10/46/world-5994330_1280.png"
              ></img>
            </div>
            <button
              onClick={playButtonPressedWorldACB}
              className="text-center justify-center mt-[35px] px-7 py-3 hover:scale-125 transition-transform  rounded-3xl text-lg opacity-90 bg-[#053544] 
                   font-bold"
            >
              Select
            </button>
          </div>

          <div className=" text-center justify-center rounded-3xl  w-[213px] h-80 p-5 opacity-100 bg-[#86B8C7] ">
            <div className="flex flex-col items-center">
              <div className="text-2xl">Game mode: </div>
              <div className="text-3xl mt-1 font-bold ">USA</div>
              <img
                className="h-14 w-[90px] mt-2"
                src="https://cdn.pixabay.com/photo/2017/01/07/16/55/usa-1960922_1280.jpg"
              ></img>
            </div>
            <button
              onClick={playButtonPressedUsaACB}
              className="text-center justify-center mt-10 px-7 py-3 hover:scale-125 transition-transform  rounded-3xl text-lg opacity-90 bg-[#053544] 
                  font-bold"
            >
              Select
            </button>
          </div>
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
