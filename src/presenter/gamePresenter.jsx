import { GoogleMapsView } from "../views/googleMapsView";
import { observer } from "mobx-react-lite";
import { calculateDistanceWithHaversine } from "@/haversineFormula";
import { SpotifyView } from "@/views/spotifyView";
import { SpotifyLoginView } from "../views/spotifyLoginView"
import React, { useEffect } from "react"



const GamePresenter = observer((props) => {

    useEffect(() => {
        window.onSpotifyWebPlaybackSDKReady = () => {
            const playerInstance = new Spotify.Player({
                name: "Web Playback SDK Quick Start Player",
                getOAuthToken: (cb) => {
                cb(props.spotifyModel.spotifyToken);
                },
                volume: 0.5,
            });
    
            props.spotifyModel.playerInstance = playerInstance;
    
            console.log("player instance:", props.spotifyModel.playerInstance);
    
            props.spotifyModel.player = props.spotifyModel.playerInstance;
        
            props.spotifyModel.playerInstance.addListener("ready", ({ device_id }) => {
                console.log("Ready with Device ID", device_id);
                props.spotifyModel.device_id = device_id;
                
            });
        
            props.spotifyModel.playerInstance.addListener("not_ready", ({ device_id }) => {
                console.log("Device ID has gone offline", device_id);
            });
        
            props.spotifyModel.playerInstance.addListener("player_state_changed", (state) => {
                if (state) {
                props.spotifyModel.isPlaying = !state.paused;
                }
            });
        
            props.spotifyModel.playerInstance.connect();
        };

        const script = document.createElement("script");
        script.src = "https://sdk.scdn.co/spotify-player.js";
        script.async = true;
        document.body.appendChild(script);
    
        return () => {
          document.body.removeChild(script);
        };
      }, [props.spotifyModel.spotifyToken]);
      
      return <GamePresenterRender />;
    

function GamePresenterRender(){

    return (
        <div>{showLoginOrGame()}</div>
    );
    

    function showLoginOrGame(){

        if(!props.spotifyModel.isLoggedIn) {
            return <SpotifyLoginView spotifyModel={props.spotifyModel} 
            currentSpotifyId={props.spotifyModel.currentSpotifyId} isLoggedIn={props.spotifyModel.isLoggedIn} 
            spotifyToken={props.spotifyModel.spotifyToken}></SpotifyLoginView>
        } else if(!props.spotifyModel.currentSpotifyId){
            console.log("helloooo" , props.spotifyModel.currentSpotifyId)
            return <img src="https://gifer.com/embed/XOsX"/>

        }else if(props.spotifyModel.currentSpotifyId){
            return <SpotifyView spotifyModel={props.spotifyModel} onNewSong={getTopTracksACB} onHandleTogglePlay={handleTogglePlayACB} isPlaying={props.spotifyModel.isPlaying}>
                {conditionsForShowingMap()}</SpotifyView>
        }
    }

    function conditionsForShowingMap(){

        if(!props.wikiModel.searchParams){
            return <img src="https://i.gifer.com/ZC9Y.gif" />
        }

        else if(props.wikiModel.searchParams){
            return <GoogleMapsView onSearchArtist={searchForCoordinatesACB} onLogPosition={calculateScoreACB}></GoogleMapsView>
        }

    }

    function calculateScoreACB(position){
        console.log("Player latitude:", position.lat);
        console.log("Player longitude:", position.lng);

        if(props.wikiModel.currentLongAndLat){
            console.log("real long and lat was:", props.wikiModel.currentLongAndLat.long, props.wikiModel.currentLongAndLat.lat);
            const distance = calculateDistanceWithHaversine(position,props.wikiModel.currentLongAndLat);
            console.log("distance:", distance);
        }

        if(!props.wikiModel.searchParams){
            console.log("game is over")
        } else {
            props.wikiModel.currentArtistName = props.wikiModel.searchParams[0];
            props.spotifyModel.currentSpotifyId = props.spotifyModel.spotifyIds[0];
            console.log("new current artist and spotifyId");
            props.wikiModel.searchParams.shift();
            props.spotifyModel.spotifyIds.shift();
            console.log("removed that artist and id from searchparams");
        }
    }

    function searchForCoordinatesACB(){
        console.log("searching for currentName");
        if (props.wikiModel.currentArtistName){
            console.log("search for artist:", props.wikiModel.currentArtistName);
            props.wikiModel.doSearch();
        }
    }

    function handleTogglePlayACB(){
        handleTogglePlay();
    }

      function handleTogglePlay () {
        if (!props.spotifyModel.player || !props.spotifyModel.device_id) {
          console.error("Player or device ID is not available.");
          return;
        }
    
        if (props.spotifyModel.isPlaying) {
          fetch(`https://api.spotify.com/v1/me/player/pause?device_id=${props.spotifyModel.device_id}`, {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${props.spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              device_ids: [props.spotifyModel.device_id],
              play: false,
            })
          }).then(() => {
            console.log("Playback paused!");
            props.spotifyModel.isPlaying = false;
          });
      
        } else {
          this.player.resume().then(() => {
            console.log('Resumed!');
            props.spotifyModel.isPlaying = true;
          });
            
          }
        }
    
    function getTopTracksACB(){
        getTopTracks();
    }
    
    function getTopTracks () {
        console.log("Getting top tracks");
        console.log("spotify token:", props.spotifyModel.spotifyToken);
        fetch('https://api.spotify.com/v1/artists/' + [(props.spotifyModel.currentSpotifyId).toString()] + '/top-tracks', {
          method: "GET",
          headers: {
            Authorization: `Bearer ${props.spotifyModel.spotifyToken}`,
            "Content-Type": "application/json",
          }
        })
        .then(response => response.json())
          .then(data => {
            console.log("data: ", data)
            console.log("track:", data.tracks.uri);
            props.spotifyModel.topTracksUri = data.tracks.map(track => track.uri);
            props.spotifyModel.topTracksJson = (JSON.stringify(props.spotifyModel.topTracksUri));
            localStorage.setItem('topTracks', props.spotifyModel.topTracksJson);
            console.log('Top tracks saved to localStorage:', props.spotifyModel.topTracksJson);
      
          return fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true&device_id=${props.spotifyModel.device_id}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${props.spotifyModel.spotifyToken}`,
            "Content-Type": "application/json",
          }
        }).then(() => props.spotifyModel.topTracksUri);
      })
      .then(topTracksUri => {
        return fetch(
          `https://api.spotify.com/v1/me/player/play?device_id=${props.spotifyModel.device_id}`,
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${props.spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
            uris: props.spotifyModel.topTracksUri,
            }),
          }
        );
      })
      .then(response => {
        if (response.ok) {
          console.log("Playback started!");
          props.spotifyModel.isPlaying = true;
          return fetch('https://api.spotify.com/v1/me/player/currently-playing', {
            method: "GET",
            headers: {
              Authorization: `Bearer ${props.spotifyModel.spotifyToken}`,
              "Content-Type": "application/json",
            }
          });
        } else {
          throw new Error("Failed to start playback");
        }
      })
      .then(response => response.json())
      .then(data => {
        if (data && data.item && data.item.uri) {
          console.log('Currently playing track URI:', data.item.uri)
          props.spotifyModel.newSong = data.item.uri;
          console.log("NEW SONG",props.spotifyModel.newSong)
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