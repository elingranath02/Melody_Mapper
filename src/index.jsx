import "./index.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import { model } from "./model";
import { observable, reaction } from "mobx";
import { getSpotifyTokenFromUrl } from "./spotifyUtils";

const reactiveModel = observable(model);
reactiveModel.firebase.initAuthListener();

const { access_token } = getSpotifyTokenFromUrl();
if (access_token) {
  window.location.hash = "";
  reactiveModel.spotifyApi.updateSpotifyToken(access_token);
  reactiveModel.spotifyApi.updateIsLoggedIn(true);
  reactiveModel.spotifyApi.initializePlayer();

  localStorage.setItem("spotifyToken", access_token);
}

const email = localStorage.getItem("email");
const accessToken = localStorage.getItem("accessToken");
const savedSpotifyToken = localStorage.getItem("spotifyToken");

if (email && accessToken) {
  reactiveModel.setCurrentEmail(email);
  reactiveModel.setCurrentAccessToken(accessToken);
}

if (savedSpotifyToken && !access_token) { 
  reactiveModel.spotifyApi.updateSpotifyToken(savedSpotifyToken);
  reactiveModel.spotifyApi.updateIsLoggedIn(true);
  reactiveModel.spotifyApi.initializePlayer(); 
}

createRoot(document.getElementById("root")).render(
  <App reactiveModel={reactiveModel} />
);
