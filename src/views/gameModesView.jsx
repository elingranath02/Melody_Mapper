export function GameModesView({ onWorldClicked, onSweClicked, onUsaClicked }) {
	return (
		<div>
			<button
				onClick={playWorldACB}
				className="px-3 py-1 border border-black rounded-3xl text-4xl"
			>
				World
			</button>
			<button
				onClick={playSwedenACB}
				className="px-3 py-1 border border-black rounded-3xl text-4xl"
			>
				Sweden
			</button>
			<button
				onClick={playUsaACB}
				className="px-3 py-1 border border-black rounded-3xl text-4xl"
			>
				USA
			</button>
		</div>
	);

	function playWorldACB() {
		onWorldClicked();
	}

	function playSwedenACB() {
		onSweClicked();
	}

	function playUsaACB() {
		onUsaClicked();
	}
}
