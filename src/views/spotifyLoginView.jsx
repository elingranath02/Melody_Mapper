import React, { useEffect, useState } from "react";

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

  const [spotifyToken, setSpotifyToken] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    spotifyToken = getTokenFromUrl().access_token;
    window.location.hash = "";

    if (spotifyToken) {
      setSpotifyToken(spotifyToken);
      props.spotifyModel.spotifyToken = spotifyToken;
      setLoggedIn(true);
      props.spotifyModel.isLoggedIn = true;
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
 
    </div>
  );
}