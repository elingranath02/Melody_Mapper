import { ResultView } from "@/views/resultView";
import { FinalResultView } from "@/views/finalResultView";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

const ResultPresenter = observer(function ResultPresenterRender({ model }) {
	const navigate = useNavigate();
	const [finalResult, setFinalResult] = useState(false);

	if (!finalResult) {
		return (
			<div className="bg-[#226A81] relative w-full h-screen overflow-hidden">
				<ResultView
					model={model}
					getNewSong={nextArtistAndIdACB}
					onClose={navToHomeACB}
				></ResultView>
			</div>
		);
	} else if (finalResult) {
		const gameModes = ["swe", "world", "usa"];
		const gameMode = gameModes[model.gameLogic.currentGameMode - 1];

		const totalScore = model.gameLogic.totalScore;
		if (model.verifyNewHighScore(totalScore, gameMode)) {
			model.setHighScore(totalScore, gameMode);
		}

		return (
			<div className="bg-[#226A81] relative w-full h-screen overflow-hidden">
				<FinalResultView
					model={model}
					onLeaderboardClicked={navToLeaderboardACB}
				></FinalResultView>
			</div>
		);
	} else {
		return (
			<div className="bg-[#226A81] relative w-full h-screen overflow-hidden">
				<img src="https://i.gifer.com/ZC9Y.gif" />
			</div>
		);
	}

	function nextArtistAndIdACB() {
		model.wikiDataApi.nextArtistAndId();

		if (!model.spotifyApi.currentSpotifyId) {
			console.log("game is over");
			setFinalResult(true);
			model.spotifyApi.isActive = false;
		} else {
			navigate("/game");
		}
	}

	function navToLeaderboardACB() {
		navigate("/leaderboard");
	}

	function navToHomeACB() {
		navigate("/");
	}
});

export default ResultPresenter;
