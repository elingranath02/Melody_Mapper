import React, { useEffect, useState } from "react";
import { AUTH_ENDPOINT, CLIENT_ID, REDIRECT_URI, RESPONSE_TYPE, SCOPE } from "@/spotifyConfig";


export function SpotifyLoginView({ spotifyModel }) {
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

  useEffect(() => {
    const spotifyT = getTokenFromUrl().access_token;
    window.location.hash = "";
    console.log("spotify T", spotifyT);
    console.log("spot id", spotifyModel.currentSpotifyId)

    if(spotifyT){
      console.log("spooooot id", spotifyModel.currentSpotifyId)
        spotifyModel.updateSpotifyToken(spotifyT);
        console.log("updated token:", spotifyModel.spotifyToken);
        spotifyModel.updateIsLoggedIn(true);
        console.log("isLoggedIn:", spotifyModel.isLoggedIn);
        console.log("cur spot id", spotifyModel.currentSpotifyId);
    }
  
  }, []);
  

  return (
    <div>
      <h1>Spotify</h1>
      
                    <a href={`${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=${RESPONSE_TYPE}&scope=${SCOPE}`}>
                        Login to Spotify
                    </a>
                

    </div>
  );
}