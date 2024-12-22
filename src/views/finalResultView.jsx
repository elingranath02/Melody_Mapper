export function FinalResultView({ model, onLeaderboardClicked }) {
	return (
		<div className="text-center mt-32 text-white">
			<div className="font-bold text-6xl ">Well played!</div>
			<div>
				<div className="mt-12 text-2xl">Total score: </div>
				<div className="mt-4 text-3xl">
					<a>{model.gameLogic.totalScore}</a>
					<a> out of 25000 </a>
				</div>
			</div>
			<div className="mt-32">
				<button
					onClick={toLeaderboardACB}
					className="px-3 py-1 border border-white rounded-3xl text-4xl"
				>
					Leaderboard
				</button>
			</div>
		</div>
	);

	function toLeaderboardACB() {
		onLeaderboardClicked();
	}
}
