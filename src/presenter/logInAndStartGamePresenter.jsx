import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import React from "react";
import { GameModesView } from "@/views/gameModesView";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { artistsList, artistsListSwe, artistsListUS } from "@/artistsData";

const LogInAndStartGamePresenter = observer(
    
    function LogInAndStartGamePresenterRender({ model }) {
	const navigate = useNavigate();

	return <div>{showLoginOrStart()}</div>;

	function showLoginOrStart() {
		if (!model.spotifyApi.isLoggedIn) {
			return (
				<SpotifyLoginView
					model={model}
				></SpotifyLoginView>
			);
		} else {
			return (
				<GameModesView
					onStartClicked={startGameACB}
				></GameModesView>
			);
		}
	}

	function startGameACB(){

		if(model.gameLogic.currentGameMode == 1){
			selectSwe();

		} else if(model.gameLogic.currentGameMode == 2){
			selectWorld();

		} else{
			selectUsa();
		}

	}

	function selectWorld() {
		console.log("selected world");
		model.googleMapsApi.startPosition = { lat: 0, lng: 0 };
		model.googleMapsApi.zoomLevel = 2;
		shuffleArtistsAndIds(artistsList);
	}

	function selectSwe() {
		console.log("selected Sweden");
		model.googleMapsApi.startPosition = { lat: 62, lng: 16 };
		model.googleMapsApi.zoomLevel = 4;
		shuffleArtistsAndIds(artistsListSwe);
	}

	function selectUsa() {
		console.log("selected Usa");
		model.googleMapsApi.startPosition = { lat: 39, lng: -102 };
		model.googleMapsApi.zoomLevel = 4;
		shuffleArtistsAndIds(artistsListUS);
	}

	function shuffleArtistsAndIds(listOfArtists) {
		const indexes = new Set();
		while (indexes.size < 5) {
			const randomIndex = Math.floor(Math.random() * listOfArtists.length);
			indexes.add(randomIndex);
		}
		const arrayIndexes = Array.from(indexes);
		console.log("array:", arrayIndexes);

		model.wikiDataApi.artists = arrayIndexes.map(
			(index) => listOfArtists[index].name
		);

		model.wikiDataApi.searchParams = model.wikiDataApi.artists;

		model.spotifyApi.spotifyIds = arrayIndexes.map(
			(index) => listOfArtists[index].spotifyId
		);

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
		return navigate("/game");
	}
});

export default LogInAndStartGamePresenter;
