
import { paused } from '@/spotifySource';
import React, { useState, useEffect } from 'react';

export function SpotifyView({ spotifyModel, onNewSong, onHandleTogglePlay, play, paused}) {
    const [isPlaying, setIsPlaying] = useState(spotifyModel.isPlaying);
    const [firstSong, setFirstSong] = useState(spotifyModel.isPlaying)


    useEffect(() => {
        console.log("useEffect triggered");

        setIsPlaying(spotifyModel.isPlaying);
        setFirstSong(spotifyModel.firstSong)

    }, [spotifyModel.isPlaying, spotifyModel.firstSong]);

    return (
      <div>
      
      {firstSong &&(
         <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
         Play
          </button>
          )}

      {!firstSong && isPlaying &&(
        <div>
        <button onClick={pauseACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" >Pause
        </button>
        <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
              New song
         </button>
        </div>
      )}
      {!firstSong && !isPlaying &&(
        <div>
        <button onClick={playACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" >Play
        </button>
        <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
              New song
         </button>
        </div>
      )}

         {/* {!firstSong &&(
            <div>
              <button onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
              {spotifyModel.isPlaying ? "Pause" : "Play"}
                </button>
            <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
              New song
         </button>
          </div>
          )}*/}
  </div>
    );

    function getNewSongACB() {
     // setIsPlaying(!isPlaying);
      
      setIsPlaying(true)
      console.log("Is it playing: ", isPlaying)
      spotifyModel.firstSong = false;
      spotifyModel.isPlaying = true;

        return onNewSong();
    }

    function playACB(){
      setIsPlaying(true)
      return play()
    }

    function pauseACB(){
      setIsPlaying(false)
      return paused()
    }

    function handleTogglePlayACB() {
      const newIsPlaying = spotifyModel.isPlaying;
      spotifyModel.isPlaying = newIsPlaying;
      setIsPlaying(newIsPlaying);
      onHandleTogglePlay();
  }
}