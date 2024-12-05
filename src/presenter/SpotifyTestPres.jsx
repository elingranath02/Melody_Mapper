import React, { useEffect, useState } from "react";
import SpotifyPlayback from "./SpotifyPlayback";

const CLIENT_ID = "61130afdbb17477ab3b2647cec75e48f";
const REDIRECT_URI = "http://localhost:8080/spotify";
const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize";
const RESPONSE_TYPE = "token";
const SCOPE =
  "user-read-playback-state user-modify-playback-state app-remote-control streaming";

function SpotifyTestPres() {
  const getTokenFromUrl = () => {
    return window.location.hash
      .substring(1)
      .split("&")
      .reduce((initial, item) => {
        let parts = item.split("=");
        initial[parts[0]] = decodeURIComponent(parts[1]);
        return initial;
      }, {});
  };

  const [spotifyToken, setSpotifyToken] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const spotifyToken = getTokenFromUrl().access_token;
    window.location.hash = "";

    if (spotifyToken) {
      setSpotifyToken(spotifyToken);
      setLoggedIn(true);
    }
  }, []);

  return (
    <div>
      <h1>Spotify</h1>
      {!loggedIn && (
                    <a href={`${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${(REDIRECT_URI)}&response_type=${RESPONSE_TYPE}&scope=${(SCOPE)}`}>
                        Login to Spotify
                    </a>
                )}
        <SpotifyPlayback spotifyToken={spotifyToken}>PLAY</SpotifyPlayback>
 
     
    </div>
  );
}

export default SpotifyTestPres;
