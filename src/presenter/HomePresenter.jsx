import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";
import { artistsList } from "@/artists.js";
import React, { useState } from "react";


const HomePresenter = observer(

function HomePresenterRender(props) {
	return (
		<HomeView spotifyModel={props.spotifyModel} onStartGame={shuffleArtistsAndIds} 
		currentSpotifyId={props.spotifyModel.currentSpotifyId} isActive={props.spotifyModel.isActive}/>
	);

	function shuffleArtistsAndIds(){
		console.log("starting to shuffle");

		const indexes = new Set();
		while (indexes.size < 5){
			const randomIndex = Math.floor(Math.random() * artistsList.length);
			indexes.add(randomIndex);
			console.log(randomIndex);
		}
		console.log(indexes);
		const arrayIndexes = Array.from(indexes);
		console.log("array:", arrayIndexes);

		const artists = arrayIndexes.map(onlyNamesCB);

		console.log("artists:", artists);

		props.wikiModel.artists = arrayIndexes.map(onlyNamesCB);
		props.wikiModel.searchParams = props.wikiModel.artists;
		props.spotifyModel.spotifyIds = Array.from(indexes).map(onlyIdsCB);

		console.log("spotify ids halåååå:", props.spotifyModel.spotifyIds);

		props.wikiModel.currentArtistName = props.wikiModel.artists[0];
		console.log("added:", props.wikiModel.currentArtistName, "as current artist");
		props.spotifyModel.currentSpotifyId = props.spotifyModel.spotifyIds[0];
		console.log("added:", props.spotifyModel.currentSpotifyId, "as spotify id");

		props.wikiModel.searchParams.shift();
		props.spotifyModel.spotifyIds.shift();

		console.log("removed currentArtist:", props.wikiModel.searchParams);
		console.log("removed currentSpotifyId:", props.spotifyModel.spotifyIds);
		props.spotifyModel.isActive = true;
		console.log("active?",props.spotifyModel.isActive);
	}

	function onlyNamesCB(index){
		return artistsList[index].name;

	}

	function onlyIdsCB(index){
		return artistsList[index].spotifyId;
	}

	function locateToGame(){
		window.location.href = "/game";
	}

	
}
);

export default HomePresenter;
