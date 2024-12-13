import { HomeView } from "../views/homeView.jsx";
import { observer } from "mobx-react-lite";
//import { artistsList } from "@/artists.js";
import React from "react";
import { useNavigate } from 'react-router-dom';

const HomePresenter = observer(

function HomePresenterRender({ wikiModel, spotifyModel }) {
	const navigate = useNavigate();

	return (
		<HomeView spotifyModel={spotifyModel} onStartGame={navToGameModesACB}
		currentSpotifyId={spotifyModel.currentSpotifyId} isActive={spotifyModel.isActive}/>
	);

	function navToGameModesACB(){
		wikiModel.isActive = false;
		navigate('/game');
	}
}
);

export default HomePresenter;
