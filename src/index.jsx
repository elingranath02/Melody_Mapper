import "./index.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import { model } from "./model";
import { observable, reaction } from "mobx";
import { getSpotifyTokenFromUrl } from "./spotifyUtils";

const reactiveModel = observable(model);
reactiveModel.firebase.connectToFirebase(reaction);

const { access_token } = getSpotifyTokenFromUrl();
if (access_token) {
  window.location.hash = "";
  model.spotifyApi.updateSpotifyToken(access_token);
  model.spotifyApi.updateIsLoggedIn(true);
  model.spotifyApi.initializePlayer();
}

createRoot(document.getElementById("root")).render(
  <App reactiveModel={reactiveModel} />
);
