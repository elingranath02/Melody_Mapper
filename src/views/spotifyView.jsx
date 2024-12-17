import React, { useState, useEffect } from "react";
import playImage from "../img/play.png";
import pauseImage from "../img/pause.png";

export function SpotifyView({ model, onNewSong, play, paused }) {
  const [isPlaying, setIsPlaying] = useState(model.spotifyApi.isPlaying);
  const [firstSong, setFirstSong] = useState(model.spotifyApi.firstSong);

  useEffect(() => {
    console.log("useEffect triggered");

    setIsPlaying(model.spotifyApi.isPlaying);
    setFirstSong(model.spotifyApi.firstSong);
  }, [model.spotifyApi.isPlaying, model.spotifyApi.firstSong]);

  console.log("FIRST SONG: ", firstSong, model.spotifyApi.firstSong);

  return (
    <div className="fixed bottom-0 left-0 w-full z-20">
    <div className="relative z-0 flex justify-left p-4 ml-5">
      {firstSong && (
        <button onClick={getNewSongACB}>
          <img
            src={playImage}
            className="max-w-10 max-b-10 mr-8 ml-3"
            alt="Play"
          />
        </button>
      )}

      {isPlaying && (
        <button onClick={pauseACB}>
          <img src={pauseImage} className="max-w-10 max-b-10 mr-8 ml-3" />
        </button>
      )}

      {!firstSong && !isPlaying && (
        <button onClick={playACB}>
          <img src={playImage} className="max-w-10 max-b-10 mr-8 ml-3" />
        </button>
      )}

      {!firstSong && (
        <button
          onClick={getNewSongACB}
          className="px-3 py-1 border border-white rounded-3xl text-4xl text-white"
        >
          New song
        </button>
      )}

      {/*isPlaying && (
          <img src="https://pixabay.com/gifs/get/g1a394f90285d2789c0a4bf08d84d3151e76f7f3c8e70c82a9171b3873fa704480411ee082b6d7ff427cb0ae8e4005db5_128.gif" 
          className="max-w-20 max-b-10 mr-8 ml-3" />
      )*/}
    </div>
    </div>
  );

  function getNewSongACB() {
    setIsPlaying(true);
    console.log("Is it playing: ", isPlaying);
    model.spotifyApi.firstSong = false;
    model.spotifyApi.isPlaying = true;

    return onNewSong().then(play());
  }

  function playACB() {
    setIsPlaying(true);
    return play();
  }

  function pauseACB() {
    setIsPlaying(false);
    return paused();
  }
}
