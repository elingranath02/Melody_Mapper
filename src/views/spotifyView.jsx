import { play } from "@/spotifySource";
import { useEffect, useState } from "react";

export function SpotifyView (props) {

  useEffect(() => {
    window.onSpotifyWebPlaybackSDKReady = () => {
        const playerInstance = new Spotify.Player({
            name: "Web Playback SDK Quick Start Player",
            getOAuthToken: (cb) => {
            cb(props.spotifyModel.spotifyToken);
            },
            volume: 0.5,
        });

        props.spotifyModel.updatePlayerInstance(playerInstance);

        console.log("player instance:", props.spotifyModel.playerInstance);

        props.spotifyModel.updatePlayer(props.spotifyModel.playerInstance)
    
        props.spotifyModel.playerInstance.addListener("ready", ({ device_id }) => {
            console.log("Ready with Device ID", device_id);
            props.spotifyModel.updateDeviceId(device_id);
            
        });
    
        props.spotifyModel.playerInstance.addListener("not_ready", ({ device_id }) => {
            console.log("Device ID has gone offline", device_id);
        });
    
        props.spotifyModel.playerInstance.addListener("player_state_changed", (state) => {
            if (state) {
            props.spotifyModel.updateIsPlaying(!state.paused);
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


  const handleTogglePlayACB = () => {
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
        props.spotifyModel.updateIsPlaying(false);
      });
  
    } else {
      this.player.resume().then(() => {
        console.log('Resumed!');
        props.spotifyModel.updateIsPlaying(true);
      });
        
      }
    }


const getNewSongACB =() => {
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
        console.log("track:", data.track.uri);
        props.spotifyModel.updateTopTracksUri(data.tracks.map(track => track.uri));
        props.spotifyModel.updateTopTracksJson(JSON.stringify(props.spotifyModel.topTracksUri));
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
        uris: topTracksUri,
        }),
      }
    );
  })
  .then(response => {
    if (response.ok) {
      console.log("Playback started!");
      props.spotifyModel.updateIsPlaying(true);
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
      props.spotifyModel.updateNewSong(data.item.uri);
      console.log("NEW SONG",props.spotifyModel.newSong)
    } else {
      console.log('No track is currently playing.');
    }
  })
  .catch(error => {
    console.error('Error fetching top tracks or starting playback:', error);
  });
}


        return (
            <div>
              <h1>Spotify Web Playback SDK Quick Start</h1>
              <button onClick={getNewSongACB} className="px-3 py-1 border border-black rounded-3xl text-4xl" >New song</button>
              <button onClick={handleTogglePlayACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
                {props.spotifyModel.isPlaying ? "Pause" : "Play"}
              </button>
            </div>
          );

          /*function getNewSongACB(){
            props.spotifyModel.getTopTracksFromId();
          }*/

          /*function handleTogglePlayACB(){
            props.spotifyModel.handleTogglePlay();
          }*/
}
