export function StartGameView({ onStartClicked }) {
	return (
		<div className="relative w-full h-screen bg-[#226A81] flex items-center justify-center overflow-hidden">
		<div className="space-y-8 text-[#1DB954] mb-48"> {/* Justera space-y för att ge jämnt avstånd mellan alla */}
		  <div className="typewriter text-center text-[#1DB954]">
			<h1>
			  Dont forget to dubble click to place the pin
			</h1>
		  </div>
	  
		  <div className="typewriter2 text-center">
			<h1>
			  Remember that it is possible to listen to another song from the artist
			</h1>
		  </div>
	  
		  <div className="typewriter3 text-center">
			<h1>
			  Make sure to listen to another song if there are multiple artists in one song
			</h1>
		  </div>
		</div>
	  
		{/* Knappen som placeras längst till vänster */}
		<div className="absolute center mt-56 ">
		  <button
			onClick={startACB}
			className="px-3 py-1 border border-[#1DB954] rounded-3xl text-4xl text-[#1DB954]"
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
