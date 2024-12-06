import { play } from "@/spotifySource";
import { useEffect, useState } from "react";


export function SpotifyView (props) {

        return (
            <div>
              <h1>Spotify Web Playback SDK Quick Start</h1>
              <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" >New song</button>
              <button onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
                {props.spotifyModel.isPlaying ? "Pause" : "Play"}
              </button>
            </div>
          );

  

          function getNewSongACB(){
            return props.onNewSong()
            //props.spotifyModel.getTopTracksFromId();
          }

          function handleTogglePlayACB(){
            return props.onHandleTogglePlay()
            //props.spotifyModel.handleTogglePlay();
          }
}
