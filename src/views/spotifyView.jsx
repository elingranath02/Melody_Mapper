
import React, { useState, useEffect } from 'react';

export function SpotifyView({ spotifyModel, onNewSong, onHandleTogglePlay }) {
    const [isPlaying, setIsPlaying] = useState(spotifyModel.isPlaying);
    const [firstSong, setFirstSong] = useState(true)


    useEffect(() => {
        console.log("useEffect triggered");

        setIsPlaying(spotifyModel.isPlaying);
        setFirstSong(spotifyModel.firstSong)

    }, [spotifyModel.isPlaying, spotifyModel.firstSong]);

    return (
      <div>
      
      {spotifyModel.firstSong &&(
         <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
         Play
          </button>
          )}

          {!spotifyModel.firstSong &&(
            <div>
              <button onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
              {isPlaying ? "Pause" : "Play"}
                </button>
            <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
              New song
            </button>
          </div>
          )}
  </div>
    );

    function getNewSongACB() {
     // setIsPlaying(!isPlaying);
      setFirstSong(false);
      console.log("Is it playing: ", isPlaying)
      spotifyModel.firstSong=false;
      spotifyModel.isPlaying=true;

        return onNewSong();
    }

    function handleTogglePlayACB() {
      setIsPlaying(!isPlaying);
      console.log("FirstSoooong: ", spotifyModel.firstSong)
      onHandleTogglePlay()
     
    }
}