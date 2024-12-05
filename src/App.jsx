import {
	createBrowserRouter,
	Route,
	createRoutesFromElements,
	RouterProvider,
} from "react-router-dom";

import React, { useEffect, useState } from "react";


// Presenters
import HomePresenter from "./presenter/HomePresenter";
import AboutPresenter from "./presenter/AboutPresenter";
import SignInPresenter from "./presenter/SignInPresenter";
import SignUpPresenter from "./presenter/SignUpPresenter";
import LeaderboardPresenter from "./presenter/LeaderboardPresenter";
import HowToPlayPresenter from "./presenter/HowToPlayPresenter";

import GamePresenter from "./presenter/gamePresenter";
import SpotifyTestPres from "./presenter/SpotifyTestPres"; 

// Layout
import RootLayout from "./layouts/RootLayout";
import { wikiModel } from "./wikiModel";
import { observable } from "mobx";
import { spotifyModel } from "./spotifyModel";

const reactiveWikiModel = observable(wikiModel);
const reactiveSpotifyModel = observable(spotifyModel);


const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<RootLayout />}>
			<Route index element={<HomePresenter wikiModel={reactiveWikiModel} spotifyModel={reactiveSpotifyModel}/>} />
			<Route path="about" element={<AboutPresenter />} />
			<Route path="signin" element={<SignInPresenter />} />
			<Route path="signup" element={<SignUpPresenter />} />
			<Route path="leaderboard" element={<LeaderboardPresenter />} />
			<Route path="howtoplay" element={<HowToPlayPresenter />} />
			<Route path="game" element={<GamePresenter wikiModel={reactiveWikiModel} spotifyModel={reactiveSpotifyModel}/>} />
			<Route path = "Spotify" element = {<SpotifyTestPres/>} />

		</Route>
	)
);

function App() {
	return <RouterProvider router={router}/>;

}


export default App;
