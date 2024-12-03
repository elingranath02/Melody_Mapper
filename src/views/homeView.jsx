export function HomeView() {
  function playButtonPressedACB() {}

  return (
    <div>
      <img
        className="w-full h-full opacity-50"
        src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Large_World_Map_bright.jpg"
      />
      <div className="absolute inset-0 flex-col mt-20">
        <h2 className="text-center text-[100px]">Melody Mapper</h2>
        <div className="flex justify-center items-center">
          <button onClick={playButtonPressedACB} className="">
            Play now
          </button>
        </div>
      </div>
    </div>
  );
}
