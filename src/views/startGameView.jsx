export function StartGameView({ onStartClicked }) {
	return (
		<div>
				

			  <div className="relative w-full h-screen bg-[#226A81] flex items-center justify-center overflow-hidden">

			  <div className="typewriter mt-2">
					<h1 className="montserrat text-2xl font-bold">Dont forget to dubbel click when placing the pin! </h1>
				</div>

				<button
					onClick={startACB}
					className="px-3 py-1 border border-black rounded-3xl text-4xl mt-56"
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
