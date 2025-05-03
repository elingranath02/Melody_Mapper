import { useState, useLayoutEffect, useEffect } from "react";
import playImage from "../img/play.png";
import pauseImage from "../img/pause.png";


export function SpotifyView({ model, onNewSong, play, paused }) {
  const [isPlaying, setIsPlaying] = useState(model.spotifyApi.isPlaying);
  const [firstSong, setFirstSong] = useState(model.spotifyApi.firstSong);
  const [playSong, setPlaySong] = useState(false);


  /*
  OM INTE DET SOM REDAN FINNS BARA KAN SKICKAS TILL PRESENTERN OCH HANTERAS DÄR?

  const { isPlaying, firstSong } = model.spotifyApi;

                claude: All actions delegated to model, ISTÄLLET FÖR USESTATES OVANFÖR

   const handleNewSong = () => model.getNewSong();
   const handlePlay = () => model.play();
   const handlePause = () => model.pause();
   */


  useEffect(() => {
    setIsPlaying(model.spotifyApi.isPlaying);
    setFirstSong(model.spotifyApi.firstSong);
  }, [model.spotifyApi.isPlaying, model.spotifyApi.firstSong]);

  useLayoutEffect(() => {
    if (playSong) {
      play();
      setPlaySong(false);
    }
  }, [playSong]);

  return (
    <div className="fixed bottom-2 -left-1 w-4/6 z-20">
      <div className="relative z-0 flex justify-left">
        {firstSong && (
          <button onClick={getNewSongACB}>
            <img
              src={playImage}
              className="max-w-12 max-b-12 mr-8 ml-3"
              alt="Play"
            />
          </button>
        )}
        {isPlaying && (
          <button onClick={pauseACB}>
            <img src={pauseImage} className="max-w-12 max-b-12 mr-8 ml-3" />
          </button>
        )}
        {!firstSong && !isPlaying && (
          <button onClick={playACB}>
            <img src={playImage} className="max-w-12 max-b-12 mr-8 ml-3" />
          </button>
        )}
        {!firstSong && (
          <button
            onClick={getNewSongACB}
            className="px-3 md:py-1 border border-white rounded-3xl text-sm text-white md:text-4xl "
          >
            New song
          </button>
        )}
      </div>
    </div>
  );
  function getNewSongACB() {
    setIsPlaying(true);
    model.spotifyApi.firstSong = false;
    model.spotifyApi.isPlaying = true;

    return onNewSong().then(playACB);
  }

  function playACB() {

    /* FLYTTA LOGIK TILL PRESENTER */

    setIsPlaying(true);
    return play();
  }
  function pauseACB() {

    /* FLYTTA LOGIK TILL MODEL via PResenter */

    setIsPlaying(false);
    return paused();
  }
}
