import backgroundImage from "../img/melodyMapperBackgroundBlaNew.png";
import backgroundImage2 from "../img/marker.png";
import markerGreen from "../img/markergreen.png"

export function HomeView({ onStartGame }) {
  return (
<<<<<<< HEAD
    <div className="relative w-full h-screen bg-[#226A81] overflow-hidden">
      <div className="flex flex-row items-center justify-center gap-72 mr-40 mt-5">
        <img className="w-[800px] opacity-100" src={backgroundImage} />
        <img
          className="w-[300px] h-full opacity-100 "
=======
    <div className="relative w-full h-screen bg-[#226A81] overflow-scroll">
      <div>
        <img
          className="absolute z-10 w-[250px] right-[75px] top-[210px] opacity-100 "
>>>>>>> spotifyLoginGameModes
          src={backgroundImage2}
        ></img>
      </div>

<<<<<<< HEAD
      <div className="absolute z-20 inset-0 flex flex-col mt-14 text-white">
        <h2 className="text-center text-[65px] font-bold md:text-[120px] baloo-2">
          Melody Mapper
        </h2>
        <div className="flex justify-center mt-3 items-center gap-10">
          <div className=" text-center justify-center rounded-3xl  w-[213px] h-80 p-5 opacity-100 bg-[#86B8C7]">
            <div className="flex flex-col items-center">
              <div className="text-2xl">Game mode: </div>
              <div className="text-3xl mt-1 font-bold ">SWEDEN</div>
=======
      <img
      className="left-[-80px] relative h-full w-6/12 top-20  opacity-100 object-cover"
        //className="w-[300px] relative h-auto mt-32 right-[-80px] opacity-100 object-cover"
        //src={markerGreen}
        src={backgroundImage}
        //src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Large_World_Map_bright.jpg"
        //src="https://cdn.pixabay.com/photo/2019/09/22/16/20/location-4496459_1280.png"
        //src="https://cdn.pixabay.com/photo/2021/09/18/15/48/global-6635477_1280.png"
        //src="https://pixabay.com/get/g6f803246ddd6aaaa6213ce882619650f99567517a64d9dfc5e527e3f7e157b88992e84588e1d66ee8fe7843de3a62a6a9d974bb1dd58e0427937dbdabb6b303e_1280.png"
        //src="https://pixabay.com/get/g586d024d41c5e0036f78a98d06b5c5c9e33bdfc63492e3f32eeeb8d6f2f02a0c90731d642e83d29170ae36795da63c5c_1280.png"
        //src="https://pixabay.com/get/g4c4b110b8a2958e5c7f4b2db4de8aaf0b25d3b238173d498d5d3e3b8d8fb53f7c35e9b76218ba03b4d30d2b121eb5e62830a8bfba84871ca04d7cc0017341f9e_1280.png"
        //src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Earth%27s_City_Lights_by_DMSP%2C_1994-1995_%28large%29.jpg"
        //src="https://pixabay.com/get/gaa998bdc800c58750cba1a6288116e66f1fc3a992a42d5ed1614a27d84d081902e3088fd29e96a0cd25c369e59c1df3c_1280.png"
        //src="https://cdn.pixabay.com/photo/2023/02/07/18/56/rocket-7774875_1280.png"
        //src="https://cdn.pixabay.com/photo/2013/07/13/14/05/location-162102_1280.png"
      />

      <div className="absolute z-20 inset-0 flex-col my-16">
        <h2 className="text-center text-[65px] font-bold md:text-[100px] text-white montserrat">
          Melody Mapper
        </h2>
        <div className="flex justify-center items-center gap-x-10">
          <div className=" text-center justify-center rounded-3xl mt-9 w-[173px]   h-64  opacity-100 bg-[#86B8C7] text-white shadow-2xl">
            <div className="flex flex-col items-center">
              <div className="text-l mt-6">Game mode: </div>
              <div className="text-3xl mt-1 font-bold montserrat">SWEDEN</div>
>>>>>>> spotifyLoginGameModes
              <img
                className="h-14 w-[90px] mt-3"
                src="https://cdn.pixabay.com/photo/2013/07/13/14/17/sweden-162433_1280.png"
              ></img>
            </div>

            <button
<<<<<<< HEAD
              onClick={playButtonPressedACB}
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
=======
              onClick={playButtonPressedSweACB}
              className=" text-center justify-center mt-5 px-9 py-2 hover:scale-125 transition-transform  rounded-3xl text-lg  opacity-90 bg-[#053544] 
              "
            >
              <div className="font-bold montserrat"> Select </div>
            </button>
          </div>

          <div className=" text-center justify-center rounded-3xl mt-9 h-[290px] p-9 opacity-100 bg-[#86B8C7] text-white ">
            <div className="flex flex-col items-center">
              <div className="text-l ">Game mode: </div>
              <div className="text-3xl font-bold mt-1 montserrat">WORLD</div>
>>>>>>> spotifyLoginGameModes
              <img
                className="h-28 w-28 mt-5"
                src="https://cdn.pixabay.com/photo/2021/02/08/10/46/world-5994330_1280.png"
              ></img>
            </div>
            <button
<<<<<<< HEAD
              onClick={playButtonPressedACB}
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
=======
              onClick={playButtonPressedWorldACB}
              className="text-center justify-center mt-[25px] px-9 py-2 hover:scale-125 transition-transform rounded-3xl text-lg opacity-90 bg-[#053544] 
                  text-white "
            >
              <div className="font-bold montserrat"> Select</div>
            </button>
          </div>

          <div className=" text-center justify-center rounded-3xl mt-9 h-64 p-6 opacity-100 bg-[#86B8C7] text-white ">
            <div className=" flex flex-col items-center">
              <div className="text-l ">Game mode: </div>
              <div className="text-3xl mt-1 font-bold montserrat">USA</div>
>>>>>>> spotifyLoginGameModes
              <img
                className="h-14 w-[90px] mt-2"
                src="https://cdn.pixabay.com/photo/2017/01/07/16/55/usa-1960922_1280.jpg"
              ></img>
            </div>
            <button
<<<<<<< HEAD
              onClick={playButtonPressedACB}
              className="text-center justify-center mt-10 px-7 py-3 hover:scale-125 transition-transform  rounded-3xl text-lg opacity-90 bg-[#053544] 
                  font-bold"
            >
              Select
=======
              onClick={playButtonPressedUsaACB}
              className="text-center justify-center mt-5 px-9 py-2 hover:scale-125 transition-transform  rounded-3xl text-lg opacity-90 bg-[#053544] 
                  text-white "
            >
              <div className="font-bold montserrat"> Select </div>
>>>>>>> spotifyLoginGameModes
            </button>
          </div>
        </div>
      </div>
    </div>
  );

<<<<<<< HEAD
  function playButtonPressedACB() {
    return onStartGame();
=======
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
>>>>>>> spotifyLoginGameModes
  }
}
