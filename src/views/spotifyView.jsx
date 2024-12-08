import { play } from "@/spotifySource";
import { useEffect, useState } from "react";


export function SpotifyView ({ spotifyModel, onNewSong, onHandleTogglePlay }) {

        return (
            <div>
              <h1>Spotify Web Playback SDK Quick Start</h1>
              <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" >New song</button>
              <button onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
                {spotifyModel.isPlaying ? "Pause" : "Play"}
              </button>
            </div>
          );

  

          function getNewSongACB(){
            return onNewSong()
            //spotifyModel.getTopTracksFromId();
          }

          function handleTogglePlayACB(){
            return onHandleTogglePlay()
            //spotifyModel.handleTogglePlay();
          }
}
