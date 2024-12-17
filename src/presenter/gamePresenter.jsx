import { GoogleMapsView } from "../views/googleMapsView";
import { observer } from "mobx-react-lite";
import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { SpotifyView } from "@/views/spotifyView";
import React, { useEffect, useState } from "react";
import { calculateScore } from "@/scoreData";
import { useNavigate } from "react-router-dom";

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

      console.log("player instance:", model.spotifyApi.playerInstance);

      model.spotifyApi.player = model.spotifyApi.playerInstance;

      model.spotifyApi.playerInstance.addListener("ready", ({ device_id }) => {
        console.log("Ready with Device ID", device_id);
        model.spotifyApi.device_id = device_id;
      });

      model.spotifyApi.playerInstance.addListener(
        "not_ready",
        ({ device_id }) => {
          console.log("Device ID has gone offline", device_id);
        }
      );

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

  function GamePresenterRender() {
    return <div className="bg-[#226A81]">{showSpotifyAndMap()}</div>;

    function showSpotifyAndMap() {
      if (model.spotifyApi.currentSpotifyId && model.spotifyApi.isActive) {
        return (
          <div className="flex flex-col items-center">
            <div className="w-full flex justify-between mt-4 px-8">
              <SpotifyView
                model={model}
                //isPlaying={model.spotifyApi.isPlaying}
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
        console.log("Returnerar GoogleMapsView.");
        return (
          <GoogleMapsView
            onSearchArtist={searchForCoordinatesACB}
            onLogPosition={calculateScoreACB}
            paused={pauseACB}
            model={model}
            //startPosition={model.googleMapsApi.startPosition}
            //zoomLevel={model.googleMapsApi.zoomLevel}
          />
        );
      }
    }

    function playACB() {
      model.spotifyApi.player.resume().then(() => {
        console.log("Resumed!");
        model.spotifyApi.isPlaying = true;
        console.log("Play: ", model.spotifyApi.isPlaying);
      });
    }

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
      ).then(() => {
        console.log("Playback paused!");
        console.log("FirstSong: ", model.spotifyApi.firstSong);
        // model.spotifyApi.isPlaying = false;
        console.log("ISPLAYING: ", model.spotifyApi.isPlaying);
      });
    }

    function calculateScoreACB(position) {
      model.wikiDataApi.currentPlayerLongAndLat = position;
      model.spotifyApi.firstSong = true;
      console.log("FIRST SSOOOOOOOONNGGG: ", model.firstSong);
      console.log("Player latitude:", position.lat);
      console.log("Player longitude:", position.lng);

      if (model.wikiDataApi.currentLongAndLat) {
        console.log(
          "real long and lat was:",
          model.wikiDataApi.currentLongAndLat
        );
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
        console.log("distance:", distance);
      }
      navigate("/result");
    }

    function searchForCoordinatesACB() {
      console.log("searching for currentName");
      if (model.wikiDataApi.currentArtistName) {
        console.log("search for artist:", model.wikiDataApi.currentArtistName);
        model.wikiDataApi.doSearch();
      }
    }

    function getTopTracksACB() {
      console.log("Getting top tracks");
      console.log("spotify token:", model.spotifyApi.spotifyToken);
      fetch(
        "https://api.spotify.com/v1/artists/" +
          [model.spotifyApi.currentSpotifyId.toString()] +
          "/top-tracks",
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
          console.log("data: ", data);
          console.log("track:", data.tracks.uri);
          model.spotifyApi.topTracksUri = data.tracks.map((track) => track.uri);
          model.spotifyApi.topTracksJson = JSON.stringify(
            model.spotifyApi.topTracksUri
          );
          localStorage.setItem("topTracks", model.spotifyApi.topTracksJson);
          console.log(
            "Top tracks saved to localStorage:",
            model.spotifyApi.topTracksJson
          );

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
          if (response.ok) {
            console.log("Playback started!");
            //model.spotifyApi.firstSong = true;
            model.spotifyApi.isPlaying = true;
            console.log("ISPLAYING?: ", model.spotifyApi.isPlaying);
            return fetch(
              "https://api.spotify.com/v1/me/player/currently-playing",
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${model.spotifyApi.spotifyToken}`,
                  "Content-Type": "application/json",
                  play: true,
                },
              }
            );
          } else {
            throw new Error("Failed to start playback");
          }
        })
        .then((response) => response.json())
        .then((data) => {
          if (data && data.item && data.item.uri) {
            console.log("ISPLAYING? : ", model.spotifyApi.isPlaying);
            console.log("Currently playing track URI:", data.item.uri);
            model.spotifyApi.newSong = data.item.uri;
            console.log("NEW SONG", model.spotifyApi.newSong);
          } else {
            console.log("No track is currently playing.");
          }
        })
        .catch((error) => {
          console.error(
            "Error fetching top tracks or starting playback:",
            error
          );
        });
    }
  }
});

export default GamePresenter;
