
import React, { useState, useEffect } from 'react';

export function SpotifyView({ spotifyModel, onNewSong, onHandleTogglePlay }) {
    const [isPlaying, setIsPlaying] = useState(spotifyModel.isPlaying);
    const [firstSong, setFirstSong] = useState(spotifyModel.firstSong)


    useEffect(() => {
        console.log("useEffect triggered");

        setIsPlaying(spotifyModel.isPlaying);

    }, [spotifyModel.isPlaying]);

    return (
      <div>
        <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">New song</button>
            <button onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
                {isPlaying ? "Pause" : "Play"}
        </button>
    
  </div>
    );

    function getNewSongACB() {
      setIsPlaying(!isPlaying);
      setFirstSong(!firstSong);
        return onNewSong();
    }

    function handleTogglePlayACB() {
      setIsPlaying(!isPlaying);
        onHandleTogglePlay();
      

    }
}