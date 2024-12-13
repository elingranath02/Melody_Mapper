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
			<ResultView model={model} getNewSong={nextArtistAndIdACB}></ResultView>
		);
	} else if (finalResult) {
		return (
			<FinalResultView
				model={model}
				onLeaderboardClicked={navToLeaderboardACB}
			></FinalResultView>
		);
	} else {
		return <img src="https://i.gifer.com/ZC9Y.gif" />;
	}

	function nextArtistAndIdACB() {
		model.wikiDataApi.currentArtistName = model.wikiDataApi.searchParams[0];
		model.spotifyApi.currentSpotifyId = model.spotifyApi.spotifyIds[0];
		console.log(
			"new current artist and spotifyId",
			model.spotifyApi.currentSpotifyId
		);
		model.wikiDataApi.searchParams.shift();
		model.spotifyApi.spotifyIds.shift();
		console.log("removed that artist and id from searchparams");

		if (!model.spotifyApi.currentSpotifyId) {
			console.log("game is over");
			setFinalResult(true);
			model.spotifyApi.isActive = false;
		} else {
			navigate("/realgame");
		}
	}

	function navToLeaderboardACB() {
		navigate("/leaderboard");
	}
});

export default ResultPresenter;
