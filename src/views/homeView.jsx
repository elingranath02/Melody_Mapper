import backgroundImage from "../img/melodyMapperBackgroundBlaNew.png";
import backgroundImage2 from "../img/marker.png";

export function HomeView({ onStartGame }) {
  return (
    <div className="relative w-full min-h-screen bg-[#226A81] overflow-hidden -top-2">
      <div className="md:flex md:flex-row flex flex-col md:items-center md:justify-center md:gap-72 gap-20 md:mr-40 mt-20 md:mt-8">
        <img className="w-[800px] md:w-[800px] opacity-100" src={backgroundImage} />
        <img
          className="w-[200px] md:w-[300px] h-full opacity-100 "
          src={backgroundImage2}
        ></img>
      </div>

      <div className="absolute z-20 inset-0 flex flex-col mt-14 text-white">

        <div className="flex flex-col items-center justify-center font-bold">
          <h2 className="text-[53px] md:text-[120px] md:h-[160px] baloo-2">
            Melody Mapper
          </h2>
          <div className="typewriter0">

          <h3 className="text-[18px] md:text-[23px]">Choose game mode</h3>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center mt-3 items-center gap-7 md:gap-10">
          <div className="text-center justify-center rounded-3xl w-64 md:w-[213px] h-[200px] md:h-80 p-2 md:p-10  bg-[#86B8C7]">
            <div className=" md:flex md:flex-col items-center">
              <div className="flex flex-col items-center">
                <div className="flex flex-col items-center">
                  
                  <div className="text-3xl md:mt-1 font-bold ">SWEDEN</div>
                </div>

                <img
                  className="h-16 min-w-24 md:h-20 md:w-35 mt-3"
                  src="https://cdn.pixabay.com/photo/2013/07/13/14/17/sweden-162433_1280.png"
                ></img>

                <button
                  onClick={playButtonPressedSweACB}
                  className="text-center justify-center mt-4 md:mt-9 px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg  opacity-90 bg-[#053544] 
                  font-bold"
                >
                  Select
                </button>
              </div>
            </div>
          </div>

          <div className="text-center justify-center rounded-3xl h-[210px] w-72 md:w-[213px] md:h-[345px] p-3 md:p-8 bg-[#86B8C7]">
            <div className="md:flex md:flex-col items-center">
              <div className="flex flex-col items-center">
                
                  
                  <div className="text-3xl font-bold md:mt-1">WORLD</div>
                
                <img
                  className="h-20 w-20 md:h-28 md:w-28 mt-2 md:mt-6"
                  src="https://cdn.pixabay.com/photo/2021/02/08/10/46/world-5994330_1280.png"
                ></img>
                <button
                  onClick={playButtonPressedWorldACB}
                  className="text-center justify-center mt-3 md:mt-9 px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg  opacity-90 bg-[#053544] 
              font-bold"
                >
                  Select
                </button>
              </div>
            </div>
          </div>

          <div className="text-center justify-center rounded-3xl w-64 md:w-[213px] h-[200px] md:h-80 p-2 md:p-10 bg-[#86B8C7] ">
            <div className="md:flex md:flex-col items-center">
              <div className="flex flex-col items-center">
                
                  
                  <div className="text-3xl md:mt-1 font-bold ">USA</div>
                
                <img
                  className="h-16 w-24 md:h-20 md:min-w-[120px] mt-3"
                  src="https://cdn.pixabay.com/photo/2017/01/07/16/55/usa-1960922_1280.jpg"
                ></img>
                <button
                  onClick={playButtonPressedUsaACB}
                  className="text-center justify-center mt-4 md:mt-9 px-7 py-3 hover:scale-125 transition-transform  rounded-3xl text-lg  opacity-90 bg-[#053544] 
              font-bold"
                >
                  Select
                </button>
              </div>
            </div>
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
