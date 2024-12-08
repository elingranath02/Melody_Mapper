import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";
import { artistsList } from "@/artists.js";
import React, { useState } from "react";


const HomePresenter = observer(

function HomePresenterRender({ wikiModel, spotifyModel }) {
	return (
		<HomeView spotifyModel={spotifyModel} onStartGame={shuffleArtistsAndIds}
		currentSpotifyId={spotifyModel.currentSpotifyId} isActive={spotifyModel.isActive}/>
	);

	function shuffleArtistsAndIds(){
		console.log("starting to shuffle");
		if (!wikiModel.currentArtistName){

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

		wikiModel.artists = arrayIndexes.map(onlyNamesCB);
		wikiModel.searchParams = wikiModel.artists;
		spotifyModel.spotifyIds = Array.from(indexes).map(onlyIdsCB);

		console.log("spotify ids halåååå:", spotifyModel.spotifyIds);

		wikiModel.currentArtistName = wikiModel.artists[0];
		console.log("added:", wikiModel.currentArtistName, "as current artist");
		spotifyModel.updateCurrentSpotifyId(spotifyModel.spotifyIds[0]);
		console.log("added:", spotifyModel.currentSpotifyId, "as spotify id");

		wikiModel.searchParams.shift();
		spotifyModel.spotifyIds.shift();

		console.log("removed currentArtist:", wikiModel.searchParams);
		console.log("removed currentSpotifyId:", spotifyModel.spotifyIds);
		spotifyModel.isActive = true;
		console.log("active?",spotifyModel.isActive);
	}
	}

	function onlyNamesCB(index){
		return artistsList[index].name;

	}

	function onlyIdsCB(index){
		return artistsList[index].spotifyId;
	}

	
}
);

export default HomePresenter;
