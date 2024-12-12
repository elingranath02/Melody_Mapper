import { GoogleMapsView } from "../views/googleMapsView";
import { observer } from "mobx-react-lite";
import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { SpotifyView } from "@/views/spotifyView";
import { SpotifyLoginView } from "../views/spotifyLoginView"
import React, { useEffect,useState } from "react"
import { calculateScore } from "@/scoreData";
import { useNavigate } from 'react-router-dom';
import { artistsList } from "@/artists";

const GamePresenter = observer(({ wikiModel, spotifyModel }) => {

  const [isPlaying,setIsPlaying] = useState({});
  const navigate = useNavigate();

    useEffect(() => {
        window.onSpotifyWebPlaybackSDKReady = () => {
            const playerInstance = new Spotify.Player({
                name: "Web Playback SDK Quick Start Player",
                getOAuthToken: (cb) => {
                cb(spotifyModel.spotifyToken);
                },
                volume: 0.5,
            });
    
            spotifyModel.playerInstance = playerInstance;
    
            console.log("player instance:", spotifyModel.playerInstance);
    
            spotifyModel.player = spotifyModel.playerInstance;
        
            spotifyModel.playerInstance.addListener("ready", ({ device_id }) => {
                console.log("Ready with Device ID", device_id);
                spotifyModel.device_id = device_id;
                
            });
        
            spotifyModel.playerInstance.addListener("not_ready", ({ device_id }) => {
                console.log("Device ID has gone offline", device_id);
            });
        
            spotifyModel.playerInstance.addListener("player_state_changed", (state) => {
                if (state) {
                spotifyModel.isPlaying = !state.paused;
                }
            });
        
            spotifyModel.playerInstance.connect();
        };

        const script = document.createElement("script");
        script.src = "https://sdk.scdn.co/spotify-player.js";
        script.async = true;
        document.body.appendChild(script);
    
        return () => {
          document.body.removeChild(script);
        };
      }, [spotifyModel.spotifyToken]);
      
      return <GamePresenterRender />;
    

function GamePresenterRender(){

    return (
        <div>{showLoginOrGame()}</div>
    );
    

    function showLoginOrGame(){

        if(!spotifyModel.isLoggedIn) {
            return (<SpotifyLoginView spotifyModel={spotifyModel}
            currentSpotifyId={spotifyModel.currentSpotifyId} isLoggedIn={spotifyModel.isLoggedIn}
            spotifyToken={spotifyModel.spotifyToken}></SpotifyLoginView>);
        } else if (!spotifyModel.isActive){
          return shuffleArtistsAndIds();
        } else if(wikiModel.searchParams && spotifyModel.currentSpotifyId){
          return (<div><SpotifyView spotifyModel={spotifyModel} isPlaying={spotifyModel.isPlaying} onNewSong={getTopTracksACB}
            onHandleTogglePlay={handleTogglePlayACB}></SpotifyView>{conditionsForShowingMap(wikiModel.searchParams)}</div>);
        } else return <img src="https://i.gifer.com/ZC9Y.gif" />
    }

    function conditionsForShowingMap(searchParams){
      console.log("searchparams in show map:", searchParams);

        if(!searchParams){
            return <img src="https://i.gifer.com/ZC9Y.gif" />
        }
        else if (searchParams){
          console.log("Returnerar GoogleMapsView.");
            return (<GoogleMapsView onSearchArtist={searchForCoordinatesACB} onLogPosition={calculateScoreACB} paused={pauseACB}/>);
        }

    }

    function pauseACB() {
      
      fetch(`https://api.spotify.com/v1/me/player/pause?device_id=${spotifyModel.device_id}`, {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              device_ids: [spotifyModel.device_id],
              play: false,
            })
          }).then(() => {
            console.log("Playback paused!");
            setIsPlaying(false);
            console.log("ISPLAYING: ", isPlaying)
          });

        }

    function shuffleArtistsAndIds(){
        console.log("starting to shuffle");
            const indexes = new Set();
            while (indexes.size < 5){
                const randomIndex = Math.floor(Math.random() * artistsList.length);
                indexes.add(randomIndex);
                console.log(randomIndex);
            }
            console.log(indexes);
            const arrayIndexes = Array.from(indexes);
            console.log("array:", arrayIndexes);
  
            const artists = arrayIndexes.map(onlyNamesCB);
  
            console.log("artists:", artists);
  
            wikiModel.artists = arrayIndexes.map(onlyNamesCB);
            wikiModel.searchParams = wikiModel.artists;
            spotifyModel.spotifyIds = Array.from(indexes).map(onlyIdsCB);
  
            console.log("spotify ids halåååå:", spotifyModel.spotifyIds);
  
            wikiModel.currentArtistName = wikiModel.artists[0];
            console.log("added:", wikiModel.currentArtistName, "as current artist");
            spotifyModel.updateCurrentSpotifyId(spotifyModel.spotifyIds[0]);
            console.log("added:", spotifyModel.currentSpotifyId, "as spotify id");
  
            wikiModel.searchParams.shift();
            spotifyModel.spotifyIds.shift();
  
            console.log("removed currentArtist:", wikiModel.searchParams);
            console.log("removed currentSpotifyId:", spotifyModel.spotifyIds);
            spotifyModel.isActive = true;
            console.log("active?",spotifyModel.isActive);
            return navigate('/game');
    }

    function onlyNamesCB(index){
      return artistsList[index].name;
  
    }
  
    function onlyIdsCB(index){
      return artistsList[index].spotifyId;
    }

    function calculateScoreACB(position){
        wikiModel.currentPlayerLongAndLat.lat = position.lat;
        wikiModel.currentPlayerLongAndLat.lng = position.lng;
        console.log("Player latitude:", position.lat);
        console.log("Player longitude:", position.lng);

        if(wikiModel.currentLongAndLat){
            console.log("real long and lat was:", wikiModel.currentLongAndLat.lng, wikiModel.currentLongAndLat.lat);
            const distance = calculateDistanceWithHaversine(position,wikiModel.currentLongAndLat);
            wikiModel.currentDistance = distance;
            wikiModel.currentScore = calculateScore(wikiModel.currentDistance);
            wikiModel.updateTotalScore(wikiModel.currentScore);
            console.log("distance:", distance);
        }
        navigate('/result');
    }

    function searchForCoordinatesACB(){
        console.log("searching for currentName");
        if (wikiModel.currentArtistName){
            console.log("search for artist:", wikiModel.currentArtistName);
            wikiModel.doSearch();
        }
    }

    function handleTogglePlayACB(){
        handleTogglePlay();
    }

      function handleTogglePlay () {
        if (!spotifyModel.player || !spotifyModel.device_id) {
          console.error("Player or device ID is not available.");
          return;
        }
    
        if (spotifyModel.isPlaying == false ) {
          fetch(`https://api.spotify.com/v1/me/player/pause?device_id=${spotifyModel.device_id}`, {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              device_ids: [spotifyModel.device_id],
              play: false,
            })
          }).then(() => {
            console.log("Playback paused!");
            setIsPlaying(false)
            spotifyModel.isPlaying = false;
            console.log("ISPLAYING: ", isPlaying)
          });
      
        } else {
          this.player.resume().then(() => {
            console.log('Resumed!');
            setIsPlaying(true)
            spotifyModel.isPlaying = true;
          });
            
          }
        }
    
    function getTopTracksACB(){
        getTopTracks();
    }
    
    function getTopTracks () {
        console.log("Getting top tracks");
        console.log("spotify token:", spotifyModel.spotifyToken);
        fetch('https://api.spotify.com/v1/artists/' + [(spotifyModel.currentSpotifyId).toString()] + '/top-tracks', {
          method: "GET",
          headers: {
            Authorization: `Bearer ${spotifyModel.spotifyToken}`,
            "Content-Type": "application/json",
          }
        })
        .then(response => response.json())
          .then(data => {
            console.log("data: ", data)
            console.log("track:", data.tracks.uri);
            spotifyModel.topTracksUri = data.tracks.map(track => track.uri);
            spotifyModel.topTracksJson = (JSON.stringify(spotifyModel.topTracksUri));
            localStorage.setItem('topTracks', spotifyModel.topTracksJson);
            console.log('Top tracks saved to localStorage:', spotifyModel.topTracksJson);
      
          return fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true&device_id=${spotifyModel.device_id}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${spotifyModel.spotifyToken}`,
            "Content-Type": "application/json",
          }
        }).then(() => spotifyModel.topTracksUri);
      })
      .then(topTracksUri => {
        return fetch(
          `https://api.spotify.com/v1/me/player/play?device_id=${spotifyModel.device_id}`,
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
            uris: topTracksUri,
            }),
          }
        );
      })
      .then(response => {
        if (response.ok) {
          console.log("Playback started!");
          spotifyModel.isPlaying = true;
          console.log("ISPLAYING?: ", spotifyModel.isPlaying)
          spotifyModel.isPlaying = true;
          return fetch('https://api.spotify.com/v1/me/player/currently-playing', {
            method: "GET",
            headers: {
              Authorization: `Bearer ${spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
              play: true,
            }
          });
        } else {
          throw new Error("Failed to start playback");
        }
      })
      .then(response => response.json())
      .then(data => {
        if (data && data.item && data.item.uri) {
         
          console.log("ISPLAYING? : ", spotifyModel.isPlaying)
          console.log('Currently playing track URI:', data.item.uri)
          spotifyModel.newSong = data.item.uri;
          console.log("NEW SONG",spotifyModel.newSong)
        } else {
          console.log('No track is currently playing.');
        }
      })
      .catch(error => {
        console.error('Error fetching top tracks or starting playback:', error);
      });
    }

}
});

export default GamePresenter;