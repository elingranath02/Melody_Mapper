export function StartGameView({ onStartClicked }) {
  return (
    <div className="min-h-screen bg-[#226A81] flex flex-wrap md:whitespace-nowrap items-center justify-center px-4 overflow-x-hidden">
      <div className="space-y-8 text-white mb-48 font-bold text-xs md:text-xl text-center">
        <div className="typewriter">
          <h1>
            Don't forget to double click to place the pin.
          </h1>
        </div>
        <div className="typewriter2">
          <h1>
            Drag or double click again to replace the pin.
          </h1>
        </div>
        <div className="typewriter3">
          <h1>
            Remember that it is possible to listen to another song from the
            artist.
          </h1>
        </div>
        <div className="typewriter4">
          <h1>
            Make sure to listen to another song if there are multiple artists in
            one song.
          </h1>
        </div>
        <div className="typewriter5">
          <h1>Good luck!</h1>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center mt-72">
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
