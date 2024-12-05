import React, { useEffect, useState } from "react";
import { AUTH_ENDPOINT, CLIENT_ID, REDIRECT_URI, RESPONSE_TYPE, SCOPE } from "@/spotifyConfig";

export function SpotifyLoginView(props) {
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

  //const [spotifyToken, setSpotifyToken] = useState("");
  //const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const spotifyT = getTokenFromUrl().access_token;
    window.location.hash = "";
    console.log("spotify T", spotifyT);

    if (spotifyT) {
      //setSpotifyToken(spotifyT);
      props.spotifyModel.updateSpotifyToken(spotifyT);
      console.log("updated token:", props.spotifyModel.spotifyToken);
      //setLoggedIn(true);
      props.spotifyModel.updateIsLoggedIn(true);
      console.log("cur spot id", props.spotifyModel.currentSpotifyId);
    }
  }, []);
  

  return (
    <div>
      <h1>Spotify</h1>
      {!props.spotifyModel.isLoggedIn && (
                    <a href={`${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${(REDIRECT_URI)}&response_type=${RESPONSE_TYPE}&scope=${(SCOPE)}`}>
                        Login to Spotify
                    </a>
                )}

    </div>
  );
}