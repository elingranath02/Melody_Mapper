import React, { useState, useEffect } from 'react';

export function SpotifyView({ spotifyModel, onNewSong, onHandleTogglePlay }) {
    const [isPlaying, setIsPlaying] = useState(spotifyModel.isPlaying);

    useEffect(() => {
        console.log("useEffect triggered");
        console.log("spotifyModel.isPlaying:", spotifyModel.isPlaying);
        console.log("spotifyModel.firstSong:", spotifyModel.firstSong);
        setIsPlaying(spotifyModel.isPlaying);
    }, [spotifyModel.isPlaying, spotifyModel.firstSong]);


    return (
        <div>
            <h1>Spotify Web Playback SDK Quick Start</h1>
            <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">New song</button>
            <button disabled={spotifyModel.firstSong} onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
                {isPlaying ? "Pause" : "Play"}
            </button>
        </div>
    );

    function getNewSongACB() {
      console.log("firstSong: ", spotifyModel.firstSong)
      setIsPlaying(true);
        return onNewSong();
    }

    function handleTogglePlayACB() {
        onHandleTogglePlay();
      setIsPlaying(!isPlaying); 
    }
}