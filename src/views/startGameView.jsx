export function StartGameView({ onStartClicked }) {
  return (
    <div className="relative w-full h-screen bg-[#226A81] flex items-center justify-center overflow-hidden">
      <div className="space-y-8 text-white mb-48 font-bold text-xl">
        {" "}
        {/* Justera space-y för att ge jämnt avstånd mellan alla */}
        <div className="typewriter text-center text-white">
          <h1>Don't forget to double click to place the pin.</h1>
        </div>
        <div className="typewriter2 text-center flex flex-auto">
          <h1>
            Drag or double click again to replace the pin.
          </h1>
        </div>
        <div className="typewriter3 text-center flex flex-auto">
          <h1>
          Remember that it is possible to listen to another song from the
          artist.
          </h1>
        </div>
        <div className="typewriter4 text-center flex flex-auto">
          <h1>
            Make sure to listen to another song if there are multiple artists in
            one song.
          </h1>
        </div>
        <div className="typewriter5 text-center flex flex-auto">
          <h1>Good luck!</h1>
        </div>
      </div>

      {/* Knappen som placeras längst till vänster */}
      <div className="absolute center mt-56 ">
        <button
          onClick={startACB}
          className="px-3 py-1 border-4 border-white rounded-3xl text-4xl text-white"
        >
          Start Game
        </button>
      </div>
    </div>
  );

  function startACB() {
    onStartClicked();
  }
}
