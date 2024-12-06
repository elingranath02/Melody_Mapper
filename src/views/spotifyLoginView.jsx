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

  useEffect(() => {
    const spotifyT = getTokenFromUrl().access_token;
    window.location.hash = "";
    console.log("spotify T", spotifyT);
    console.log("spot id", props.spotifyModel.currentSpotifyId)

    if(spotifyT){
      console.log("spooooot id", props.spotifyModel.currentSpotifyId)
        props.spotifyModel.updateSpotifyToken(spotifyT);
        console.log("updated token:", props.spotifyModel.spotifyToken);
        props.spotifyModel.updateIsLoggedIn(true);
        console.log("isLoggedIn:", props.spotifyModel.isLoggedIn);
        console.log("cur spot id", props.spotifyModel.currentSpotifyId);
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