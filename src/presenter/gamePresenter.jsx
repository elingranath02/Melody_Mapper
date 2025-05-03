import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { calculateScore } from "@/scoreData";
import { SpotifyView } from "@/views/spotifyView";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleMapsView } from "../views/googleMapsView";

const GamePresenter = observer(({ model }) => {
  const navigate = useNavigate();

  return <GamePresenterRender />;

  function GamePresenterRender() {
    return <div className="bg-[#226A81]">{showSpotifyAndMap()}</div>;

    function showSpotifyAndMap() {
      if (model.spotifyApi.currentSpotifyId && model.spotifyApi.isActive) {
        return (
          <div className="flex flex-col items-center">
            <div className="w-full flex justify-between">
              <SpotifyView
              model={model}
                onNewSong={getTopTracksACB}
                play={playACB}
                paused={pauseACB}
              ></SpotifyView>
              {conditionsForShowingMap()}
            </div>
          </div>
        );
      } else return <img src="https://i.gifer.com/ZC9Y.gif" />;
    }

    function conditionsForShowingMap() {
      if (!model.wikiDataApi.searchParams) {
        return <img src="https://i.gifer.com/ZC9Y.gif" />;
      } else if (model.wikiDataApi.searchParams) {
        return (
          <GoogleMapsView
            onSearchArtist={searchForCoordinatesACB}
            onLogPosition={calculateScoreACB}
            paused={pauseACB}
            model={model}
            onClose={navToHomeACB}
          />
        );
      }
    }

    function playACB() {
      model.spotifyApi.resumePlayback();
    }

    function pauseACB() {
      model.spotifyApi.pausePlayback();
    }

    function calculateScoreACB(position) {
      model.wikiDataApi.currentPlayerLongAndLat = position;
      model.spotifyApi.firstSong = true;

      if (model.wikiDataApi.currentLongAndLat) {
        const distance = calculateDistanceWithHaversine(
          model.wikiDataApi.currentPlayerLongAndLat,
          model.wikiDataApi.currentLongAndLat
        );
        model.gameLogic.currentDistance = distance;
        model.gameLogic.currentScore = calculateScore(
          model.gameLogic.currentDistance,
          model.gameLogic.currentGameMode
        );
        model.gameLogic.updateTotalScore(model.gameLogic.currentScore);
      }
      navigate("/result");
    }

    function searchForCoordinatesACB() {
      if (model.wikiDataApi.currentArtistName) {
        model.wikiDataApi.doSearch();
      }
    }

    function navToHomeACB() {
      return navigate("/");
    }

    function getTopTracksACB() {
      model.spotifyApi.playNewSong();
    }
  }
});

export default GamePresenter;
