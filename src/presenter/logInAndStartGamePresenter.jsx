import { observer } from "mobx-react-lite";
import { useNavigate, useLocation } from "react-router-dom";
import React from "react";
import { StartGameView } from "@/views/startGameView.jsx";
import { SpotifyLoginView } from "@/views/spotifyLoginView";
import { artistsList, artistsListSwe, artistsListUS } from "@/artistsData";

const LogInAndStartGamePresenter = observer(
  function LogInAndStartGamePresenterRender({ model }) {
    const navigate = useNavigate();

    return <div>{showLoginOrStart()}</div>;

    function showLoginOrStart() {
      if (!model.spotifyApi.isLoggedIn) {
        return <SpotifyLoginView model={model}></SpotifyLoginView>;
      } else {
        return <StartGameView onStartClicked={startGameACB}></StartGameView>;
      }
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
      model.googleMapsApi.startPosition = { lat: 62, lng: 16 };
      model.googleMapsApi.zoomLevel = 6;
      shuffleArtistsAndIds(artistsListSwe);
    }

    function selectWorld() {
      console.log("selected world");
      model.googleMapsApi.startPosition = { lat: 0, lng: 0 };
      model.googleMapsApi.zoomLevel = 2;
      shuffleArtistsAndIds(artistsList);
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
  }
);

export default LogInAndStartGamePresenter;
