import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import React from "react";
import { StartGameView } from "@/views/startGameView.jsx";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { artistsList, artistsListSwe, artistsListUS } from "@/artistsData";
import SignInPresenter from "./SignInPresenter";

const LogInAndStartGamePresenter = observer(
	function LogInAndStartGamePresenterRender({ model }) {
		const navigate = useNavigate();

		return <div>{showLoginOrStart()}</div>;

		function showLoginOrStart() {
			if (!model.spotifyApi.isLoggedIn) {
				return <SpotifyLoginView model={model} redirectPage={"/loginandstart"}></SpotifyLoginView>;
			}
			if (!model.email && !model.accessToken) {
				return <SignInPresenter model={model} redirectHome={false}/>;
			}

			return <StartGameView onStartClicked={startGameACB}></StartGameView>;
		}

		function startGameACB() {
			const gameMode = localStorage.getItem("gameMode");
			console.log("gamemode in start:", gameMode);

			if (gameMode == 1) {
				selectSwe();
			} else if (gameMode == 2) {
				selectWorld();
			} else if (gameMode == 3) {
				selectUsa();
			} else return navigate("/");
		}

		function selectSwe() {
			console.log("selected Sweden");
			model.gameLogic.currentGameMode = 1;
			model.googleMapsApi.startPosition = { lat: 62, lng: 16 };
			model.googleMapsApi.zoomLevel = 4;
			model.wikiDataApi.currentArtistList = artistsListSwe;
			shuffleArtistsAndIds();
		}

		function selectWorld() {
			console.log("selected world");
			model.gameLogic.currentGameMode = 2;
			model.googleMapsApi.startPosition = { lat: 0, lng: 0 };
			model.googleMapsApi.zoomLevel = 2;
			model.wikiDataApi.currentArtistList = artistsList;
			shuffleArtistsAndIds();
		}

		function selectUsa() {
			console.log("selected Usa");
			model.gameLogic.currentGameMode = 3;
			model.googleMapsApi.startPosition = { lat: 39, lng: -98 };
			model.googleMapsApi.zoomLevel = 3.8;
			model.wikiDataApi.currentArtistList = artistsListUS;
			shuffleArtistsAndIds();
		}

		function shuffleArtistsAndIds() {
			model.wikiDataApi.generateIndex(5, true);

			console.log("removed currentArtist:", model.wikiDataApi.searchParams);
			console.log("removed currentSpotifyId:", model.spotifyApi.spotifyIds);
			model.spotifyApi.isActive = true;
			console.log("active?", model.spotifyApi.isActive);
			return navigate("/game");
		}
	}
);

export default LogInAndStartGamePresenter;
