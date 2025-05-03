import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { calculateScore } from "@/scoreData";
import { SpotifyView } from "@/views/spotifyView";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleMapsView } from "../views/googleMapsView";

const GamePresenter = observer(({ model }) => {
  const navigate = useNavigate();

  useEffect(() => {
    window.onSpotifyWebPlaybackSDKReady = () => {
      const playerInstance = new Spotify.Player({
        name: "Web Playback SDK Quick Start Player",
        getOAuthToken: (cb) => {
          cb(model.spotifyApi.spotifyToken);
        },
        volume: 0.5,
      });

      model.spotifyApi.playerInstance = playerInstance;

      model.spotifyApi.player = model.spotifyApi.playerInstance;

      model.spotifyApi.playerInstance.addListener("ready", ({ device_id }) => {
        model.spotifyApi.device_id = device_id;
      });

      model.spotifyApi.playerInstance.addListener(
        "player_state_changed",
        (state) => {
          if (state) {
            model.spotifyApi.isPlaying = !state.paused;
          }
        }
      );

      model.spotifyApi.playerInstance.connect();
    };

    const script = document.createElement("script");
    script.src = "https://sdk.scdn.co/spotify-player.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [model.spotifyApi.spotifyToken]);

  return <GamePresenterRender />;





  //TODO: ALLT OVANFÖR SKA FLYTTAS OCH STRUKTURERAS OM TILL INDEX.JSX




  

  function GamePresenterRender() {
    return <div className="bg-[#226A81]">{showSpotifyAndMap()}</div>;

    function showSpotifyAndMap() {
      if (model.spotifyApi.currentSpotifyId && model.spotifyApi.isActive) {
        return (
          <div className="flex flex-col items-center">
            <div className="w-full flex justify-between">
              <SpotifyView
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
      model.spotifyApi.player.resume().then(() => {
        model.spotifyApi.isPlaying = true;
      });
    }


    /* 
    
    DESSA TVÅ OVAN OCH UNDER BÖR KALLA PÅ METODER I MODELLEN ISTÄLLET FÖR ATT DIREKT ÄNDRA VÄRDEN
    ex. 
    function playACB() {
    model.spotifyApi.resumePlayback();
    }

    function pauseACB() {
    model.spotifyApi.pausePlayback();
    }

    */


    function pauseACB() {
      fetch(
        `https://api.spotify.com/v1/me/player/pause?device_id=${model.spotifyApi.device_id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${model.spotifyApi.spotifyToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            device_ids: [model.spotifyApi.device_id],
            play: false,
          }),
        }
      );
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


    /* 
    NEDAN BÖR ERSÄTTAS MED 

    function getTopTracksACB() {
    model.spotifyApi.getAndPlayTopTracks();
    }

    OCH UFTÖRA LOGIK I MODEL ISTÄLLET
    */


    function getTopTracksACB() {
      return fetch(
        `https://api.spotify.com/v1/artists/${model.spotifyApi.currentSpotifyId}/top-tracks`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${model.spotifyApi.spotifyToken}`,
            "Content-Type": "application/json",
          },
        }
      )
        .then((response) => response.json())
        .then((data) => {
          model.spotifyApi.topTracksUri = data.tracks.map((track) => track.uri);
          model.spotifyApi.topTracksJson = JSON.stringify(
            model.spotifyApi.topTracksUri
          );
          localStorage.setItem("topTracks", model.spotifyApi.topTracksJson);

          return fetch(
            `https://api.spotify.com/v1/me/player/shuffle?state=true&device_id=${model.spotifyApi.device_id}`,
            {
              method: "PUT",
              headers: {
                Authorization: `Bearer ${model.spotifyApi.spotifyToken}`,
                "Content-Type": "application/json",
              },
            }
          ).then(() => model.spotifyApi.topTracksUri);
        })
        .then((topTracksUri) => {
          return fetch(
            `https://api.spotify.com/v1/me/player/play?device_id=${model.spotifyApi.device_id}`,
            {
              method: "PUT",
              headers: {
                Authorization: `Bearer ${model.spotifyApi.spotifyToken}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                uris: topTracksUri,
              }),
            }
          );
        })
        .then((response) => {
          if (!response.ok) throw new Error("Failed to start playback");
          model.spotifyApi.isPlaying = true;

          return fetch(
            "https://api.spotify.com/v1/me/player/currently-playing",
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${model.spotifyApi.spotifyToken}`,
                "Content-Type": "application/json",
              },
            }
          );
        })
        .then((response) => response.json())
        .then((data) => {
          if (data && data.item && data.item.uri) {
            model.spotifyApi.newSong = data.item.uri;
          }
        });
    }
  }
});

export default GamePresenter;
