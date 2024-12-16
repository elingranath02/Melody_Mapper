import React, { useEffect } from "react";
import { AUTH_ENDPOINT, CLIENT_ID, REDIRECT_URI, RESPONSE_TYPE, SCOPE } from "@/spotifyConfig";


export function SpotifyLoginView({ model }) {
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
    console.log("spot id", model.spotifyApi.currentSpotifyId)

    if(spotifyT){
      console.log("spooooot id", model.spotifyApi.currentSpotifyId)
        model.spotifyApi.updateSpotifyToken(spotifyT);
        console.log("updated token:", model.spotifyApi.spotifyToken);
        model.spotifyApi.updateIsLoggedIn(true);
        console.log("isLoggedIn:", model.spotifyApi.isLoggedIn);
        console.log("cur spot id", model.spotifyApi.currentSpotifyId);
    }
  
  }, []);

    return (
      <div className="relative w-full h-screen bg-[#226A81] overflow-hidden">
      <div className="flex items-center justify-center space-x-4">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg"
          alt="Spotify Logo"
          className="h-12"
        />
        <button className="px-3 py-1 border border-black rounded-3xl text-xl">
          <a
            href={`${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=${RESPONSE_TYPE}&scope=${SCOPE}`}
            className="text-xl"
          >
            Login to Spotify
          </a>
        </button>
      </div>
      </div>
    );
  }