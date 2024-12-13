import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import React from "react";
import { GameModesView } from "@/views/gameModesView";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { artistsList, artistsListSwe, artistsListUS } from "@/artistsData";

const GameModesPresenter = observer(
    
    function GameModesPresenterRender({ model }) {
	const navigate = useNavigate();

	return <div>{showLoginOrGameModes()}</div>;

	function showLoginOrGameModes() {
		if (!model.spotifyApi.isLoggedIn) {
			return (
				<SpotifyLoginView
					model={model}
				></SpotifyLoginView>
			);
		} else {
			return (
				<GameModesView
					onWorldClicked={selectWorldACB}
					onSweClicked={selectSweACB}
					onUsaClicked={selectUsaACB}
				></GameModesView>
			);
		}
	}

	function selectWorldACB() {
		console.log("selected world");
		model.googleMapsApi.startPosition = { lat: 0, lng: 0 };
		model.googleMapsApi.zoomLevel = 2;
		model.gameLogic.currentGameMode = 1;
		shuffleArtistsAndIds(artistsList);
	}

	function selectSweACB() {
		console.log("selected Sweden");
		model.googleMapsApi.startPosition = { lat: 62, lng: 16 };
		model.googleMapsApi.zoomLevel = 4;
		model.gameLogic.currentGameMode = 2;
		shuffleArtistsAndIds(artistsListSwe);
	}

	function selectUsaACB() {
		console.log("selected Usa");
		model.googleMapsApi.startPosition = { lat: 39, lng: -102 };
		model.googleMapsApi.zoomLevel = 4;
		model.gameLogic.currentGameMode = 3;
		shuffleArtistsAndIds(artistsListUS);
	}

	function shuffleArtistsAndIds(listOfArtists) {
		console.log("starting to shuffle");
		const indexes = new Set();
		while (indexes.size < 5) {
			const randomIndex = Math.floor(Math.random() * listOfArtists.length);
			indexes.add(randomIndex);
			console.log(randomIndex);
		}
		console.log(indexes);
		const arrayIndexes = Array.from(indexes);
		console.log("array:", arrayIndexes);

		model.wikiDataApi.artists = arrayIndexes.map(
			(index) => listOfArtists[index].name
		);

		model.wikiDataApi.searchParams = model.wikiDataApi.artists;

		model.spotifyApi.spotifyIds = arrayIndexes.map(
			(index) => listOfArtists[index].spotifyId
		);

		console.log("spotify ids halåååå:", model.spotifyApi.spotifyIds);

		model.wikiDataApi.currentArtistName = model.wikiDataApi.artists[0];
		console.log(
			"added:",
			model.wikiDataApi.currentArtistName,
			"as current artist"
		);
		model.spotifyApi.updateCurrentSpotifyId(model.spotifyApi.spotifyIds[0]);
		console.log("added:", model.spotifyApi.currentSpotifyId, "as spotify id");

		model.wikiDataApi.searchParams.shift();
		model.spotifyApi.spotifyIds.shift();

		console.log("removed currentArtist:", model.wikiDataApi.searchParams);
		console.log("removed currentSpotifyId:", model.spotifyApi.spotifyIds);
		model.spotifyApi.isActive = true;
		console.log("active?", model.spotifyApi.isActive);
		return navigate("/realgame");
	}
});

export default GameModesPresenter;
