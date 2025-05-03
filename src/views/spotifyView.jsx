import playImage from "../img/play.png";
import pauseImage from "../img/pause.png";
import { observer } from "mobx-react-lite";

export const SpotifyView = observer(function SpotifyView({ model, onNewSong, play, paused }) {

  const isPlaying = model.spotifyApi.isPlaying;
  const firstSong = model.spotifyApi.firstSong;

  return (
    <div className="fixed bottom-2 -left-1 w-4/6 z-20">
      <div className="relative z-0 flex justify-left">
        {firstSong &&  (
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
    onNewSong();
  }

  function playACB() {
    play();
  }
  function pauseACB() {
    paused();
  }
});
