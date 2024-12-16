export function StartGameView({ onStartClicked }) {
	return (
		<div>
			<button
				onClick={startACB}
				className="px-3 py-1 border border-black rounded-3xl text-4xl"
			>
				Start Game
			</button>
		</div>
	);

	function startACB() {
		onStartClicked();
	}
}
